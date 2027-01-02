import { workflowGuides } from '../../scripts/brand-home/workflow-guides.mjs';
import test from 'node:test';
import {fromHtml} from 'hast-util-from-html';
import {checkHomeViewports} from './home-viewport.mjs';
import assert from 'node:assert/strict';
import path from 'node:path';
import {access, readdir, readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';
import {sprintCopy} from '../../scripts/brand-home/evidence-sprint-copy.mjs';
import {quickCalls} from '../../scripts/brand-home/call.mjs';
import {whatsappLink} from '../../scripts/brand-home/sales-channels.mjs';
import {searchCopy} from '../../scripts/brand-home/search-copy.mjs';
import {subsidyGuide} from '../../scripts/brand-home/subsidy-guide.mjs';
import {articleSlugs, guides} from '../../scripts/brand-home/knowledge-data.mjs';
import {buildReferencePreview} from '../../scripts/build-brand-preview.mjs';
import {legacyGuideSlugs} from '../../scripts/brand-home/legacy-guides.mjs';
import {archiveLibrary} from '../../scripts/brand-home/legacy-archive.mjs';
import {resourceLibrary} from '../../scripts/brand-home/legacy-resources.mjs';

const repo = path.resolve(import.meta.dirname, '../..');
const target = path.join(repo, 'dist/reference-preview');
const origin = 'https://preview.invalid';
const languages = ['en','he','sv','da'];
const founderName = lang => lang === 'he' ? 'אריק אריאל רימון מזיג' : 'Eric Ariel Rimón';
const courseSlugs = ['youth','teachers','hospital','public','beginners'];
const serviceSlugs = ['compliance-ai-governance','cloud-security','secure-ai-automation','private-ai-agents-rag'];
const workflowSlug = 'enterprise-ai-agents';
const shopifyPilot = 'shopify-first-order';
const caseRoutes = {en:'/case-studies/ariels-pizza/', he:'/he/case-studies/ariels-pizza/', sv:'/sv/fallstudier/ariels-pizza/', da:'/da/cases/ariels-pizza/'};
const profileRoutes = {en:'/about-eric/', he:'/he/about-eric/', sv:'/sv/om-eric/', da:'/da/om-eric/'};
const trustRoutes = {en:'/trust/', he:'/he/trust/', sv:'/sv/tillit/', da:'/da/tillid/'};
const parentService = 'private-ai-agents-rag';
const servicePages = [...serviceSlugs, workflowSlug];
const syllabusKeys = ['TeenTech','Teacher','Hospital','PublicConsultation','Beginners'];
const pdfName = (key, locale) => 'SundAI_' + key + '_Syllabus_' + locale.toUpperCase() + '.pdf';

function hrefs(html) {
  return [...html.matchAll(/(?:href|src)\s*=\s*["']([^"']+)["']/gi)]
    .map(match => match[1].replaceAll('&amp;', '&'));
}
function main(html) {
  return html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)[1];
}
function routeFor(locale, section = '', slug = '') {
  const base = locale === 'en' ? '/' : '/' + locale + '/';
  return section ? base + section + '/' + (slug ? slug + '/' : '') : base;
}
function publicFile(route) {
  const file = route.endsWith('/') ? route + 'index.html' : route;
  return path.join(target, file);
}

test('hero character reactions are single-play animations with static alternatives', async () => {
  for (const name of ['sunny', 'dan', 'mark', 'bot']) {
    for (const motion of [false, true]) {
      const file = name + (motion ? '-motion.webp' : '.webp');
      const data = await readFile(publicFile('/brand/crew/v2/' + file));
      assert.equal(data.toString('ascii', 0, 4), 'RIFF', file);
      assert.equal(data.toString('ascii', 8, 12), 'WEBP', file);
      let frames = 0;
      let plays;
      for (let pos = 12; pos + 8 <= data.length;) {
        const type = data.toString('ascii', pos, pos + 4);
        const size = data.readUInt32LE(pos + 4);
        assert.ok(pos + 8 + size <= data.length, file + ' truncated chunk');
        if (type === 'ANIM') plays = data.readUInt16LE(pos + 12);
        if (type === 'ANMF') frames++;
        pos += 8 + size + (size % 2);
      }
      assert.equal(plays, motion ? 1 : undefined, file);
      assert.ok(motion ? frames > 1 : frames === 0, file);
    }
  }
});

