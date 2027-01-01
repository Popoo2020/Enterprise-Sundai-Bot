import {renderSprint} from "./brand-home/evidence-sprint.mjs";
import {grcSlug,grcCopy} from './brand-home/grc-copy.mjs';
import {renderGrc} from './brand-home/grc-page.mjs';
import {renderSales} from './brand-home/sales.mjs';
import {renderGovernanceQuote} from './brand-home/governance-quote.mjs';
import {rebrandLegacyPages} from './brand-home/legacy-pages.mjs';
import { agentWorkflowSlug, agentWorkflowLink, renderAgentWorkflows } from './brand-home/agent-workflows.mjs';
import { shopifyPilotSlug, shopifyPilotLink, renderShopifyPilot } from './brand-home/shopify-first-order.mjs';
import { renderTrust, trustPaths } from './brand-home/trust.mjs';
import { ericProfilePaths, renderEricProfile } from './brand-home/eric-profile.mjs';
import { renderProjectCase } from './brand-home/project-case.mjs';
import { projectPaths } from './home-story.mjs';
import { optimisePage, sitemap } from './brand-home/seo.mjs';
import { locales } from './brand-home/search-copy.mjs';
import { guideFeed } from './brand-home/guide-feed.mjs';
import { archiveLibrary, rebrandLegacyArchive } from './brand-home/legacy-archive.mjs';
import { resourceLibrary, rebrandLegacyResources } from './brand-home/legacy-resources.mjs';
import { legacyGuideCards, legacyGuideHubPath, legacyGuideLabel, legacyGuideSlugs, renderLegacyGuide, rebrandLegacyAssessment } from './brand-home/legacy-guides.mjs';
import {build as bundle} from 'esbuild';
import {cp, glob, mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile} from 'node:fs/promises';
import path from 'node:path';

const repository = path.resolve(import.meta.dirname, '..');
const site = path.join(repository, 'site');
const dist = path.join(repository, 'dist');
const source = path.join(import.meta.dirname, 'brand-home');

async function copyPublicSite(target) {
  const exclude = (await readFile(path.join(site, '.assetsignore'), 'utf8'))
    .split(/\r?\n/).map(line => line.trim()).filter(line => line && !line.startsWith('#'));

  await cp(site, target, {
    recursive: true,
    filter(file) {
      const rel = path.relative(site, file).split(path.sep).join('/');
      return !exclude.some(pattern =>
        path.matchesGlob(rel, pattern) || path.matchesGlob(rel + '/', pattern));
    }
  });
}

async function writePage(target, route, html, isPublic, routes, languagePaths) {
  const directory = path.join(target, route);
  await mkdir(directory, {recursive: true});
  routes.push(route);
  await writeFile(path.join(directory, 'index.html'), optimisePage(html, route, isPublic, languagePaths));
}

