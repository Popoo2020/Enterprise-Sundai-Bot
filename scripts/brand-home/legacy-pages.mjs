import {readdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {callUrl} from './call.mjs';
import en from './sales-en.mjs';
import da from './sales-da.mjs';
import sv from './sales-sv.mjs';
import {serviceSlugs} from './services.mjs';
import {agentWorkflowLink} from './agent-workflows.mjs';
import {restyleDocument} from './legacy-archive.mjs';
import {htmlEscape} from '../seo-render.mjs';
import {caseHubs, projectPaths} from '../home-story.mjs';

// These destinations exist in the branded site, outside the standalone planner build.
function renderAutomationLinks(lang) {
  const sales = {en, da, sv}[lang];
  const base = lang === 'en' ? '/' : '/' + lang + '/';
  const guidance = {
    en: 'Starter covers one workflow on one channel. Growth adds a second channel and follow-up. For custom integrations, see Enterprise.',
    da: 'Starter dækker én arbejdsgang på én kanal. Growth tilføjer en ekstra kanal og opfølgning. Se Enterprise, hvis I har brug for tilpassede integrationer.',
    sv: 'Starter omfattar ett arbetsflöde i en kanal. Growth lägger till en andra kanal och uppföljning. Se Enterprise om ni behöver skräddarsydda integrationer.'
  };
  return `<p class="small">${htmlEscape(guidance[lang])}</p>
    <div class="actions"><a class="text-link" href="${base}services/secure-ai-automation/#plans">${htmlEscape(sales.fees)}</a>
    <a class="text-link" href="${callUrl(lang,'roi-check','service')}">${htmlEscape(sales.roi)}</a></div>`;
}

const trustPages = new Set(['trust/index.html', 'da/tillid/index.html', 'sv/tillit/index.html', 'he/trust/index.html']);

const founderProfiles = {
  'about/index.html': {
    heading: 'Eric Ariel Rimón, founder of SundAI',
    bio: 'Eric holds a professional Mini-MBA certificate from IBMI with a focus on economics and leadership. At his own restaurant in Odense, he built tools for planning shifts and an AI assistant that helps staff find the restaurant’s operating instructions. He brings that experience to client projects by working out with the team which tasks to automate and where a person needs to review the result.',
    link: 'See how the team at Ariel’s Pizza uses these tools'
  },
  'sv/om/index.html': {
    heading: 'Eric Ariel Rimón, grundare av SundAI',
    bio: 'Eric har ett Mini-MBA-certifikat från IBMI med inriktning på ekonomi och ledarskap. På sin egen restaurang i Odense byggde han verktyg för schemaläggning och en AI-assistent som hjälper personalen att hitta arbetsinstruktioner. I kunduppdragen går han tillsammans med dem som gör jobbet igenom vilka moment som kan automatiseras och när någon behöver granska resultatet.',
    link: 'Så använder personalen på Ariel’s Pizza verktygen'
  },
  'da/om/index.html': {
    heading: 'Eric Ariel Rimón, stifter af SundAI',
    bio: 'Eric har et Mini-MBA-certifikat fra IBMI med fokus på økonomi og ledelse. I sin egen restaurant i Odense byggede han værktøjer til vagtplanlægning og en AI-assistent, der hjælper medarbejderne med at finde arbejdsinstruktioner. I kundeprojekter gennemgår han arbejdsgangen med medarbejderne og aftaler med dem, hvilke trin der kan automatiseres, og hvornår en kollega skal tjekke resultatet.',
    link: 'Se, hvordan medarbejderne hos Ariel’s Pizza bruger værktøjerne'
  },
};

function serviceReference(html, lang) {
  const link = agentWorkflowLink(lang);
  const card = '<article class="category-offering"><h3><a href="' + link.url + '">' + htmlEscape(link.title) +
    '</a></h3><p>' + htmlEscape(link.description) + '</p><a class="button secondary" href="' + link.url + '">' +
    htmlEscape(link.action) + '</a></article>';
  return html.replace(/(<section\b[^>]+id="ai-assistants"[\s\S]*?<\/article>)(<\/div><div class="category-meeting">)/, '$1' + card + '$2');
}

// Migrate the generated files themselves. Existing deep links, form actions, planner
// state, document metadata and downloadable resources keep their original URLs.
export async function rebrandLegacyPages(staging, isPublic) {
  const entries = await readdir(staging, {recursive: true});
  for (const file of entries) {
    if (!file.endsWith('.html') || trustPages.has(file)) continue;
    const filename = path.join(staging, file);
    let html = await readFile(filename, 'utf8');
    const body = html.match(/<body\b[^>]*\bdata-page-kind="([^"]+)"[^>]*>/i);
    if (!body || html.includes('class="fr-header"')) continue;
    const lang = html.match(/<html\b[^>]*\blang="([^"]+)"/i)[1];
    const languagePaths = {};
    for (const link of html.matchAll(/<link rel="alternate" hreflang="(en|da|sv|he)" href="([^"]+)"/g)) {
      languagePaths[link[1]] = new URL(link[2], 'https://sundaibot.com').pathname;
    }
    if (!Object.keys(languagePaths).length) {
      for (const loc of ['en','da','sv','he']) languagePaths[loc] = loc === 'en' ? '/' : '/' + loc + '/';
    }
    // The English planner is a noindex copy. Only its Swedish and Danish
    // counterparts are indexable translations of one another.
    const slug = path.basename(path.dirname(file));
    if (body[1] === 'service' && serviceSlugs.includes(slug)) {
      const englishPlanner = 'tools/project-brief/' + slug + '/';
      if (file === englishPlanner + 'index.html') {
        html = html.replace(/<link rel="alternate" hreflang="[^"]+"[^>]*>/g, '');
        languagePaths.en = '/' + englishPlanner;
      } else if (file === 'da/ydelser/' + slug + '/index.html' || file === 'sv/tjanster/' + slug + '/index.html') {
        html = html.replace(/<link rel="alternate" hreflang="(?:en|x-default)"[^>]*>/g, '');
        if (isPublic) languagePaths.en = '/' + englishPlanner;
      }
    }
    if (body[1] === 'services') html = serviceReference(html, lang);
    if (caseHubs[lang] && languagePaths[lang] === caseHubs[lang]) {
      const heading = {en: 'Projects and evidence', he: 'פרויקטים ותיעוד', sv: 'Projekt och underlag', da: 'Projekter og dokumentation'}[lang];
      html = html.replace('<div class="geo-proof">', `<h2 class="fr-only-sr">${heading}</h2><div class="geo-proof">`);
    }
    const founder = founderProfiles[file];
    if (founder) {
      const profile = `<h3>${htmlEscape(founder.heading)}</h3><p>${htmlEscape(founder.bio)}</p><p><a href="${projectPaths[lang]}">${htmlEscape(founder.link)}</a></p>`;
      html = html.replace('<dl class="identity-facts">', profile + '<dl class="identity-facts">');
    }
    const interactiveScripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g)]
      .map(match => match[1]).filter(src => !src.startsWith('/assets/scroll-reveal.js'));
    const planner = /data-service-planner\b/.test(html);
    if (planner && slug === 'secure-ai-automation') html = html.replace('<!--automation-links-->', renderAutomationLinks(lang));
    const document = restyleDocument({
      html, lang, languagePaths, isPublic, bodyScripts: interactiveScripts,
      mainClass: 'lp-page', styles: body[1] === 'decision-review' ? ['legacy-pages', 'decision-memo'] : ['legacy-pages'],
      showClose: !['book','enquiry','join','decision-review','service','training'].includes(body[1]) && !html.includes('class="section cta"')
    }).replace('<body>', '<body data-page-kind="' + body[1] + '">');
    // Only the interactive planner uses its original component stylesheet.
    // Load it before the shared rules so its controls inherit the new brand.
    await writeFile(filename, planner ? document.replace('<link rel="stylesheet" href="/assets/brand-home/legacy-pages.css">',
      '<link rel="stylesheet" href="/assets/service-planner.css"><link rel="stylesheet" href="/assets/brand-home/legacy-pages.css">') : document);
  }
}