test('rendered pages use their requested language and have working local links', async () => {
  const anchorCache = new Map();
  const artwork = {
    'courses/teachers': ['dan', /<details class="teacher-review">([\s\S]*?)<\/details>/],
    ['services/' + workflowSlug]: ['mark', /<figure class="aw-sheet">([\s\S]*?)<\/figure>/],
    'services/compliance-ai-governance': ['mark', /<p class="os-category os-governance-category">([\s\S]*?)<\/p><h1>/],
  };
  for (const locale of languages) {
    const titles = new Set();
    const routes = [
      ['',''], [profileRoutes[locale].split('/').at(-2),''], ['intro-call',''], ['read',''], ...articleSlugs.map(slug=>['read',slug]),
      ['free-guides',''], ...legacyGuideSlugs.map(slug=>['free-guides',slug]),
      ...courseSlugs.map(slug => ['courses', slug]),
      ...[...servicePages, shopifyPilot].map(slug => ['services', slug])
    ];
    for (const [section, slug] of routes) {
      const route = routeFor(locale, section, slug);
      const html = await readFile(publicFile(route), 'utf8');
      assert.match(html, new RegExp('<html[^>]+lang=["\']' + locale + '["\']'), route);
      assert.equal([...html.matchAll(/<h1\b/gi)].length, 1, route + ' heading');
      const [actor, location] = artwork[section + '/' + slug] || [];
      const cues = [...html.matchAll(/data-crew-context="([^"]+)"/g)].map(match => match[1]);
      assert.deepEqual(cues, actor ? [actor] : [], route + ' contextual artwork');
      if (actor) {
        assert.ok(html.match(location)?.[1].includes('data-crew-context="' + actor + '"'), route + ' artwork location');
        assert.equal(hrefs(html).filter(url => url.endsWith('/crew-demos.js')).length, 1, route);
      }
      assert.doesNotMatch(html, /(?<!Eric )Ariel Rimón|(?<!אריק )אריאל רימון/, route + ' abbreviated founder name');
      if (locale === 'he') {
        assert.doesNotMatch(html, /אריק אריאל רימון(?! מזיג)|Eric Ariel Rimón/, route + ' Hebrew founder name');
      } else {
        assert.ok(!html.includes('מזיג'), route + ' Hebrew surname stays local');
      }
      if (section === 'courses' && locale === 'he') {
        const instructor = html.match(/<div class="course-teacher">([\s\S]*?)<\/div>/)?.[1] ?? '';
        assert.ok(instructor.includes(founderName(locale)), route + ' instructor name');
        assert.ok(hrefs(instructor).includes(profileRoutes.he + '#background'), route + ' instructor background');
        assert.ok(instructor.includes('<p>'), route + ' teaching experience');
        if (slug === 'beginners') {
          assert.ok(instructor.includes('פסיכולוגיה פדגוגית') && instructor.includes('234'), route);
        }
      } else if (section === 'courses' && slug === 'beginners') {
        const bio = html.match(/<div class="course-teacher">([\s\S]*?)<\/div>/)?.[1] ?? '';
        const degree = {
          en: 'I studied public service administration in Finland and earned a Bachelor of Social Services from Novia. I also studied educational psychology.',
          sv: 'Jag studerade offentlig förvaltning i Finland och tog socionomexamen (YH) vid Novia. Jag har även läst pedagogisk psykologi.',
          da: 'Jeg læste offentlig administration i Finland og tog en bachelor i socialt arbejde ved Novia. Jeg har også læst pædagogisk psykologi.',
        };
        for (const term of ['Eric Ariel Rimón', degree[locale], 'IBMI', '234']) {
          assert.ok(bio.includes(term), route + ' instructor profile missing ' + term);
        }
      }
      const title = html.match(/<title>([^<]+)<\/title>/i)?.[1];
      assert.ok(title?.trim(), route + ' title');
      assert.ok(!titles.has(title), route + ' title not unique within its locale');
      titles.add(title);
      assert.doesNotMatch(html, /__(?:PDF_[A-Z_]+|PHOTO_[A-Z_]+|COURSE_[A-Z_]+|SERVICE_[A-Z_]+|WORKFLOW_PLANNER_URL|SUNDAI_LOGO)__/, route);
      assert.doesNotMatch(html, /\son(?:click|load|error|mouseover)=|\sstyle=["']|<style\b/i, route + ' inline style/event');
      for (const script of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\b[^>]*>/gi)) {
        if (script[2].trim() && !/type=["']application\/ld\+json["']/i.test(script[1])) {
          assert.fail(route + ' executable inline script violates the site CSP');
        }
      }
      const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]));
      anchorCache.set(route, ids);
      if (route === profileRoutes[locale]) {
        assert.equal(JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]).mainEntity.name, founderName(locale));
        assert.equal((main(html).match(/<article class="eric-project">/g) || []).length, 2);
        assert.doesNotMatch(main(html), /pizza|restaurant|restaurang|מסעדה/i);
        for (const qualification of ['Novia', 'IBMI', 'Mini-MBA', 'MSCS', 'EC-Council University']) {
          assert.ok(main(html).includes(qualification), route + ' missing qualification ' + qualification);
        }
        if (locale === 'he') {
          assert.ok(main(html).includes('ב־2020 סיימתי את הקורס Elements of AI'));
          assert.ok(main(html).includes('\u2066Erasmus+\u2069'));
          assert.ok(main(html).includes('פסיכולוגיה פדגוגית') && main(html).includes('Åbo Akademi'));
        }
        const certificates = main(html).match(/<details class="eric-credentials">([\s\S]*?)<\/details>/)[1];
        assert.equal(hrefs(certificates).filter(url => url.includes('/verify/') || url.includes('/validate/')).length, 6);
        assert.ok(hrefs(certificates).some(url => url.endsWith('/education-and-training.md')));
        assert.ok(hrefs(main(html)).some(url => url.endsWith('/career-portfolio/README.md')));
        assert.ok(html.includes('dir="' + (locale === 'he' ? 'rtl' : 'ltr') + '"'));
      } else if (section === 'intro-call') {
        assert.ok(ids.has('fc-native') && ids.has('request'), route + ' contact controls');
        assert.match(html, /action="\/api\/contact"/);
        assert.match(html, /<option value="training-partner" data-heading="[^"]+" data-outcome="[^"]+">[^<]+<\/option>/, route + ' localized training partnership');
        assert.match(html, /id="fc-partner"[^>]*hidden>[\s\S]*?<label for="fc-partner-brief">[^<]+<\/label><input id="fc-partner-brief"[^>]*maxlength="240"/, route + ' optional partner brief');
        assert.ok(hrefs(html).some(link => link.startsWith('mailto:eririmo@protonmail.com?')), route + ' email draft');
        assert.ok(hrefs(html).includes('https://sundaibot.com' + (locale === 'he' || locale === 'en' ? '/' : '/' + locale + '/') + 'book/'), route + ' existing online booking form');
        for (const topic of [...courseSlugs, ...serviceSlugs]) assert.ok(html.includes('value="' + topic + '"'), route + ' missing topic ' + topic);
      } else if (!section) {
        const profileLink = 'href="' + profileRoutes[locale] + '"';
        assert.ok(html.match(/<div class="biz-proof-links">([\s\S]*?)<\/div>/)[1].includes(profileLink));
        assert.ok(!html.slice(0, html.indexOf('<main')).includes(profileLink), route + ' founder link belongs in the content');
        for (const id of ['schools','organisations','monthly-oversight','sample-report','courses','evidence','example-enquiries','sd-demo-school','sd-demo-governance','sd-demo-assistant']) {
          assert.ok(ids.has(id), route + ' missing section or interactive demo ' + id);
        }
        const schoolDemo = html.slice(html.indexOf('id="sd-demo-school"'), html.indexOf('id="sd-demo-governance"'));
        assert.match(schoolDemo, /src="\/assets\/brand-home\/balloon-source\.webp"/, route);
        assert.match(schoolDemo, /data-reveal-frame[^>]*aria-expanded="false"/, route);
        assert.doesNotMatch(schoolDemo, /data-offer|headphones|€/, route);
        // Include nested sample, examples and results sections up to the provider offer.
        const catalogue = html.match(/<section[^>]+id="organisations"[^>]*>([\s\S]*?)<\/section>\s*<section id="it-providers"/)?.[1];
        assert.ok(catalogue, route + ' missing organisation catalogue');
        for (const service of servicePages) {
          assert.ok(hrefs(catalogue).includes(routeFor(locale, 'services', service)), route + ' business service link ' + service);
        }
        assert.ok(hrefs(html).includes(routeFor(locale,'read')), route + ' guide hub link');
        for (const [detailSection, detailSlug] of routes.filter(([section,pageSlug]) => ['courses','services'].includes(section) && pageSlug)) {
          // The Shopify pilot is linked from its automation parent.
          if (detailSlug === shopifyPilot) continue;
          const destination = routeFor(locale, detailSection, detailSlug);
          assert.ok(hrefs(html).includes(destination), route + ' missing detail navigation ' + destination);
        }
      } else if (section === 'read') {
        if (slug) {
          assert.ok(hrefs(html).includes(routeFor(locale,'read')), route + ' backlink to the guide hub');
        } else {
          for (const guideSlug of articleSlugs) assert.ok(hrefs(html).includes(routeFor(locale,'read',guideSlug)), route+' article '+guideSlug);
        }
        for (const other of languages) assert.ok(hrefs(html).includes(routeFor(other,'read',slug)));
      } else if (section === 'free-guides') {
        assert.match(html, /"@type":"BreadcrumbList"/);
        for (const lang of languages) assert.ok(hrefs(html).includes(routeFor(lang,section,slug)));
        if (slug && locale !== 'he') assert.match(html,/action="\/api\/leads"/);
        if (!slug) for (const id of legacyGuideSlugs) assert.ok(hrefs(html).includes(routeFor(locale,section,id)));
      } else if (section === 'services') {
        const layout = slug === shopifyPilot ? 'shopify-first-order' : 'services';
        assert.ok(hrefs(html).includes('/assets/brand-home/'+layout+'.css'), route + ' missing service layout');
        if (slug === shopifyPilot) {
          const parent = await readFile(publicFile(routeFor(locale, 'services', 'secure-ai-automation')), 'utf8');
          assert.ok(hrefs(main(parent)).includes(route), route + ' automation service link');
          const call = await readFile(publicFile(routeFor(locale, 'intro-call')), 'utf8');
          assert.ok(call.includes('value="'+slug+'"'), route + ' enquiry topic');
        }
        for (const lang of languages.filter(lang => lang !== locale)) {
          const destination = routeFor(lang, section, slug);
          assert.ok(hrefs(html).includes(destination), route + ' missing translated service ' + destination);
        }
        const serviceTopic = slug === workflowSlug ? parentService : slug;
        const intents = slug === 'compliance-ai-governance' ? ['readiness-review'] : [slug === 'secure-ai-automation'?'roi-check':serviceTopic];
        for (const intent of intents) {
          assert.ok(hrefs(html).includes(routeFor(locale, 'intro-call') + '?topic=' + intent + '&via=service'), route + ' contextual service call for ' + intent);
        }
      } else {
        const pdf = '/assets/brand-home/' + pdfName(syllabusKeys[courseSlugs.indexOf(slug)], locale);
        assert.ok(hrefs(html).includes(pdf), route + ' incorrect syllabus');
        assert.ok(hrefs(html).includes(routeFor(locale, 'intro-call') + '?topic=' + slug + '&via=course'), route + ' contextual course call');
      }
      assert.equal([...html.matchAll(/src="\/assets\/framework-[^"]+\.svg"/g)].length, 5, route + ' framework symbols');
      for (const raw of hrefs(html)) {
        if (raw.startsWith('data:') || raw.startsWith('mailto:') || raw.startsWith('tel:')) continue;
        const url = new URL(raw, origin + route);
        if (url.origin !== origin || url.pathname.startsWith('/api/')) continue;
        await assert.doesNotReject(access(publicFile(decodeURIComponent(url.pathname))), route + ' missing ' + raw);
        if (url.hash && (url.pathname.endsWith('/') || url.pathname.endsWith('.html'))) {
          if (!anchorCache.has(url.pathname)) {
            const page = await readFile(publicFile(url.pathname), 'utf8');
            anchorCache.set(url.pathname, new Set([...page.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1])));
          }
          assert.ok(anchorCache.get(url.pathname).has(decodeURIComponent(url.hash.slice(1))), route + ' unknown target anchor ' + raw);
        }
      }
      if (locale === 'he') assert.match(html, /<html[^>]*dir=["']rtl["']/i, route);
    }
  }
});