async function writeDiscoveryDirectory(target, articlesFor) {
  const llmsPath = path.join(target, 'llms.txt');
  const discoveryPath = path.join(target, 'discovery.json');
  const [existingText, existingJson] = await Promise.all([readFile(llmsPath,'utf8'),readFile(discoveryPath,'utf8')]);
  const directory = JSON.parse(existingJson);
  const sections = ['## Practical guides for businesses, schools and public-sector teams'];
  directory.practicalGuides = {};
  const service = {id:agentWorkflowSlug, locales:{}};
  const parent = directory.services.find(item => item.id === 'private-ai-agents-rag');
  parent.relatedPages = [...(parent.relatedPages ?? []), service];
  const questionnaire = {id:grcSlug, locales:{}};
  const governance = directory.services.find(item => item.id === 'compliance-ai-governance');
  governance.relatedPages = [...(governance.relatedPages ?? []), questionnaire];
  const pilot = {id:shopifyPilotSlug, locales:{}};
  const automation = directory.services.find(item => item.id === 'secure-ai-automation');
  automation.relatedPages = [...(automation.relatedPages ?? []), pilot];
  for (const locale of locales) {
    const url = new URL((locale==='en'?'':locale+'/')+'services/'+grcSlug+'/', 'https://sundaibot.com/').href;
    questionnaire.locales[locale] = {name:grcCopy[locale].title, summary:grcCopy[locale].description, url};
    const shopify = shopifyPilotLink(locale);
    pilot.locales[locale] = {name:shopify.title, summary:shopify.description, url:new URL(shopify.url,'https://sundaibot.com').href};
    const workflow = agentWorkflowLink(locale);
    service.locales[locale] = {name:workflow.title, summary:workflow.description, url:new URL(workflow.url, 'https://sundaibot.com').href};
    const hub = new URL((locale==='en' ? '' : locale+'/')+'read/', 'https://sundaibot.com/').href;
    const articles = articlesFor(locale).map(article => ({title:article.title,url:new URL(article.slug+'/',hub).href}));
    directory.practicalGuides[locale] = {hub, articles};
    sections.push('### '+locale.toUpperCase(), '- [All guides]('+hub+')', ...articles.map(article => '- ['+article.title+']('+article.url+')'));
  }
  sections.push('','## Security questionnaires and GRC review', ...Object.values(questionnaire.locales).map(entry => '- ['+entry.name+']('+entry.url+')'));
  sections.push('','## Enterprise AI agents', ...Object.entries(service.locales).map(([locale, entry]) => '- ['+entry.name+']('+entry.url+') ('+locale+')'));
  sections.push('','## First order check for Shopify', ...Object.entries(pilot.locales).map(([locale, entry]) => '- ['+entry.name+']('+entry.url+') ('+locale+')'));
  await Promise.all([
    writeFile(llmsPath,existingText.trimEnd()+'\n\n'+sections.join('\n')+'\n'),
    writeFile(discoveryPath,JSON.stringify(directory,null,2)+'\n')
  ]);
}