test('the school pilot links to a local quote and printable worksheet in every language', async () => {
  const startingPrice = {en: 'From €99 per class', he: 'החל מ־99 אירו לכיתה', sv: 'Från 99 euro per klass', da: 'Fra 99 euro pr. klasse'};
  for (const lang of languages) {
    const youth = routeFor(lang, 'courses', 'youth');
    const home = await readFile(publicFile(routeFor(lang)), 'utf8');
    const banner = main(home).match(/<aside\b[^>]*class="fr-banner"[^>]*>([\s\S]*?)<\/aside>/)?.[1];
    assert.ok(banner && hrefs(banner).includes(youth + '#school-proposal'), lang + ' homepage class quote goes directly to its form');
    assert.match(banner, /90/, lang + ' pilot length before clicking');
    const course = main(await readFile(publicFile(youth), 'utf8'));
    const primary = course.match(/<a class="btn filled" href="#school-proposal">([^<]+)/);
    assert.match(primary?.[1] || '', /90/, lang + ' primary course action identifies the 90-minute offer');
    const quoteIntro = course.match(/id="school-proposal"[^>]*>([\s\S]*?)<form\b/)?.[1];
    assert.ok(quoteIntro?.includes(startingPrice[lang]), lang + ' price before the school quote form');
    assert.equal(course.split(startingPrice[lang]).length - 1, 1, lang + ' one price for the class pilot');
    const pilot = main(home).match(/<div class="pc-school-pilot">([\s\S]*?)<\/div>/)?.[1];
    // Translation attributes also contain the price. Count only the text rendered for this locale.
    const textOnly = markup => markup.replace(/<[^>]+>/g, ' ');
    assert.ok(pilot && textOnly(pilot).includes(startingPrice[lang]) && hrefs(pilot).includes(youth + '#school-proposal'), lang + ' school pilot in the catalogue');
    assert.equal(textOnly(main(home)).split(startingPrice[lang]).length - 1, 1, lang + ' school price only in the pilot panel');
    const quote = course.match(/<form\b[^>]*id="school-proposal-form"[\s\S]*?<\/form>/)?.[0];
    assert.ok(quote?.includes('data-lang="' + lang + '"'), lang + ' form language');
    assert.match(quote, /action="\/api\/contact"/);
    assert.deepEqual([...quote.matchAll(/<(?:select|input)\b[^>]*\bname="([^"]+)"/g)].map(m => m[1]),
      ['organisation', 'email', 'grade', 'groupSize'], lang + ' four school fields');
    assert.match(quote, /name="groupSize"[^>]*min="1"[^>]*max="24"/);
    assert.match(course, /data-school-email href="mailto:/);
    const worksheet = '/assets/brand-home/SundAI_Class_Pilot_Worksheet_' + lang.toUpperCase() + '.pdf';
    assert.ok(hrefs(course).includes(worksheet), lang + ' worksheet link');
    assert.equal((await readFile(publicFile(worksheet))).toString('ascii', 0, 5), '%PDF-', lang + ' worksheet file');
    assert.ok(hrefs(course).includes('/assets/brand-home/' + pdfName('TeenTech', lang)), lang + ' full syllabus');
  }
});

test('providers can find their local partnership offer through the menu or a course and request a partnership call', async () => {
  for (const lang of languages) {
    const base = routeFor(lang);
    const home = await readFile(publicFile(base), 'utf8');
    const match = main(home).match(/<section\b[^>]*id="training-partners"[\s\S]*?<\/section>/);
    assert.ok(match, lang + ' public partner offer');
    assert.ok(hrefs(match[0]).includes(routeFor(lang, 'intro-call') + '?topic=training-partner&via=training-partners'));
    assert.equal(home.split('class="fr-entry" href="#training-partners"').length - 1, 2, lang + ' both menus');
    for (const course of courseSlugs) {
      const page = await readFile(publicFile(routeFor(lang, 'courses', course)), 'utf8');
      assert.ok(hrefs(main(page)).includes(base + '#training-partners'), lang + ' referral from ' + course);
    }
    const call = await readFile(publicFile(routeFor(lang, 'intro-call')), 'utf8');
    assert.match(call, /<option value="training-partner" data-heading="[^"]+" data-outcome="[^"]+"/);
  }
});

test('governance quotes are reachable and collect contact details in every language', async () => {
  for (const locale of languages) {
    const quote = routeFor(locale, 'governance-quote');
    for (const route of [routeFor(locale), routeFor(locale, 'services', 'compliance-ai-governance')]) {
      const page = await readFile(publicFile(route), 'utf8');
      assert.ok(hrefs(main(page)).includes(quote + '#request'), route + ' governance quote link');
      assert.doesNotMatch(page, /€\s*490\b|\b490\s*(?:€|EUR|euro|אירו)/i, route + ' retired price');
    }
    const page = await readFile(publicFile(quote), 'utf8');
    const content = main(page);
    assert.match(content, /id="request"/);
    assert.match(content, /<form\b[^>]*data-kind="enquiry"[^>]*data-accepted-copy="[^"]+"[^>]*action="\/api\/contact"/);
    assert.match(content, /<input\b[^>]*name="email"/);
    assert.match(content, /<button\b[^>]*type="submit"/);
  }
});

test('decision review offers link to an ungated worked memo and a contextual enquiry', async () => {
  for (const lang of languages) {
    const services = routeFor(lang, 'services', 'compliance-ai-governance');
    const pages = [[services, routeFor(lang, 'intro-call') + '?topic=decision-review&via=service']];
    if (lang !== 'he') pages.push([routeFor(lang, 'ai-decision-review'), '#review-request']);
    for (const [route, enquiry] of pages) {
      const page = await readFile(publicFile(route), 'utf8');
      assert.ok(hrefs(page).includes('#decision-memo'), route + ' sample link');
      assert.equal([...page.matchAll(/id="decision-memo"/g)].length, 1, route);
      const sample = page.match(/<section\b[^>]*id="decision-memo"[\s\S]*?<\/section>/)?.[0];
      assert.match(sample, /class="dm-verdict"/);
      assert.equal([...sample.matchAll(/<dt>/g)].length, 4, route + ' data, owner, stop and decision conditions');
      assert.doesNotMatch(sample, /<form\b|<details\b/);
      assert.ok(hrefs(sample).includes(enquiry), route + ' relevant next step');
    }
  }
});

test('agents service is reachable from both menus, its parent service and each translation', async () => {
  for (const lang of languages) {
    const route = routeFor(lang, 'services', workflowSlug);
    const parent = routeFor(lang, 'services', parentService);
    const page = await readFile(publicFile(route), 'utf8');
    const home = await readFile(publicFile(routeFor(lang)), 'utf8');
    const parentPage = await readFile(publicFile(parent), 'utf8');
    const menus = [...home.matchAll(/<nav\b[^>]*>([\s\S]*?)<\/nav>/g)].map(match => match[1]);
    assert.equal(menus.filter(menu => menu.includes('class="fr-entry" href="'+route+'"')).length, 2, lang+' desktop and mobile service entries');
    assert.ok(hrefs(main(parentPage)).includes(route), lang+' contextual link from parent');
    assert.ok(hrefs(main(page)).includes(parent), lang+' contextual link to parent');
    assert.ok(hrefs(main(page)).includes(routeFor(lang,'read','secure-llm-deployment')), lang+' security guide');
    assert.ok(hrefs(main(page)).includes(routeFor(lang,'intro-call')+'?topic='+parentService+'&via=service'), lang+' booking with existing topic');
    for (const other of languages) {
      const translated = routeFor(other, 'services', workflowSlug);
      assert.ok(page.includes('href="'+translated+'" lang="'+other+'" hreflang="'+other+'"'), route+' language switch to '+other);
    }
  }
});

test('curricula PDFs retain the source bytes and existing services remain reachable', async () => {
  for (const name of languages.flatMap(locale => syllabusKeys.map(key => pdfName(key,locale)))) {
    const asset = path.join('assets/brand-home', name);
    const original = await readFile(path.join(repo, 'site', asset));
    const copy = await readFile(path.join(target, asset));
    assert.ok(copy.subarray(0, 5).equals(Buffer.from('%PDF-')), name);
    assert.equal(createHash('sha256').update(original).digest('hex'),
      createHash('sha256').update(copy).digest('hex'), name);
  }
  for (const route of ['/services/','/book/','/training/','/sv/tjanster/','/da/ydelser/']) {
    const updated = await readFile(publicFile(route), 'utf8');
    const original = await readFile(path.join(repo, 'site', route, 'index.html'), 'utf8');
    const originalMain = main(original);
    const updatedMain = main(updated);
    assert.match(updated, /class="fr-header"/, route);
    for (const match of originalMain.matchAll(/\b(?:id|action|name)="[^"]+"/g)) {
      assert.ok(updated.includes(match[0]), route+' lost '+match[0]);
    }
    const updatedLinks = hrefs(updatedMain);
    for (const destination of hrefs(originalMain)) {
      assert.ok(updatedLinks.includes(destination), route+' lost '+destination);
    }
    if (originalMain.includes('id="ai-assistants"')) {
      const lang = updated.match(/<html[^>]+lang="([^"]+)"/)[1];
      assert.ok(updatedLinks.includes(routeFor(lang,'services',workflowSlug)),route+' agent service entry');
    }
  }
  assert.match(await readFile(path.join(target,'robots.txt'), 'utf8'), /Disallow: \/\s*$/m);
  assert.match(await readFile(path.join(target,'_headers'), 'utf8'), /X-Robots-Tag: noindex, nofollow/);
  for (const route of ['/functions/api/contact.js','/tests/check-site.mjs','/wrangler.toml']) {
    await assert.rejects(access(publicFile(route)), {code:'ENOENT'}, route);
  }
});

test('redesign sitemap covers all discovery pages and each page has reciprocal language alternatives', async () => {
  const xml = await readFile(path.join(target,'sitemap-sundai.xml'),'utf8');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
  const routes = languages.flatMap(lang=>[
    routeFor(lang),routeFor(lang,'evidence-sprint'),profileRoutes[lang],trustRoutes[lang],caseRoutes[lang],routeFor(lang,'read'),routeFor(lang,'partners'),routeFor(lang,'governance-quote'),
    routeFor(lang,'free-guides'),...legacyGuideSlugs.map(slug=>routeFor(lang,'free-guides',slug)),
    ...articleSlugs.map(slug=>routeFor(lang,'read',slug)),
    ...(lang === 'en' ? [subsidyGuide, ...workflowGuides].map(record => routeFor(lang,'read',record.slug)) : []),
    ...courseSlugs.map(slug=>routeFor(lang,'courses',slug)),
    ...[...servicePages,shopifyPilot,'security-questionnaires'].map(slug=>routeFor(lang,'services',slug))
  ]);
  assert.deepEqual(urls.slice().sort(),routes.map(route=>'https://sundaibot.com'+route).sort());
  assert.ok(urls.every(url=>!url.includes('intro-call')));
  for(const url of urls){
    const html = await readFile(publicFile(new URL(url).pathname),'utf8');
    assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
    assert.ok(html.includes('rel="canonical" href="'+url+'"'));
    const alternateLinks=[...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
    const englishOnly = [subsidyGuide, ...workflowGuides].some(record => new URL(url).pathname === routeFor('en','read',record.slug));
    assert.deepEqual(alternateLinks.map(m=>m[1]).sort(),englishOnly ? ['en','x-default'] : ['da','en','he','sv','x-default']);
    for(const [,language,other] of alternateLinks){
      assert.ok(urls.includes(other));
      const translated = await readFile(publicFile(new URL(other).pathname),'utf8');
      assert.ok(translated.includes('href="'+url+'"'),language+' lacks return link');
    }
    assert.match(html,/<meta name="robots" content="noindex,follow">/);
    const entities = [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)].map(match => JSON.parse(match[1]));
    assert.ok(entities.some(entity => entity.url === url), url + ' canonical structured entity');
  }
});

async function verifyFrameworkDestinations(output) {
  const frameworkIds = ['soc2','iso27001','iso42001','gdpr','eu-ai-act'];
  const trustDocuments = new Map();
  for (const [lang, route] of Object.entries(trustRoutes)) {
    const html = await readFile(path.join(output,route,'index.html'),'utf8');
    assert.match(html, new RegExp('<html[^>]+lang="'+lang+'"'), route);
    assert.ok(html.includes('rel="canonical" href="https://sundaibot.com'+route+'"'), route+' canonical URL');
    const article = main(html);
    for (const id of frameworkIds) assert.ok(article.includes('id="framework-'+id+'"'),route+' section '+id);
    trustDocuments.set(lang,route);
  }
  const htmlFiles = (await readdir(output,{recursive:true})).filter(file=>file.endsWith('.html'));
  for (const file of htmlFiles) {
    const html = await readFile(path.join(output,file),'utf8');
    const lang = html.match(/<html\b[^>]*\blang="([^"]+)"/i)?.[1];
    const trustRoute = trustDocuments.get(lang);
    assert.ok(trustRoute, file+' page language');
    assert.match(html, /<header\b[^>]*\bclass="fr-header"/, file+' branded navigation');
    const footer = html.match(/<footer\b[^>]*\bclass="fr-footer"[^>]*>([\s\S]*?)<\/footer>/i)?.[1];
    assert.ok(footer,file+' branded footer');
    const strip = footer.match(/<section\b[^>]*\bclass="fr-frameworks"[^>]*>([\s\S]*?)<\/section>/i)?.[1];
    assert.ok(strip,file+' frameworks section');
    const links = new Map();
    for (const [,attrs,body] of strip.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
      const id = body.match(/src="\/assets\/framework-([^"]+)\.svg"/)?.[1];
      const href = attrs.match(/\bhref="([^"]+)"/)?.[1];
      assert.ok(id && href,file+' linked framework emblem');
      links.set(id,new URL(href,'https://sundaibot.com/'+file).href);
    }
    assert.equal(links.size,frameworkIds.length,file+' different frameworks');
    for (const id of frameworkIds) {
      assert.equal(links.get(id),'https://sundaibot.com'+trustRoute+'#framework-'+id,file+' '+id);
    }
  }
}

let publicBuild;
async function builtPublicSite() {
  publicBuild ??= buildReferencePreview(true);
  await publicBuild;
  return path.join(repo, 'dist/brand-public');
}

test('the evidence sprint keeps language choices, pricing, proof and call requests consistent', async () => {
  const output = await builtPublicSite();
  const elements = node => [node, ...(node.children || []).flatMap(elements)].filter(el => el.type === 'element');
  const content = node => node.value ?? node.children.map(content).join('');
  const sprintPaths = languages.map(lang => routeFor(lang, 'evidence-sprint')).sort();
  const leads = new Set();
  for (const lang of languages) {
    const route = routeFor(lang, 'evidence-sprint');
    const doc = fromHtml(await readFile(path.join(output, route, 'index.html'), 'utf8'));
    const all = elements(doc);
    const single = selector => {
      const matches = all.filter(el => selector.startsWith('.') ?
        el.properties.className?.includes(selector.slice(1)) : el.tagName === selector);
      assert.equal(matches.length, 1, route + ' one ' + selector);
      return matches[0];
    };
    assert.equal(single('html').properties.lang, lang, route);
    assert.equal(single('html').properties.dir, lang === 'he' ? 'rtl' : 'ltr', route);
    const links = elements(single('.sprint-lang')).filter(el => el.tagName === 'a');
    assert.deepEqual(links.map(link => link.properties.href).sort(), sprintPaths, route + ' language choices');
    const amounts = node => content(node).replace(/[.,\s€]/g,'');
    const tags = (node, tag) => elements(node).filter(el => el.tagName === tag);
    function comparePlans(section, fees, expectedRows) {
      const tables = tags(section, 'table');
      assert.equal(tables.length, 1, route + ' one comparison per section');
      const table = tables[0];
      assert.ok(!elements(table).some(el => el.properties.hidden || el.tagName === 'details'),
        route + ' all comparison cells available together');
      const [head, ...rows] = tags(table, 'tr');
      const headers = tags(head, 'th');
      assert.equal(headers.length, 3, route + ' feature label and two plans');
      assert.ok(headers.every(el => el.properties.scope === 'col' && content(el).trim()), route + ' named columns');
      const plans = headers.slice(1);
      for (const [i, plan] of plans.entries()) {
        assert.ok(tags(plan, 'span').some(el => content(el).trim()), route + ' plan name');
        assert.deepEqual(tags(plan, 'strong').map(amounts), [String(fees[i])], route + ' fee ' + fees[i]);
      }
      assert.equal(rows.length, expectedRows.length, route + ' feature count');
      for (const [index, row] of rows.entries()) {
        const labels = tags(row, 'th');
        assert.equal(labels.length, 1, route + ' one feature per row');
        assert.ok(labels[0].properties.scope === 'row' && content(labels[0]).trim(), route + ' named feature');
        const cells = tags(row, 'td');
        assert.equal(cells.length, 2, route + ' both plans compared');
        for (const [i, cell] of cells.entries()) {
          const expected = expectedRows[index][i];
          const label = route + ' ' + content(labels[0]) + ' / ' + content(plans[i]);
          assert.ok(content(cell).trim(), label + ' readable value');
          if (typeof expected === 'number') {
            assert.deepEqual(content(cell).match(/\d+/g), [String(expected)], label);
          } else if (expected !== null) {
            assert.ok(elements(cell).some(el => el.properties.className?.includes(expected)), label);
          }
        }
      }
      return plans;
    }
    assert.ok(amounts(single('.offer')).includes('149'), route + ' initial review first');
    const pricing = single('.pricing');
    const prices = single('.prices');
    const pilot = single('.sprint-pilot');
    assert.equal(pricing.properties.id, 'pricing', route + ' setup link target');
    const demo = single('.demo');
    const sections = elements(single('main')).filter(el => el.tagName === 'section');
    assert.equal(sections[sections.indexOf(demo) + 1], pricing, route + ' compare prices after the example');
    assert.ok(elements(pricing).includes(prices) && elements(pricing).includes(pilot), route + ' pricing and pilot together');
    const [, sprint] = comparePlans(prices, [149,3900], [
      [20,null], ['yes','yes'], ['yes','yes'], ['no','yes'], ['no','yes'],
      ['no','yes'], ['no','yes'], ['no','yes']
    ]);
    assert.match(content(sprint), /14/, route + ' sprint duration');
    assert.ok(tags(pilot, 'h3').some(el => amounts(el).includes('2450') && /\p{L}/u.test(content(el))),
      route + ' named pilot price');
    assert.match(content(pilot), /2027/, route + ' pilot year');
    assert.match(content(pilot), /50\s*%/, route + ' pilot deposit');
    assert.ok(amounts(pilot).includes('1225'), route + ' deposit amount');
    const disclosure = single('.support');
    const support = single('.support-plans');
    assert.equal(disclosure.tagName, 'details', route + ' optional monthly comparison');
    assert.ok(tags(disclosure, 'summary').some(el => content(el).trim()), route + ' named disclosure');
    assert.ok(elements(disclosure).includes(support), route + ' plans inside disclosure');
    assert.ok(!elements(support).some(el => el.properties.hidden || el.tagName === 'details'), route + ' no nested plan controls');
    const monthly = comparePlans(support, [149,295], [
      [5,5], ['no',2], ['no',50], ['no','yes'], ['no','yes'], ['no',30]
    ]);
    const quotes = tags(support, 'a').filter(el => el.properties.dataPlan);
    assert.equal(quotes.length, 2, route + ' two monthly quote links');
    assert.match(content(single('.corrections')), /30/, route + ' correction period');
    for (const [i, [code, name]] of [['keep','Keep Current'],['monthly','Buyer Ready']].entries()) {
      assert.ok(content(monthly[i]).includes(name), route + ' ' + name);
      assert.equal(quotes.find(el => el.properties.dataPlan === code)?.properties.href,
        routeFor(lang,'governance-quote')+'?plan='+code+'#request', route + ' quote ' + code);
    }
    assert.ok(amounts(single('.separate-review')).includes('1950'),route + ' distinct assessment');
    if (lang === 'en') assert.equal(content(single('h1')), 'Is a customer security questionnaire holding up your next deal?');
    assert.match(content(single('blockquote')), /mapped out our exact risk profile/, route + ' approved EASQ excerpt');
    const forms = elements(single('.sprint')).filter(el => el.tagName === 'form');
    assert.equal(forms.length, 1, route + ' one call form');
    const {dataLang, dataBookingMinutes, action} = forms[0].properties;
    assert.equal(dataLang, lang, route + ' form locale');
    assert.equal(dataBookingMinutes, '10', route + ' call duration');
    assert.equal(action, '/api/contact', route + ' form destination');
    assert.equal(all.filter(el => el.properties.id === 'call').length, 1, route + ' call target');
    leads.add(content(single('.lead')).trim());
  }
  assert.equal(leads.size, languages.length, 'each sprint has a localized introduction');
});