export async function buildReferencePreview(isPublic = false) {
  const output = path.join(dist, isPublic ? 'brand-public' : 'reference-preview');
  const routes = [];
  const {renderArticle, renderHub, renderBlogShell, articlesFor} = await import('./brand-home/knowledge.mjs');
  const {renderCallPage} = await import('./brand-home/call-page.mjs');
  const {renderHome} = await import('./brand-home/render.mjs');
  const {renderCourse, courseSlugs} = await import('./brand-home/courses.mjs');
  const {renderService, serviceSlugs} = await import('./brand-home/services.mjs');

  await mkdir(dist, {recursive: true});
  const staging = await mkdtemp(path.join(dist, '.reference-preview-'));
  try {
    await copyPublicSite(staging);
    const assetDir = path.join(staging, 'assets', 'brand-home');
    await mkdir(assetDir, {recursive: true});
    for (const entry of await readdir(source, {withFileTypes: true})) {
      if (entry.isFile() && ['.css', '.js'].includes(path.extname(entry.name))) {
        await cp(path.join(source, entry.name), path.join(assetDir, entry.name));
      }
    }

    await mkdir(path.join(staging, 'blog'), {recursive:true});
    await writeFile(path.join(staging, 'blog', 'index.html'), renderBlogShell());

    for (const locale of ['en', 'he', 'sv', 'da']) {
      const prefix = locale === 'en' ? '' : locale;
      await writePage(staging, prefix, await renderHome(locale), isPublic, routes);
      await writePage(staging, path.join(prefix, 'evidence-sprint'), renderSprint(locale), isPublic, routes);
      await writePage(staging, ericProfilePaths[locale].slice(1,-1), renderEricProfile(locale), isPublic, routes, ericProfilePaths);
      await writePage(staging, projectPaths[locale].slice(1,-1), renderProjectCase(locale), isPublic, routes, projectPaths);
      await writePage(staging, trustPaths[locale].slice(1,-1), renderTrust(locale), isPublic, routes, trustPaths);
      await writePage(staging, path.join(prefix, 'partners'), renderSales(locale,true), isPublic, routes);
      await writePage(staging, path.join(prefix, 'intro-call'), renderCallPage(locale), isPublic, routes);
      await writePage(staging, path.join(prefix, 'governance-quote'), renderGovernanceQuote(locale), isPublic, routes);
      const collections = {
        freeGuides: {index:legacyGuideHubPath(locale), label:legacyGuideLabel(locale), items:legacyGuideCards(locale)},
        resources: resourceLibrary(locale),
        archive: archiveLibrary(locale)
      };
      await writePage(staging, path.join(prefix,'read'), renderHub(locale, collections), isPublic, routes);
      for (const slug of ['', ...legacyGuideSlugs]) {
        await writePage(staging, path.join(prefix,'free-guides',slug), renderLegacyGuide(locale,slug), isPublic, routes);
      }
      await writeFile(path.join(staging,prefix,'read','feed.xml'),guideFeed(locale));
      for (const {slug} of articlesFor(locale)) await writePage(staging, path.join(prefix,'read',slug), renderArticle(locale,slug), isPublic, routes);
      for (const slug of serviceSlugs) {
        let html = renderService(locale, slug, isPublic);
        if (isPublic && locale === 'en') {
          // Preserve the original interactive planner and proposal form at launch.
          const localPath = 'tools/project-brief/' + slug + '/';
          const original = await readFile(path.join(site,'services',slug,'index.html'),'utf8');
          const copy = original.replace(/<meta name="robots"[^>]*>/gi,'').replace('</head>','<meta name="robots" content="noindex,follow"></head>');
          await mkdir(path.join(staging,localPath),{recursive:true});
          await writeFile(path.join(staging,localPath,'index.html'),copy);
          const links = '<nav class="os-wrap" aria-label="Plan your project"><p id="planner"><a href="/'+localPath+'#planner">Open the interactive project planner</a></p><p id="proposal"><a href="/'+localPath+'#proposal">Request a written proposal</a></p></nav>';
          html = html.replace('</main>',links+'</main>');
        }
        await writePage(staging, path.join(prefix, 'services', slug), html, isPublic, routes);
      }
      await writePage(staging, path.join(prefix,'services',grcSlug), renderGrc(locale), isPublic, routes);
      await writePage(staging, path.join(prefix,'services',agentWorkflowSlug), renderAgentWorkflows(locale), isPublic, routes);
      await writePage(staging, path.join(prefix,'services',shopifyPilotSlug), renderShopifyPilot(locale), isPublic, routes);
      for (const slug of courseSlugs) {
        await writePage(staging, path.join(prefix, 'courses', slug), await renderCourse(locale, slug), isPublic, routes);
      }
    }

    await rebrandLegacyArchive(staging, isPublic);
    await rebrandLegacyResources(staging, isPublic);
    await rebrandLegacyAssessment(staging, isPublic);
    await rebrandLegacyPages(staging, isPublic);
    await writeFile(path.join(staging,'sitemap-sundai.xml'), sitemap(routes));
    if (isPublic) {
      await bundle({
        entryPoints: [path.join(repository, 'scripts/analytics/client.js')],
        outfile: path.join(staging, 'assets/heycatch-analytics.js'),
        bundle: true, minify: true, format: 'esm', platform: 'browser', target: 'es2020'
      });
    }
    const motionTags = '<link rel="stylesheet" href="/assets/brand-home/motion.css"><script defer src="/assets/brand-home/motion.js"></script>';
    const analyticsTags = isPublic ? '<link rel="stylesheet" href="/assets/analytics-consent.css"><script type="module" src="/assets/heycatch-analytics.js"></script>' : '';
    for await (const name of glob('**/*.html', {cwd:staging})) {
      const file = path.join(staging, name);
      const html = await readFile(file, 'utf8');
      const verification = isPublic && name === 'index.html'
        ? '<meta name="google-site-verification" content="PN40tlS9vZyvPlAiOxtwdT0T_k2_D01AHuO1W5iWKbk">'
        : '';
      await writeFile(file, html.replace(/<\/head>/i, verification + motionTags + analyticsTags + '</head>'));
    }
    if (isPublic) {
      await writeDiscoveryDirectory(staging, articlesFor);
      const robots = await readFile(path.join(staging,'robots.txt'),'utf8');
      await writeFile(path.join(staging,'robots.txt'), robots.trimEnd()+'\nSitemap: https://sundaibot.com/sitemap-sundai.xml\n');
    } else {
      await writeFile(path.join(staging, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
      const headers = await readFile(path.join(staging, '_headers'), 'utf8');
      await writeFile(path.join(staging, '_headers'), headers.replace(/^\/\*\s*$/m,'/*\n  X-Robots-Tag: noindex, nofollow'));
    }

    await rm(output, {recursive: true, force: true});
    await rename(staging, output);
  } finally {
    await rm(staging, {recursive: true, force: true});
  }
  console.log('SundAI build: ' + path.relative(repository, output));
}