test('public pages use localized trust links and publish discoverable guides and agent services', async () => {
  const output = await builtPublicSite();
  await verifyFrameworkDestinations(output);
  const publicPage = route => readFile(path.join(output,route,'index.html'),'utf8');
  const canonical = route => new URL(route,'https://sundaibot.com').href;
  const cover = canonical('/assets/brand-home/compliance-first.jpg');
  const socialLocales = {en:'en_GB', he:'he_IL', sv:'sv_SE', da:'da_DK'};
  const reviewTopics = {
    'ai-client-access-review':'cloud-security',
    'ai-cost-per-approved-quote':'secure-ai-automation',
    'iso-27001-42001-ai-evidence':'readiness-review',
    'monthly-ai-review':'compliance-ai-governance'
  };
  const nodes = html => [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map(match=>JSON.parse(match[1]));
  const directory = JSON.parse(await readFile(path.join(output,'discovery.json'),'utf8'));
  const llms = await readFile(path.join(output,'llms.txt'),'utf8');
  const robots = await readFile(path.join(repo,'site/robots.txt'),'utf8');
  const publicRobots = await readFile(path.join(output,'robots.txt'),'utf8');
  assert.ok(publicRobots.startsWith(robots.trimEnd()), 'existing crawler policies and sitemap declarations');
  assert.match(publicRobots,/^Sitemap: https:\/\/sundaibot\.com\/sitemap-sundai\.xml$/m);
  for (const lang of languages) {
    const homeHtml = await publicPage(routeFor(lang));
    const home = main(homeHtml);
    const schema = nodes(homeHtml);
    const org = schema.find(node => node['@type'] === 'WebPage')?.publisher;
    assert.equal(org?.founder?.name, founderName(lang), lang + ' organization founder');
    assert.deepEqual([...org.contactPoint.availableLanguage].sort(), [...languages].sort());
    const services = org.hasOfferCatalog.itemListElement.map(offer => offer.itemOffered);
    const serviceUrlFor = slug => routeFor(lang,'services',slug);
    assert.deepEqual(services.map(service => service.url).sort(), [
      ...['cloud-security','secure-ai-automation','compliance-ai-governance'].map(slug => canonical(serviceUrlFor(slug))),
      canonical(routeFor(lang))+'#monthly-oversight', canonical(routeFor(lang))+'#courses'
    ].sort(), lang + ' localised service catalogue');
    assert.ok(services.every(service => service['@type'] === 'Service' && service.name && service.provider['@id'] === org['@id']));
    const meta = searchCopy[lang];
    assert.ok(homeHtml.includes('<title>'+meta.home+' | SundAI</title>'), lang + ' search title');
    assert.ok(homeHtml.includes('<meta name="description" content="'+meta.homeLead+'">'), lang + ' search description');
    assert.ok(homeHtml.includes('<meta property="og:image" content="'+cover+'">'), lang + ' social image');
    assert.ok(homeHtml.includes('<meta property="og:locale" content="'+socialLocales[lang]+'">'));
    const alternates = [...homeHtml.matchAll(/<meta property="og:locale:alternate" content="([^"]+)">/g)].map(m => m[1]);
    assert.deepEqual(alternates.sort(),languages.filter(l => l !== lang).map(l => socialLocales[l]).sort());
    const faq = schema.find(node => node['@type'] === 'FAQPage');
    const visibleFaq = [...home.matchAll(/<details name="homepage-faq"><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)];
    assert.ok(visibleFaq.length > 0, lang + ' visible frequently asked questions');
    assert.deepEqual(faq?.mainEntity.map(q => [q.name,q.acceptedAnswer.text]), visibleFaq.map(([,q,a]) => [q,a]), lang + ' FAQ schema matches the page');
    const cards = home.slice(home.indexOf('class="biz-grid"'),home.indexOf('id="sample-report"'));
    assert.equal(cards.match(/class="pc-service"/g)?.length, 3, lang + ' three service cards');
    const governance = serviceUrlFor('compliance-ai-governance');
    assert.deepEqual(hrefs(cards), [serviceUrlFor('cloud-security'),governance,governance+'#monthly-review']);
    assert.match(await publicPage(governance), /id="monthly-review"/, lang + ' monthly review destination');
    assert.doesNotMatch(home, /pizza|73\s*%|restaurant|restaurang|מסעדה/i, lang + ' homepage excludes the former case');
    const header = homeHtml.match(/<header\b[^>]*id="fr-top"[\s\S]*?<\/header>/)?.[0];
    const sprintPath = routeFor(lang,'evidence-sprint');
    assert.equal(hrefs(header).filter(url => url === sprintPath).length, 2, lang + ' sprint in desktop and mobile menus');
    const plannerLang = lang === 'he' ? 'en' : lang;
    const evidence = home.match(/<section\b[^>]*id="evidence"[\s\S]*?<\/section>/)?.[0];
    const resultSection = home.match(/<section\b[^>]*id="results"[\s\S]*?<\/section>/)?.[0];
    assert.match(resultSection, /TechBuddy/, lang + ' education partnership retained');
    assert.match(resultSection, /NIS2 Supplier Evidence Sprint/);
    assert.deepEqual(hrefs(resultSection), [sprintPath+'#call','#schools']);
    if (lang === 'en') assert.match(resultSection, />Request a 10-minute call<\/a>/);
    const businessIntro = home.match(/<div class="biz-question">([\s\S]*?)<\/div>/)[1];
    assert.deepEqual(hrefs(businessIntro), [sprintPath], lang + ' sprint in the business introduction');
    assert.match(businessIntro, /NIS2 Supplier Evidence Sprint/);
    const casePage = await publicPage(caseRoutes[lang]);
    const costs = main(casePage).match(/<h2 id="onboarding-costs"[^>]*>([\s\S]*?)<\/section>/)[1];
    assert.match(costs, /73\s*%/);
    assert.match(costs, /DKK/);
    assert.match(main(casePage), /73\s*%/, lang + ' same onboarding saving on the case page');
    assert.match(main(casePage), /DKK/, lang + ' currency for the case comparison');
    assert.match(casePage, new RegExp('<html[^>]*lang="' + lang + '"'), lang + ' case study destination language');
    const planner = home.match(/<a\b[^>]*href="([^"]*#planner)"[^>]*>([\s\S]*?)<\/a>/);
    assert.ok(planner && hrefs(evidence).includes(planner[1]), lang + ' workflow planner in the examples');
    const plannerPage = await publicPage(new URL(planner[1], canonical('/')).pathname);
    assert.match(plannerPage, /<[^>]*id="planner"[^>]*data-service-planner/, lang + ' direct link to interactive controls');
    assert.match(plannerPage, new RegExp('<html[^>]*lang="' + plannerLang + '"'), lang + ' planner destination language');
    if (lang === 'he') {
      const englishNotice = /(?:^|>)[^<>]*\(באנגלית\)[^<>]*(?:<|$)/;
      assert.doesNotMatch(businessIntro, englishNotice, 'localized sprint link');
      assert.doesNotMatch(resultSection, englishNotice, 'localized sprint call link');
      assert.match(planner[2], englishNotice, 'Hebrew planner link identifies English content');
    }
    const hub = routeFor(lang,'read');
    const serviceRoute = routeFor(lang,'services',workflowSlug);
    const serviceUrl = canonical(serviceRoute);
    const serviceHtml = await publicPage(serviceRoute);
    const service = nodes(serviceHtml).find(node => node['@type'] === 'Service');
    assert.equal(service.url, serviceUrl);
    assert.equal(service.provider.name, 'SundAI');
    assert.equal(service.mainEntityOfPage['@id'], serviceUrl);
    assert.equal(service.mainEntityOfPage.inLanguage, lang);
    assert.match(serviceHtml, /<meta name="robots" content="index,follow">/);
    const parent = directory.services.find(item => item.id === parentService);
    const detail = parent.relatedPages.find(item => item.id === workflowSlug);
    assert.equal(detail.locales[lang].url, serviceUrl);
    assert.ok(llms.includes(serviceUrl), lang+' agents service in plain-text directory');
    const entries = directory.practicalGuides[lang];
    assert.equal(entries.hub,canonical(hub));
    assert.ok(llms.includes(entries.hub));
    const hubHtml = await publicPage(hub);
    const feed = await readFile(path.join(output,hub,'feed.xml'),'utf8');
    assert.ok(hubHtml.includes('type="application/rss+xml"') && hubHtml.includes('href="'+canonical(hub)+'feed.xml"'));
    assert.ok(feed.includes('<language>'+lang+'</language>'));
    const feedUrls = [...feed.matchAll(/<guid isPermaLink="true">([^<]+)<\/guid>/g)].map(match=>match[1]);
    const publishedGuides = lang === 'en' ? [...guides,subsidyGuide,...workflowGuides] : guides;
    assert.deepEqual(feedUrls.sort(),publishedGuides.map(guide=>canonical(routeFor(lang,'read',guide.slug))).sort());
    for (const record of workflowGuides) {
      const guidePath = routeFor(lang,'read',record.slug);
      assert.equal(hrefs(hubHtml).includes(guidePath), lang === 'en');
      assert.equal(entries.articles.filter(a => a.url === canonical(guidePath)).length, lang === 'en' ? 1 : 0);
      if (lang !== 'en') continue;
      const page = await publicPage(guidePath);
      const schema = nodes(page).find(node => node['@type'] === 'Article');
      assert.equal(schema.headline, record.title);
      assert.equal(schema.datePublished, record.published);
      if (record.searchTitle) assert.ok(page.includes('<title>'+record.searchTitle+' | SundAI</title>'));
      assert.equal(schema.image, canonical(record.image));
      assert.ok(main(page).includes('src="'+record.image+'"'));
      await access(path.join(output,record.image));
      assert.match(page, /<meta name="robots" content="index,follow">/);
      if (record.actionPath) {
        assert.ok(hrefs(main(page)).includes(record.actionPath));
        const [service, anchor] = record.actionPath.split('#');
        assert.ok(main(await publicPage(service)).includes('id="'+anchor+'"'));
      } else {
        assert.ok(main(page).includes('topic='+record.topic+'&amp;via=article'));
      }
      for (const {url} of record.sources) assert.ok(hrefs(page).includes(url),url);
      for (const [,url] of record.more) assert.ok(hrefs(page).includes(url),url);
    }
    const subsidyPath = routeFor(lang,'read',subsidyGuide.slug);
    assert.equal(hrefs(hubHtml).includes(subsidyPath),lang === 'en');
    assert.equal(entries.articles.filter(a => a.url === canonical(subsidyPath)).length,lang === 'en' ? 1 : 0);
    if (lang === 'en') {
      const guide = await publicPage(subsidyPath);
      assert.ok(main(guide).includes('<h1>'+subsidyGuide.title+'</h1>'));
      assert.ok(guide.includes('name="robots" content="index,follow"'));
      assert.ok(main(guide).includes('src="'+subsidyGuide.image+'"'));
      await access(path.join(output,subsidyGuide.image));
      const schema = nodes(guide).find(node => node['@type'] === 'Article');
      assert.equal(schema.datePublished,'2026-12-22');
      assert.equal(schema.image,canonical(subsidyGuide.image));
      assert.equal(subsidyGuide.sources.length,11);
      for (const {url} of subsidyGuide.sources) assert.ok(hrefs(guide).includes(url),url);
    }
    assert.deepEqual(await readFile(path.join(target,hub,'feed.xml'),'utf8'),feed);

    assert.ok(nodes(hubHtml).some(node=>node['@type']==='CollectionPage' && node.url===entries.hub));
    assert.match(hubHtml,/<meta name="robots" content="index,follow">/);
    for (const slug of Object.keys(reviewTopics)) {
      const route = routeFor(lang,'read',slug);
      assert.ok(articleSlugs.includes(slug) && hrefs(home).includes(route) && hrefs(hubHtml).includes(route), route + ' homepage and library links');
    }
    for (const record of guides) {
      const guide = {...record, ...record.text[lang]};
      const route = routeFor(lang,'read',guide.slug);
      const url = canonical(route);
      const html = await publicPage(route);
      const schemas = nodes(html);
      const article = schemas.find(node=>node['@type']==='Article');
      const trail = schemas.find(node=>node['@type']==='BreadcrumbList');
      assert.equal(article.headline,guide.text[lang].title,route);
      if (reviewTopics[guide.slug]) {
        const links = hrefs(main(html));
        const destination = routeFor(lang) + guide.related + (guide.slug === 'monthly-ai-review' ? '#monthly-review' : '');
        assert.ok(links.includes(destination),route + ' related service');
        assert.ok(links.includes(routeFor(lang,'intro-call')+'?topic='+reviewTopics[guide.slug]+'&via=article'),route + ' consultation');
        assert.equal(article.datePublished,'2026-12-13',route);
        assert.equal(article.image,cover,route);
        assert.ok(guide.sources.length >= 2 && guide.text[lang].exercise,route + ' practical guide and sources');
        assert.doesNotMatch(main(html),/>undefined</);
      }
      assert.equal(article.inLanguage,lang,route);
      assert.equal(article.mainEntityOfPage,url,route);
      assert.equal(article.author.name,'SundAI',route);
      assert.equal(article.datePublished,html.match(/<time\b[^>]*datetime="([^"]+)"/)?.[1],route);
      assert.deepEqual(trail.itemListElement.map(item=>item.item),[canonical(routeFor(lang)),entries.hub,url],route);
      assert.ok(entries.articles.some(entry=>entry.url===url && entry.title===article.headline),route);
      assert.ok(llms.includes(url), route+' missing from plain-text directory');
      assert.match(html,/<meta name="robots" content="index,follow">/);
      if (['market-research-with-ai','diagnose-signup-dropoff'].includes(guide.slug)) {
        assert.equal(article.datePublished, guide.published, route);
        assert.ok(hrefs(hubHtml).includes(route+'#work-tool'),route+' missing tool shortcut');
        assert.ok(hrefs(main(html)).includes('#work-tool'),route+' missing article shortcut');
        assert.match(html,/id="work-tool"/);
        assert.ok(html.includes('/assets/brand-home/editorial-tools.js'),route);
        assert.ok(hrefs(main(html)).includes(routeFor(lang,'intro-call')+'?topic=secure-ai-automation&via='+guide.slug),route);
      }
      const staffing = 'ai-headcount-savings-realised-value';
      const approval = 'secure-ai-adoption-team-handoffs';
      if (lang !== 'da' && [staffing, approval].includes(guide.slug)) {
        assert.equal(article.datePublished, '2026-11-25', route);
        assert.equal(article.dateModified, '2026-12-14', route);
        assert.ok(hrefs(hubHtml).includes(route+'#decision-aid'), route+' missing library shortcut');
        assert.ok(hrefs(main(html)).includes('#decision-aid'), route+' missing article shortcut');
        assert.ok(hrefs(main(html)).includes(routeFor(lang,'read',guide.slug === staffing ? approval : staffing)), route+' companion');
        assert.match(main(html), /id="decision-aid"/);
        assert.ok(html.includes('/assets/brand-home/decision-aids.css'), route);
        assert.equal(html.includes('/assets/brand-home/decision-aids.js'), guide.slug === staffing, route);
        if (guide.slug === staffing) {
          assert.equal(main(html).match(/type="range"/g)?.length, 2, route);
          assert.match(main(html), /data-figure="months">20</, route);
          assert.match(main(html), /data-figure="threshold">67</, route);
        } else {
          assert.equal(main(html).match(/<details>/g)?.length, 3, route);
          for (const term of ['GDPR', 'NIS2', '2027', '2028']) assert.ok(main(html).includes(term), route+' '+term);
        }
      } else {
        assert.ok(!html.includes('/assets/brand-home/decision-aids.'), route+' unexpected decision aid');
      }
      if (guide.modified) {
        assert.equal(article.dateModified, guide.modified, route);
        assert.ok(html.includes('<time itemprop="dateModified" datetime="'+guide.modified+'">'), route+' visible revision');
      }
      if (guide.sectionSources) {
        assert.match(main(html), /<ol><li id="reference-1">/, route+' numbered sources');
        for (const index of guide.sectionSources.flat()) {
          assert.ok(guide.sources[index] && hrefs(main(html)).includes('#reference-'+(index+1)),route+' missing inline source');
          assert.ok(html.includes('id="reference-'+(index+1)+'"'),route+' missing reference target');
        }
      }
      for (const {url:source} of guide.sources) assert.ok(hrefs(html).includes(source),route+' missing reference '+source);
    }
    assert.match(await publicPage(routeFor(lang,'intro-call')),/<meta name="robots" content="noindex,follow">/);
  }
});

test('the library exposes each retained guide at its established URL in the current design', async () => {
  for (const lang of languages) {
    const directory = await readFile(publicFile(routeFor(lang,'read')), 'utf8');
    const archive = archiveLibrary(lang);
    const resources = resourceLibrary(lang);
    const retained = [archive.index, resources.index, ...archive.articles.map(item => item.url), ...resources.items.map(item => item.url)];
    for (const url of retained) {
      assert.ok(hrefs(directory).includes(url), 'directory missing ' + url);
      const page = await readFile(publicFile(url), 'utf8');
      const source = await readFile(path.join(repo, 'site', url, url.endsWith('/') ? 'index.html' : ''), 'utf8');
      assert.match(page, /class="fr-header"/);
      assert.match(page, /class="fr-frameworks"/);
      assert.ok(page.includes('rel="canonical" href="https://sundaibot.com' + url + '"'));
      for (const link of hrefs(main(source))) {
        assert.ok(hrefs(main(page)).includes(link), url + ' lost original content link ' + link);
      }
    }
    const flagship = await readFile(publicFile(routeFor(lang, 'read', 'secure-llm-deployment')), 'utf8');
    assert.ok(hrefs(directory).includes(routeFor(lang, 'read', 'secure-llm-deployment')));
    assert.match(flagship, /class="kn-checks"/);
    assert.ok(hrefs(flagship).includes(routeFor(lang, 'intro-call') + '?topic=decision-review&via=article'));
  }
});

test('automation, workshops and editorial series stay localised and actionable', async () => {
  const headlines = {
    en: "Automate the busywork. Protect what matters.",
    he: "תנו ל־AI לטפל בשגרה. שמרו על מה שחשוב.",
    sv: "Automatisera rutinerna. Skydda det viktiga.",
    da: "Automatisér rutinerne. Beskyt det vigtigste."
  };
  const opening = {
    en: "For businesses that handle client data",
    he: "לחברות שעובדות עם נתוני לקוחות",
    sv: "För företag som hanterar kunduppgifter",
    da: "For virksomheder, der håndterer kundedata"
  };
  const principle = {
    en: 'Compliance first. AI second.',
    he: 'קודם בקרה ואבטחה. אחר כך AI.',
    sv: 'Kraven först. AI sedan.',
    da: 'Kravene først. AI bagefter.'
  };
  const trust = {en:'/trust/',he:'/he/trust/',sv:'/sv/tillit/',da:'/da/tillid/'};
  const topics = {
    'ai-token-waste-architecture-audit':'secure-ai-automation',
    'ai-headcount-savings-realised-value':'secure-ai-automation',
    'secure-ai-adoption-release-gates':'decision-review',
    'secure-ai-adoption-team-handoffs':'secure-ai-automation'
  };
  assert.equal(new Set(articleSlugs).size,articleSlugs.length);
  for (const lang of languages) {
    const home = await readFile(publicFile(routeFor(lang)), 'utf8');
    const quick = quickCalls[lang], offer = quick.topics['roi-check'];
    const closingSection = home.match(/<section class="fr-close"[\s\S]*?<\/section>/)?.[0];
    assert.ok(closingSection?.includes('<h2>' + offer.heading + '</h2>'), lang + ' closing invitation');
    assert.ok(closingSection.includes('<p>' + offer.outcome + '</p>'), lang + ' ROI check scope');
    assert.ok(closingSection.includes('<strong>' + offer.label + '</strong><small>' + quick.subject + '</small>'), lang + ' short call label and duration');
    assert.match(quick.subject, /\b10\b/);
    const pageCopy = home.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ');
    assert.doesNotMatch(pageCopy, /—|&mdash;|&#(?:8212|x2014);|--/i, lang + ' homepage punctuation');
    const title = home.match(/<h1 class="fr-title" id="fr-title">([\s\S]*?)<\/h1>/)?.[1];
    assert.equal(title?.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').trim(), headlines[lang], lang + ' complete headline');
    const hero = home.match(/<section class="fr-landing"[\s\S]*?<\/section>/)?.[0];
    assert.ok(hero?.includes(`<p class="fr-principle">${principle[lang]}</p><h1`), lang+' places the principle above the offer');
    const actions = hero.match(/<div class="fr-hero-links">([\s\S]*?)<\/div>/)?.[1];
    assert.deepEqual(hrefs(actions), [routeFor(lang,'services','secure-ai-automation'),'#sample-report'], lang + ' automation and sample report');
    assert.match(actions, /<small>[^<]*995[^<]*<\/small>/, lang + ' entry price');
    assert.ok(hrefs(hero).includes(routeFor(lang,'partners')), lang+' partner route');
    assert.ok(hrefs(home).includes(routeFor(lang,'services','secure-ai-automation')), lang+' keeps the automation service accessible');
    const header = home.match(/<header class="fr-header"[\s\S]*?<\/header>/)?.[0];
    const sprintCalls = [...header.matchAll(/<a class="[^"]*\bfc-nav\b[^"]*"[^>]*>([^<]+)<\/a>/g)];
    assert.equal(sprintCalls.length, 3, lang + ' home call in desktop, mobile and drawer variants');
    for (const [link, label] of sprintCalls) {
      assert.deepEqual(hrefs(link), [routeFor(lang,'evidence-sprint')+'#call']);
      assert.equal(label, sprintCopy[lang].cta);
    }
    assert.equal(hrefs(header).filter(href => href === '#examples').length, 2, lang+' project links on desktop and mobile');
    assert.ok(hrefs(hero).includes('#courses'), lang+' links to the full workshop catalogue');
    assert.equal(hero.match(/<p class="fr-lead(?: |")/g)?.length, 1, lang+' single business message');
    assert.match(hero, /<a class="fr-trust-link fr-workshop" href="#courses">[^<]+<\/a>/, lang+' workshop option');
    assert.match(hero, /<p class="fr-lead"><strong>[^<]+<\/strong> [^<]+<\/p>/);
    assert.ok(hero.includes('<strong>' + opening[lang] + '</strong>'), lang+' identifies the audience');
    assert.ok(hero.indexOf('id="sd-hero-pills"') > hero.indexOf('class="fr-art"'), lang+' demo controls sit with the illustration');
    const sample = home.match(/<section [^>]*id="sample-report"[\s\S]*?<\/section>/)?.[0];
    assert.ok(sample, lang + ' sample report');
    const sampleTitle = sample.match(/<h2\b[^>]*id="sample-title"[^>]*>([\s\S]*?)<\/h2>/)?.[1];
    assert.match(sampleTitle?.replace(/<[^>]+>|&thinsp;/g, ''), /30\s*%/, lang + ' sample direct cost difference');
    const disclosure = {en:'Illustrative figures', he:'נתונים להמחשה', sv:'Räkneexempel', da:'Regneeksempel'};
    assert.ok(sample.includes(disclosure[lang]), lang + ' example is clearly labelled');
    const findings = sample.match(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/)?.[1];
    assert.equal(findings?.match(/<tr\b/g)?.length, 3, lang + ' three sample findings');
    assert.equal(findings.match(/<td\b/g)?.length, 6, lang + ' before and after values');
    assert.match(findings, /3[.,]50/, lang + ' after review including tool cost');
    assert.equal(sample.match(/role="tab"/g)?.length, 3, lang + ' report controls');
    assert.equal(sample.match(/role="tabpanel"/g)?.length, 3, lang + ' report panels');
    assert.match(sample, /<input\b[^>]*type="range"/, lang + ' quote volume control');
    assert.deepEqual(hrefs(closingSection), ['roi-check','schools'].map(topic =>
      routeFor(lang,'intro-call')+'?topic='+topic+'&via=footer'), lang + ' business first, education still available');
    assert.ok(hrefs(sample).includes('#example-enquiries'), lang + ' report links to the workflow example');
    assert.ok(hrefs(sample).includes(trust[lang]+'#before-launch'), lang+' report links to project evidence');
    assert.ok(hrefs(sample).includes(routeFor(lang,'intro-call')+'?topic=organisations&via=service'),lang+' report links to consultation');
    const evidencePage = await readFile(publicFile(trust[lang]), 'utf8');
    assert.match(evidencePage, /id="before-launch" aria-labelledby="before-launch-title"/);
    const hub = await readFile(publicFile(routeFor(lang,'read')), 'utf8');
    for (const [slug, topic] of Object.entries(topics)) {
      const route = routeFor(lang,'read',slug);
      assert.ok(hrefs(hub).includes(route), route+' library link');
      const article = await readFile(publicFile(route), 'utf8');
      assert.ok(hrefs(main(article)).includes(routeFor(lang,'intro-call')+'?topic='+topic+'&via='+slug),route+' consultation link');
      assert.match(article, /datetime="2026-11-25"/);
      assert.ok(main(article).includes('ISO/IEC') && main(article).includes('42001'),route+' standards');
      const guide=guides.find(item=>item.slug===slug);
      assert.equal(guide.text[lang].sections.length,5);
      assert.ok(guide.text[lang].exercise);
      for(const source of (guide.text[lang].sources ?? guide.sources)) assert.ok(hrefs(main(article)).includes(source.url),route+' source '+source.url);
    }
  }
});

test('each homepage pairs the founder with a localised IT offer, proof and two workshop exercises', async () => {
  const providerHeading = {
    en: "Ready to hand over an AI system?",
    he: "רוצים לבדוק את המערכת לפני המסירה ללקוח?",
    sv: "Ska ni leverera en AI-lösning till en kund?",
    da: "Skal I levere en AI-løsning til en kunde?"
  };
  for (const lang of languages) {
    const page = main(await readFile(publicFile(routeFor(lang)), 'utf8'));
    const team = page.match(/<div class="biz-team" id="our-team" role="group" aria-labelledby="team-title">([\s\S]*?)<div class="biz-actions">/)?.[1];
    const label = {en:'Our team', he:'הצוות שלנו', sv:'Vårt team', da:'Vores team'}[lang];
    assert.ok(team?.includes('<h2 id="team-title">' + label + '</h2>'), lang + ' localised team heading');
    assert.match(team, /<\/h2>\s*<p>[^<]+<\/p>/);
    assert.ok(team.includes('class="biz-founder"'), lang + ' existing profile belongs to the team');
    const founder = page.match(/<div class="biz-founder">([\s\S]*?)<\/header>/)?.[1];
    assert.ok(founder?.includes(founderName(lang)), lang);
    if (lang === 'he') {
      const institutions = page.match(/<div class="fr-studies"[\s\S]*?<\/div><\/div>/)?.[0] ?? '';
      assert.ok(institutions.includes('Erasmus+') && institutions.includes('Johns Hopkins University'));
      assert.ok(hrefs(institutions).includes(profileRoutes.he + '#exchange'));
      assert.ok(team.includes('משרד בוטיק'));
      assert.ok(page.includes('class="fr-education-partner"') && hrefs(page).includes('https://techbuddy.co.il/academy'));
      assert.ok(page.includes('/assets/brands/techbuddy-white.svg'));
    } else {
      assert.ok(!page.includes('class="fr-education"'));
    }
    const reportUrl = '/assets/brand-home/SundAI_Access_Test.pdf';
    assert.ok(['ISO', 'GDPR', 'EU AI Act', 'Microsoft Sentinel', '48'].every(term => founder.includes(term)), lang + ' technical profile');
    assert.ok(hrefs(founder).includes(reportUrl), lang + ' printable report');
    assert.equal((await readFile(publicFile(reportUrl))).toString('ascii', 0, 5), '%PDF-');
    const report = page.match(/<dialog id="access-report"[\s\S]*?<\/dialog>/)?.[0];
    assert.equal(report?.match(/<th scope="row">/g)?.length, 7, lang + ' seven access scenarios');
    assert.equal(report?.match(/class="access-changed"/g)?.length, 3, lang + ' two cross-client requests and one unknown document');
    assert.equal(page.match(/aria-controls="access-report"/g)?.length, 2, lang + ' report available from both routes');
    assert.ok(page.match(/id="example-incidents">([\s\S]*?)<\/details>/)?.[1].includes('Sentinel-AI-AutoTriage'), lang + ' keep Sentinel in the incident example');
    assert.doesNotMatch(founder, /Pizza|restaurant|restaurang|מסעדה/i);
    const approvalCase = page.match(/id="example-approvals">([\s\S]*?)<\/details>/)?.[1];
    assert.ok(hrefs(approvalCase).includes('https://github.com/Popoo2020/Secure-Agent-Control-Plane'), lang + ' agent approval evidence');
    for (const width of [300, 540]) {
      const src = '/assets/brand-home/eric-ariel-rimon-' + width + '.webp';
      assert.ok(founder.includes(src + ' ' + width + 'w'), lang);
      const image = await readFile(publicFile(src));
      assert.equal(image.toString('ascii', 8, 12), 'WEBP');
      assert.ok(image.length < 50000, 'lightweight portrait');
    }
    const partners = page.match(/<section id="it-providers"[\s\S]*?<\/section>/)?.[0];
    assert.ok(hrefs(partners).includes(reportUrl) && !hrefs(partners).includes('#it-providers'), lang + ' provider report without a self-link');
    const offer = page.match(/<div class="biz-question">([\s\S]*?)<\/div>/)?.[1];
    assert.ok(offer.includes(({"en": "Should you automate it at all?", "he": "האם האוטומציה בכלל משתלמת לכם?", "sv": "Lönar det sig ens att automatisera?", "da": "Kan det overhovedet betale sig at automatisere?"})[lang]) && offer.includes('GRC'), lang + ' cost and controls');
    assert.match(offer, /upkeep|תחזוקה|drift/);
    assert.match(offer, /time saved|זמן שנחסך|sparad tid|sparet tid/);
    const profile = page.match(/<dialog id="founder-background"[\s\S]*?<\/dialog>/)?.[0];
    assert.ok(profile?.includes('RAG-Security-Eval-Harness') && profile.includes('Sentinel-AI-AutoTriage'), lang + ' linked test evidence');
    assert.ok(profile.includes('45') && hrefs(profile).some(url => url.includes('/denmark-in-5-azure/')), lang + ' training experience and delivery example');
    assert.ok(profile.includes('Johns Hopkins') && profile.includes('EC-Council') && profile.includes('BSI'), lang + ' selected training');
    assert.match(report, /<details class="access-tests">/);
    assert.equal(report.match(/class="access-mobile-label"/g)?.length, 14, lang + ' paired mobile labels');
    assert.ok(partners.includes('<h2 id="msp-title">'+providerHeading[lang]+'</h2>'), lang + ' provider handover offer');
    const training = page.slice(page.indexOf('id="courses"'), page.indexOf('id="articles"'));
    assert.equal(training.match(/class="msp-exercise"/g)?.length, 2, lang + ' exercises in staff workshop');
    assert.equal(page.match(/class="biz-founder"/g)?.length, 1, lang + ' one founder profile');
    assert.doesNotMatch(partners, /biz-founder|eric-ariel-rimon|msp-exercise/);
    assert.match(partners, /photo_team\.webp/);
    assert.doesNotMatch(page, /__[A-Z_]+__/);
    const chapters = ['organisations','services-title','monthly-oversight','sample-report','our-team','evidence','examples','results','it-providers','schools','courses','training-partners','articles','faq'];
    let previous = -1;
    for (const id of chapters) {
      const current = page.indexOf('id="' + id + '"');
      assert.ok(current > previous, lang + ' chapter order at ' + id);
      previous = current;
    }
    assert.equal(page.match(/id="faq"/g)?.length, 1);
    assert.match(page, /<details class="biz-library">\s*<summary id="examples-title">/);
    assert.doesNotMatch(training, /<details[^>]*\sopen\b/);
    assert.ok(hrefs(partners).includes(routeFor(lang, 'intro-call') + '?topic=it-provider&via=partner'), lang);
    const actions = page.match(/<div class="biz-actions">([\s\S]*?)<\/div>/)?.[1];
    assert.ok(hrefs(actions).includes(routeFor(lang, 'intro-call') + '?topic=roi-check&via=service'), lang + ' business ROI request');
  }
});

test('business examples pair a short project title with evidence and a local call in every language', async () => {
  const topics = {
    onboarding: 'private-ai-agents-rag', enquiries: 'roi-check',
    orders: 'shopify-first-order', briefings: 'roi-check',
    incidents: 'cloud-security', access: 'cloud-security',
    approvals: 'private-ai-agents-rag', 'evidence-review': 'compliance-ai-governance'
  };
  const headings = new Set();
  for (const lang of languages) {
    const page = main(await readFile(publicFile(routeFor(lang)), 'utf8'));
    assert.ok(hrefs(page).includes('#it-providers'), lang);
    assert.ok(page.includes('id="examples" role="region" aria-labelledby="examples-title"'), lang);
    const cases = [...page.matchAll(/<details class="pc-course biz-case" id="example-([^"]+)">([\s\S]*?)<\/details>/g)];
    assert.deepEqual(cases.map(([,key]) => key), Object.keys(topics));
    for (const [,key,body] of cases) {
      const label = body.match(/<summary><strong>([^<]+)<\/strong>/)?.[1];
      assert.ok(label && !label.includes('?') && !headings.has(label), lang + ' unique project title ' + key);
      headings.add(label);
      assert.ok(body.includes('class="biz-measure"'), lang + ' metric for ' + key);
      const [call, evidence] = hrefs(body);
      assert.equal(call, routeFor(lang, 'intro-call') + '?topic=' + topics[key] + '&via=example-' + key);
      assert.ok(key === 'onboarding' ? evidence === routeFor(lang, 'services', 'private-ai-agents-rag') : evidence.startsWith('https://github.com/Popoo2020/'), lang + ' proof for ' + key);
    }
  }
});

test('homepage layouts and language continuity in Chrome', async t => checkHomeViewports(await builtPublicSite(), t));

test('automation and partner offers keep separate 10-minute requests, examples and downloads', async () => {
  const output = await builtPublicSite();
  const read = route => readFile(path.join(output,route,'index.html'),'utf8');
  const sitemap = await readFile(path.join(output,'sitemap-sundai.xml'),'utf8');
  for (const lang of languages) {
    const partner = routeFor(lang, 'partners');
    const service = routeFor(lang, 'services', 'secure-ai-automation');
    const call = routeFor(lang, 'intro-call');
    const clientHtml = await read(service), agencyHtml = await read(partner);
    const client = main(clientHtml), agency = main(agencyHtml);
    const demoStart = client.indexOf('id="arrival-demo"');
    assert.ok(demoStart > client.indexOf('data-ticket') && demoStart < client.indexOf('id="examples"'));
    assert.match(clientHtml, /<script defer src="\/assets\/brand-home\/arrival-demo\.js"><\/script>/);
    assert.ok(clientHtml.indexOf('/arrival-demo.css') > clientHtml.indexOf('/sales.css'));
    assert.doesNotMatch(agencyHtml, /arrival-demo/);
    const links = [whatsappLink(lang), whatsappLink(lang, true)];
    assert.notEqual(...links);
    const chat = client.match(/<section id="whatsapp"[\s\S]*?<\/section>/)?.[0];
    assert.deepEqual(hrefs(chat), [call + '?topic=roi-check&via=service&demo=whatsapp',links[0]]);
    for (const [isPartner,html,body,route] of [[false,clientHtml,client,service],[true,agencyHtml,agency,partner]]) {
      const topic = isPartner ? 'partner-chat' : 'roi-check';
      const header = html.match(/<header class="fr-header"[\s\S]*?<\/header>/)?.[0];
      assert.equal(hrefs(header).filter(v=>v===call+'?topic='+topic+'&via=header').length,3,route+' desktop, mobile and drawer call links');
      assert.ok(html.includes('<link rel="canonical" href="https://sundaibot.com'+route+'">'));
      assert.ok(html.indexOf('/founder-proof.css') > html.indexOf('/sales.css'));
      const founder = body.match(/<section[^>]+id="founder"[\s\S]*?<\/section>/)?.[0];
      assert.ok(founder?.includes(founderName(lang)) && hrefs(founder).includes(profileRoutes[lang]),route+' founder and profile');
      assert.match(founder, /34\s*%/);
      assert.doesNotMatch(founder, /73\s*%|Pizza|restaurant|restaurang|מסעדה/i,route+' commercial founder profile');
      assert.deepEqual(hrefs(founder).filter(url=>!url.startsWith('/assets/')), [profileRoutes[lang]]);
      assert.ok(body.indexOf(founder) < body.indexOf('class="sk-close"'));
      const closing = body.match(/<section class="sk-close"[\s\S]*?<\/section>/)?.[0];
      const whatsapp = links[Number(isPartner)];
      assert.ok(hrefs(closing).includes(whatsapp),route+' direct contact');
      assert.match(whatsapp,/^https:\/\/wa\.me\/4581907480\?text=[^\s&]+$/);
      assert.match(closing, /class="sk-contact"[^>]+rel="noreferrer"/);
      assert.equal(hrefs(body).filter(url=>url.startsWith('https://wa.me/')).length,isPartner?1:2);
    }
    const request = main(await read(call));
    assert.ok(sitemap.includes('https://sundaibot.com' + partner));
    assert.ok(hrefs(client).includes(partner));
    assert.ok(hrefs(agency).includes(service));
    assert.ok(hrefs(client).includes(call + '?topic=roi-check&via=service'));
    assert.ok(hrefs(client).includes(call + '?topic=roi-check&via=service&demo=whatsapp'));
    assert.ok(hrefs(agency).includes(call + '?topic=partner-chat&via=partners'));
    for (const topic of ['roi-check','partner-chat','secure-ai-automation']) {
      assert.ok(request.includes('option value="' + topic + '"'));
    }
    assert.ok(request.includes('id="fc-show-demo"'));
    assert.ok(client.includes('23:40') && client.includes('id="value"'));
    for (const demo of ['en','el','ru','da','he']) {
      const name = 'demo-' + demo;
      assert.ok(client.includes('aria-controls="' + name + '"'));
      const chat = client.split('id="' + name + '"')[1].split('</ol>')[0];
      assert.equal(chat.match(/<li>/g)?.length, 6);
    }
    for (const price of ['€995','€195','€2,190','€345','€4,500','€650']) assert.ok(client.includes(price),price);
    for (const fee of ['€149.25','€328.50','€199.00','€438.00','€248.75','€547.50','€627','€1,045']) assert.ok(agency.includes(fee),fee);
    for (const [page, name] of [[client,'Client'],[agency,'Partner']]) {
      const url = '/downloads/SundAI_' + name + '_Brief.pdf';
      assert.ok(hrefs(page).includes(url));
      const bytes = await readFile(path.join(output,url));
      assert.equal(bytes.subarray(0,5).toString(),'%PDF-');
      assert.ok(bytes.equals(await readFile(path.join(repo,'site',url))));
    }
  }
});

test('arrival demo activates both decisions locally and returns focus to the next panel', async () => {
  const root = await builtPublicSite();
  const script = await readFile(path.join(root,'assets/brand-home/arrival-demo.js'),'utf8');
  for (const lang of languages) {
    const page = await readFile(path.join(root,routeFor(lang,'services','secure-ai-automation'),'index.html'),'utf8');
    const section = page.match(/<section[^>]+id="arrival-demo"[\s\S]*?<\/section>/)[0];
    let focused;
    const panels = [...section.matchAll(/<div data-arrival-panel="(\w+)"([^>]*)>/g)].map(([,name,attrs]) => ({
      dataset:{arrivalPanel:name}, hidden:attrs.includes('hidden'), focus(){ focused = name; }
    }));
    const buttons = [...section.matchAll(/<button type="button" data-arrival-action="(\w+)"([^>]*)>/g)].map(([,name,attrs]) => ({
      dataset:{arrivalAction:name}, hidden:attrs.includes('hidden'),
      addEventListener(event,handler){ assert.equal(event,'click'); this.click = handler; }
    }));
    const actions = {hidden:section.includes('class="arrival-actions" hidden')};
    const visible = (elements, key) => elements.filter(el=>!el.hidden).map(el=>el.dataset[key]);
    assert.deepEqual(visible(panels,'arrivalPanel'),['risk','review'],lang+' readable without scripting');
    assert.ok(actions.hidden && buttons.every(button=>button.hidden));
    const demo = {
      dataset:{},
      querySelector:selector=>selector==='.arrival-actions'?actions:null,
      querySelectorAll:selector=>({'[data-arrival-panel]':panels,'[data-arrival-action]':buttons})[selector]
    };
    runInNewContext(script,{document:{getElementById:id=>id==='arrival-demo'?demo:null}});
    assert.equal(actions.hidden,false);
    for (const [action, state, available] of [
      [null,'risk',['review']], ['review','review',['approve','hold']], ['approve','approved',['reset']],
      ['reset','risk',['review']], ['review','review',['approve','hold']], ['hold','held',['reset']], ['reset','risk',['review']]
    ]) {
      if (action) buttons.find(el=>el.dataset.arrivalAction===action && !el.hidden).click();
      assert.equal(demo.dataset.arrivalState,state);
      assert.deepEqual(visible(panels,'arrivalPanel'),[state]);
      assert.deepEqual(visible(buttons,'arrivalAction'),available);
      if (action) assert.equal(focused,state);
    }
  }
});

test('GRC review offers localized, quote-only plans and keeps the example local', async () => {
  for (const lang of languages) {
    const route = routeFor(lang,'services','security-questionnaires');
    const page = await readFile(publicFile(route),'utf8');
    const contents = main(page);
    const quote = routeFor(lang,'governance-quote');
    const form = await readFile(publicFile(quote),'utf8');
    assert.equal((contents.match(/class="gr-case"/g) || []).length,4);
    assert.ok(contents.includes('gr-button gr-export" disabled'));
    assert.doesNotMatch(contents, /<form[^>]+action=|type="file"|checkout/);
    assert.ok(form.includes('id="grc-choice" hidden'));
    const setup = routeFor(lang,'evidence-sprint')+'#pricing';
    assert.ok(hrefs(contents).includes(setup) && hrefs(form).includes(setup),lang + ' setup pricing');
    assert.ok(form.includes('id="grc-terms" hidden'));
    assert.equal((form.match(/data-condition="[^"]+"/g)||[]).length,4,lang + ' all selections explain payment or eligibility');
    assert.ok(contents.indexOf('?plan=single') < contents.indexOf('class="gr-setup"') &&
      contents.indexOf('class="gr-setup"') < contents.indexOf('?plan=keep') &&
      contents.indexOf('?plan=keep') < contents.indexOf('?plan=monthly'),lang + ' disclose setup before maintenance');
    assert.ok(form.includes('<select name="interest" disabled>'));
    for (const [code,price] of [['single',149],['keep',149],['monthly',295],['team',595]]) {
      assert.ok(contents.includes('<bdi>€'+price+'</bdi>'));
      assert.ok(hrefs(contents).includes(quote+'?plan='+code+'#request'));
      assert.ok(form.includes('value="GRC / '+code+' / EUR '+price+'"'));
    }
    const parent = await readFile(publicFile(routeFor(lang,'services','compliance-ai-governance')),'utf8');
    assert.ok(hrefs(main(parent)).includes(route));
    for (const alt of languages) assert.ok(hrefs(page).includes(routeFor(alt,'services','security-questionnaires')));
  }
});

test('shared motion is opt-in and the compact review keeps prices and links in HTML', async () => {
  const css = await readFile(publicFile('/assets/brand-home/motion.css'),'utf8');
  const js = await readFile(publicFile('/assets/brand-home/motion.js'),'utf8');
  for (const asset of [css,js]) assert.match(asset,/prefers-reduced-motion:\s*no-preference/);
  for (const lang of languages) {
    const service = routeFor(lang,'services','security-questionnaires');
    for (const route of [routeFor(lang),service,routeFor(lang,'governance-quote')]) {
      const links = hrefs(await readFile(publicFile(route),'utf8'));
      for (const suffix of ['css','js']) {
        assert.equal(links.filter(s=>s==='/assets/brand-home/motion.'+suffix).length,1,route);
      }
    }
    const html = main(await readFile(publicFile(service),'utf8'));
    const plans = [...html.matchAll(/<details data-plan="(\w+)"( open)?>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)];
    assert.deepEqual(plans.map(plan=>plan[1]), ['single','keep','monthly','team'],lang);
    assert.match(html, /class="gr-setup gr-corrections">[\s\S]+?30/,lang+' correction cover');
    for (const [,code,open,summary,content] of plans) {
      if (code==='keep' || code==='monthly') assert.ok(open,lang+' monthly comparison visible by default');
      if (code==='keep') assert.match(summary,/Keep Current[\s\S]+?5[\s\S]+?€149/,lang);
      if (code==='monthly') {
        assert.match(summary,/Buyer Ready[\s\S]+?50[\s\S]+?2[\s\S]+?€295/,lang);
        assert.match(content,/5[\s\S]+?30/,lang+' includes updates and a review');
      }
      if (code==='team') assert.match(summary,/100[\s\S]+?4[\s\S]+?€595/,lang);
      assert.match(summary,/class="gr-limit"/);
      assert.match(summary,/<bdi>€\d+<\/bdi>/);
      assert.equal(hrefs(content).filter(url=>url.includes('governance-quote/?plan=')).length,1);
    }
  }
});
