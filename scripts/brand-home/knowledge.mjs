import { workflowGuides } from './workflow-guides.mjs';
import { subsidyGuide } from './subsidy-guide.mjs';
import { contractGuide, renderContractCheck } from './contract-guide.mjs';
import { approvalSlug as handoffGuide, renderDecisionAid } from './decision-aids.mjs';
import { reviewCopy } from './review-copy.mjs';
import { trustPaths } from './framework-strip.mjs';
import { searchCopy } from './search-copy.mjs';
import { callUrl } from './call.mjs';
import { secureLlmGuide } from './secure-llm-guide.mjs';
import { renderEditorialTool } from './editorial-tools.mjs';
import { renderFeaturedWorkGuides } from './featured-work-guide.mjs';
import { signupEvidenceGuide } from './signup-evidence-guide.mjs';
import { marketEvidenceGuide } from './market-evidence-guide.mjs';
import { renderHeader, renderFooter } from './frame.mjs';
import { guides, reviewGuides, guideIndex, legacyArticleSlugs, knowledge } from './knowledge-data.mjs';

const base = lang => lang === 'en' ? '/' : '/' + lang + '/';
const hubUrl = lang => base(lang) + 'read/';
const articleUrl = (lang, slug) => hubUrl(lang) + slug + '/';
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const collectionCopy = {
  en: {checklists:'Downloadable checklists', tools:'Governance tools and templates', archive:'Articles from the SundAI archive', allTools:'Browse the resource library', allArticles:'Browse the article archive', call:'Discuss your AI decision in a free 20-minute call'},
  he: {checklists:'מדריכי עבודה ורשימות בדיקה', tools:'כלים ותבניות לממשל AI (באנגלית)', archive:'מאמרים מארכיון SundAI (באנגלית)', allTools:'לכל הכלים והתבניות באנגלית', allArticles:'לארכיון המאמרים באנגלית', call:'שיחת היכרות ללא עלות על החלטת ה־AI שלכם · 20 דקות'},
  sv: {checklists:'Checklistor att ladda ner', tools:'Verktyg och mallar för AI-styrning', archive:'Artiklar ur SundAI:s arkiv', allTools:'Alla verktyg och mallar', allArticles:'Till artikelarkivet', call:'Diskutera ert AI-beslut i ett kostnadsfritt samtal på 20 minuter'},
  da: {checklists:'Tjeklister til download', tools:'Værktøjer og skabeloner til AI-governance', archive:'Artikler fra SundAIs arkiv', allTools:'Se alle værktøjer og skabeloner', allArticles:'Gå til artikelarkivet', call:'Drøft jeres AI-beslutning på et gratis møde på 20 minutter'}
};
const further = [
 ['NIST · AI Risk Management Framework','https://www.nist.gov/itl/ai-risk-management-framework','services/secure-ai-automation/'],
 ['UNESCO · AI Competency Framework for Students','https://www.unesco.org/en/articles/ai-competency-framework-students','courses/youth/'],
 ['NIST · AI Risk Management Framework','https://www.nist.gov/itl/ai-risk-management-framework','services/private-ai-agents-rag/']
];

const starting = {
 he: ['כמה מהר אפשר להתחיל?', 'כבר בשיחת ההיכרות של 20 דקות בוחרים פנייה, תהליך או צורך הדרכתי ומבררים מה נחוץ כדי להתחיל. אם יש מועד פנוי וההיקף מוסכם, אפשר לקיים פגישת מיפוי כבר ביום העבודה הבא. לפיילוט שמתחבר למערכות שלכם נקבע מועד הטמעה אחרי בדיקת הרשאות ובדיקות עם הצוות.'],
 en: ['How soon can we start?', 'In the free 20-minute call we pick one decision, workflow or training need and check what it takes to get started. If a slot is available and the scope is agreed, a scoping session can take place as early as the next business day. For a connected pilot, we set a rollout date after access checks and testing with your team.'],
 sv: ['Hur snabbt kan vi komma igång?', 'I det kostnadsfria samtalet på 20 minuter väljer vi ett beslut, ett arbetsflöde eller ett utbildningsbehov. Om det finns en ledig tid och vi är överens om omfattningen kan ett första arbetsmöte hållas redan nästa arbetsdag. För en pilot som kopplas till era system sätter vi datum för införandet efter behörighetskontroll och test med teamet.'],
 da: ['Hvor hurtigt kan vi komme i gang?', 'På den gratis samtale på 20 minutter vælger vi en beslutning, en arbejdsgang eller et undervisningsbehov. Er der en ledig tid, og er vi enige om omfanget, kan det første arbejdsmøde finde sted allerede næste arbejdsdag. For en pilot med adgang til jeres systemer aftaler vi datoen for idriftsættelse efter adgangstjek og test med teamet.']
};
const literacy = {
 he: ['האם צוות שעובד עם AI צריך תעודה לפי סעיף 4?', 'סעיף 4 לחוק ה־AI האירופי דורש מספקי מערכות AI ומארגונים שמשתמשים בהן לנקוט צעדים לתמיכה בפיתוח אוריינות AI של מי שמפעילים את המערכות מטעמם. בסדנה מתרגלים לפי התפקיד מה מותר להזין, איך בודקים תשובה ומתי פונים לאדם מוסמך. אפשר לתעד את התרגול. הסעיף אינו דורש תעודה מסוימת, והשתתפות בסדנה אינה אישור לעמידה בחוק.', 'סעיף 4', 'שאלות ותשובות של הנציבות האירופית'],
 en: ['Does our team need an AI literacy certificate under Article 4?', 'Article 4 of the EU AI Act requires AI providers and deployers to take steps to support AI literacy among people operating or using AI on their behalf. In a workshop, staff practise what data they may enter, how to check an answer and when to involve a colleague. Teams can document that practice. Article 4 requires no specific certificate, and attendance does not establish compliance.', 'Article 4', 'European Commission FAQ'],
 sv: ['Behöver teamet ett intyg om AI-kunnighet enligt artikel 4?', 'Enligt artikel 4 i EU:s AI-förordning ska leverantörer och tillhandahållare vidta åtgärder för att stödja AI-kunnigheten hos dem som hanterar eller använder systemen för deras räkning. På kursen övar deltagarna på vilka uppgifter de får mata in, hur de granskar svar och när de behöver ta hjälp. Övningarna kan dokumenteras. Artikeln kräver inget särskilt intyg och deltagande i sig styrker inte regelefterlevnad.', 'Artikel 4', 'EU-kommissionens frågor och svar'],
 da: ['Kræver artikel 4, at vores team har et kursusbevis?', 'Artikel 4 i EU’s AI-forordning kræver, at udbydere og idriftsættere træffer foranstaltninger, der understøtter AI-færdigheder hos dem, der betjener eller bruger systemerne på deres vegne. På kurset øver deltagerne sig i at vælge, hvilke data de må indtaste, kontrollere svar og vurdere, hvornår en kollega skal inddrages. Øvelserne kan dokumenteres. Artiklen kræver intet bestemt bevis, og deltagelse dokumenterer ikke i sig selv overholdelse af loven.', 'Artikel 4', 'EU-Kommissionens spørgsmål og svar']
};
function literacyQuestion(lang) {
 const [question, answer, actLabel, faqLabel] = literacy[lang];
 return [question, answer + ' <a href="https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4">' + actLabel + '</a> · <a href="https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers">' + faqLabel + '</a>'];
}

const releaseGuide = 'secure-ai-adoption-release-gates';
const editorialCopy = {
  en: {
    feature: 'Who can stop an AI-generated quote?',
    intro: 'A price list has expired. Follow one quote from draft to approval and see what a buyer can check before connecting an inbox.',
    link: 'Read the release guide', updated: 'Updated', trust: 'What SundAI checks before launch',
    classroom: 'Try a source-checking exercise in the classroom'
  },
  he: {
    feature: 'מי יכול לעצור הצעת מחיר שניסח AI?',
    intro: 'תוקף המחירון פג. עקבו אחר הצעת מחיר מהטיוטה ועד האישור, וראו מה אפשר לבדוק עוד לפני שמחברים את תיבת הדואר.',
    link: 'למדריך הבדיקה לפני העלייה לאוויר', updated: 'עודכן', trust: 'מה בודקים ב־SundAI לפני העלייה לאוויר',
    classroom: 'תרגיל מקביל לכיתה בבדיקת מקורות'
  },
  sv: {
    feature: 'Vem kan stoppa en AI-genererad offert?',
    intro: 'Prislistan har gått ut. Följ en offert från utkast till godkännande och se vad ni kan kontrollera innan ni kopplar in inkorgen.',
    link: 'Läs guiden inför driftstart', updated: 'Uppdaterad', trust: 'Det här kontrollerar SundAI inför driftstart',
    classroom: 'Prova en övning i källkritik i klassrummet'
  },
  da: {
    feature: 'Hvem kan standse et AI-genereret tilbud?',
    intro: 'Prislisten er udløbet. Følg et tilbud fra kladde til godkendelse, og se, hvad I kan kontrollere, før I tilslutter indbakken.',
    link: 'Læs guiden til idriftsættelse', updated: 'Opdateret', trust: 'Det tjekker SundAI før idriftsættelse',
    classroom: 'Prøv en øvelse i kildekritik i klassen'
  }
};

const categories = ['work', 'school', 'governance'];

const shopifyServiceLabel = {
  en: 'Plan your Shopify store through its first order with Ariel',
  he: 'ליווי אישי עם אריק בהקמת חנות Shopify עד להזמנה הראשונה',
  sv: 'Planera er Shopify-butik fram till den första ordern med Ariel',
  da: 'Planlæg jeres Shopify-butik frem til den første ordre sammen med Ariel'
};

const editorialActions = {
  en: {
    market: ['Open the evidence worksheet', 'Discuss one market claim with Ariel · 20 minutes, free'],
    signup: ['Open the signup calculator', 'Review one signup step with Ariel · 20 minutes, free']
  },
  he: {
    market: ['לגיליון בדיקת המקורות', 'לשיחה עם אריק על שאלת שוק אחת · 20 דקות ללא עלות'],
    signup: ['למחשבון ההרשמה', 'לבדיקת שלב אחד בהרשמה עם אריק · 20 דקות ללא עלות']
  },
  sv: {
    market: ['Öppna arbetsbladet för källgranskning', 'Gå igenom en marknadsfråga med Ariel · 20 minuter utan kostnad'],
    signup: ['Öppna kalkylatorn för registreringar', 'Gå igenom ett registreringssteg med Ariel · 20 minuter utan kostnad']
  },
  da: {
    market: ['Åbn arbejdsarket til kildekontrol', 'Gennemgå ét markedsspørgsmål med Ariel · 20 minutter uden betaling'],
    signup: ['Åbn beregneren for tilmeldinger', 'Gennemgå ét trin i tilmeldingen med Ariel · 20 minutter uden betaling']
  }
};

// The older articles keep their URLs and copy. Present both collections in the same reading layout.
export function articlesFor(lang) {
  const existing = knowledge[lang].a.map((a, i) => {
    const [name, url, related] = further[i];
    return {
      slug: legacyArticleSlugs[i], category: categories[i], related, sources: [{name, url}],
      title: a[0], summary: a[1], sections: [[a[2], a[3]], [a[4], a[5]], [a[6], a[7]]], exercise: a[8]
    };
  });
  const added = guides.map(({slug, category, related, sources, sectionSources, text, modified, published = '2026-11-19'}) => ({
    slug, category, related, sources, sectionSources, published, modified, ...text[lang]
  }));
  if (lang === 'en') added.push(subsidyGuide, ...workflowGuides);
  return [...added.sort((a,b) => b.published.localeCompare(a.published)), ...existing];
}

export function relatedGuide(lang, route) {
  const guide = guides.find(item => item.related === route);
  return guide ? {url: articleUrl(lang, guide.slug), title: guide.text[lang].title} : null;
}

function articleCard(lang, slug, title, summary) {
  const description = summary ? `<p>${escape(summary)}</p>` : '';
  return `<article><h3><a href="${articleUrl(lang, slug)}">${escape(title)}</a></h3>${description}</article>`;
}

export function homeFaqs(lang) {
  const market = searchCopy[lang];
  return [...reviewCopy[lang].faq, ...knowledge[lang].q, starting[lang], literacyQuestion(lang), [market.marketQ, market.marketA]];
}

export function resourcesSection(lang) {
  const c = knowledge[lang];
  const articles = reviewGuides.map(guide => articleCard(lang, guide.slug, guide.text[lang].title)).join('');
  const faqs = homeFaqs(lang)
    .map(([question, answer]) => `<details name="homepage-faq"><summary>${question}</summary><p>${answer}</p></details>`).join('');
  return `<div class="kn-home"><section id="articles" class="kn-section"><header><h2>${c.articles}</h2></header><div class="kn-articles">${articles}</div><a class="kn-archive" href="${hubUrl(lang)}">${guideIndex[lang].browse}</a></section><section id="faq" class="kn-section kn-faq"><header><h2>${c.faq}</h2><p>${c.faqIntro}</p></header><div>${faqs}</div></section></div>`;
}

function readingPage(lang, title, description, options, main, toolAssets = false, blogShell = false) {
  const css = ['shell','frame','knowledge'].map(file => `<link rel="stylesheet" href="/assets/brand-home/${file}.css">`).join('');
  const toolFiles = toolAssets ? '<link rel="stylesheet" href="/assets/brand-home/editorial-tools.css"><script defer src="/assets/brand-home/editorial-tools.js"></script>' : '';
  const head = blogShell
    ? '<link rel="stylesheet" href="/assets/brand-home/blog.css"><!--blog:head--><title>SundAI Blog</title><!--blog:end-->'
    : `<meta name="robots" content="noindex,nofollow"><title>${escape(title)} | SundAI</title><meta name="description" content="${escape(description)}">`;
  return `<!doctype html><html lang="${lang}" dir="${lang === 'he' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${head}<link rel="icon" href="/assets/favicon.svg">${css}${toolFiles}${options.aidAssets ?? ''}<script defer src="/assets/brand-home/frame.js"></script></head><body><a class="fr-skip" href="#main">${guideIndex[lang].skip}</a>${renderHeader(lang,options)}${main}${renderFooter(lang,options)}</body></html>`;
}

export function renderBlogShell() {
  const main = '<!--blog:main--><main id="main" class="kn-home kn-hub"><div class="kn-section"><h1>Blog</h1><p>No articles yet.</p></div></main><!--blog:end-->';
  return readingPage('en', 'Blog', '', {innerPage:true}, main, false, true);
}

function collectionSection(id, heading, items, index, label, contentLang) {
  const list = items.map(({url,title}) => `<li><a href="${escape(url)}" lang="${contentLang}" dir="auto">${escape(title)}</a></li>`).join('');
  return `<section class="kn-hub-group kn-collection" id="${id}"><h2>${escape(heading)}</h2><ul>${list}</ul><a class="kn-archive" href="${escape(index)}">${escape(label)}</a></section>`;
}

export function renderHub(lang, {freeGuides, archive, resources}) {
  const c = guideIndex[lang];
  const articles = articlesFor(lang);
  const t = collectionCopy[lang];
  const collections = [...categories.map(key => [key, c[key]]), ['checklists', t.checklists], ['tools', t.tools], ['archive', t.archive]];
  const links = collections.map(([id, label]) => `<a href="#${id}">${escape(label)}</a>`).join('');
  const groups = categories.map(key => {
    const cards = articles.filter(item => item.category === key)
      .map(item => articleCard(lang, item.slug, item.title, item.summary)).join('');
    return `<section class="kn-hub-group" id="${key}"><h2>${c[key]}</h2><div class="kn-articles">${cards}</div></section>`;
  }).join('');
  const archiveLang = lang === 'he' ? 'en' : lang;
  const more = collectionSection('checklists', t.checklists, freeGuides.items, freeGuides.index, freeGuides.label, lang)
    + collectionSection('tools', t.tools, resources.items, resources.index, t.allTools, archiveLang)
    + collectionSection('archive', t.archive, archive.articles, archive.index, t.allArticles, archiveLang);
  const feature = editorialCopy[lang];
  const spotlight = `<section class="kn-spotlight" aria-labelledby="kn-spotlight-title">
    <img src="/assets/brand-home/compliance-first.jpg" alt="Compliance first. AI second." lang="en" dir="ltr" width="1200" height="630">
    <div><h2 id="kn-spotlight-title">${escape(feature.feature)}</h2><p>${escape(feature.intro)}</p><a href="${articleUrl(lang, releaseGuide)}">${escape(feature.link)}</a></div>
  </section>`;
  const main = `<main class="kn-home kn-hub" id="main"><div class="kn-section"><a class="kn-back" href="${base(lang)}">${c.home}</a><header><h1>${c.title}</h1><p>${c.summary}</p></header>${spotlight}${renderFeaturedWorkGuides(lang, articles)}<nav class="kn-topics" aria-label="${c.topics}">${links}</nav>${groups}${more}</div></main>`;
  return readingPage(lang, c.title, c.summary, {innerPage:true, hub:true}, main);
}

export function renderArticle(lang, slug) {
  const articles = articlesFor(lang);
  const a = articles.find(item => item.slug === slug);
  if (!a) throw new Error('Unknown article: ' + slug);
  const c = guideIndex[lang];
  const relatedGuides = articles.filter(item => item.category === a.category);
  const isContract = slug === contractGuide.slug;
  const isIllustratedGuide = slug === subsidyGuide.slug || workflowGuides.some(guide => guide.slug === slug);
  const illustration = isIllustratedGuide
    ? `<figure class="subsidy-cover"><img src="${a.image}" alt="${escape(a.alt)}" width="1200" height="675" fetchpriority="high"><figcaption>${escape(a.caption)}</figcaption></figure><p>${escape(a.opening)}</p>`
    : isContract ? `<figure class="contract-cover"><img src="/assets/brand-home/client-contract.jpg" alt="${escape(a.alt)}" width="1200" height="630" fetchpriority="high"><figcaption>${escape(a.caption)}</figcaption></figure>` : '';
  const checkAssets = '<link rel="stylesheet" href="/assets/brand-home/contract-check.css"><script defer src="/assets/brand-home/contract-check.js"></script>';
  const tool = renderEditorialTool(lang, slug);
  const aid = renderDecisionAid(lang, slug);
  const companion = slug === marketEvidenceGuide.slug ? signupEvidenceGuide : marketEvidenceGuide;
  const next = tool ? articles.find(item => item.slug === companion.slug) : relatedGuides[(relatedGuides.indexOf(a) + 1) % relatedGuides.length];
  const actions = slug === marketEvidenceGuide.slug ? editorialActions[lang].market : editorialActions[lang].signup;
  const body = a.sections.map(([heading, paragraph, bullets], sectionIndex) => {
    const list = bullets ? '<ul class="kn-checks">' + bullets.map(item => '<li>' + escape(item) + '</li>').join('') + '</ul>' : '';
    const refs = (a.sectionSources?.[sectionIndex] ?? []).map(i =>
      `<a href="#reference-${i+1}" aria-label="${escape(c.sources+' · '+a.sources[i].name)}">[${i+1}]</a>`
    ).join(' ');
    const paragraphs = Array.isArray(paragraph) ? paragraph : [paragraph];
    const referenceLinks = refs ? ' <small class="kn-refs" dir="ltr">'+refs+'</small>' : '';
    const prose = paragraphs.map((part, i) =>
      '<p>'+escape(part)+(i === paragraphs.length - 1 ? referenceLinks : '')+'</p>'
    ).join('');
    return `<section><h2>${escape(heading)}</h2>${prose}${list}${isContract && sectionIndex === 1 ? renderContractCheck(a, escape) : ''}</section>`;
  }).join('');
  const adoptionTopic = ({
    [subsidyGuide.slug]: 'secure-ai-automation',
    'ai-client-access-review': 'cloud-security',
    'ai-cost-per-approved-quote': 'secure-ai-automation',
    'iso-27001-42001-ai-evidence': 'readiness-review',
    'monthly-ai-review': 'compliance-ai-governance',
    'ai-token-waste-architecture-audit': 'secure-ai-automation',
    'ai-headcount-savings-realised-value': 'secure-ai-automation',
    'secure-ai-adoption-release-gates': 'decision-review',
    'secure-ai-adoption-team-handoffs': 'secure-ai-automation'
  })[slug];
  const adoptionCallLabel = {en:'Discuss your AI project in a free 20-minute call',he:'לשיחת היכרות ללא עלות · 20 דקות',sv:'Diskutera ert AI-projekt i ett kostnadsfritt samtal på 20 minuter',da:'Tal om jeres AI-projekt i en gratis samtale på 20 minutter'};
  const consultation = adoptionTopic
    ? `<p class="kn-article-call"><a href="${callUrl(lang, adoptionTopic, reviewGuides.some(guide => guide.slug === slug) ? 'article' : slug)}">${escape(adoptionCallLabel[lang])}</a></p>`
    : slug === secureLlmGuide.slug
      ? `<p class="kn-article-call"><a href="${callUrl(lang, 'decision-review', 'article')}">${collectionCopy[lang].call}</a></p>` : '';
  const formatDate = date => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, {dateStyle:'long', timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'));
  const updated = a.modified ? `<span>${editorialCopy[lang].updated} <time itemprop="dateModified" datetime="${a.modified}">${formatDate(a.modified)}</time></span>` : '';
  const byline = a.published ? `<p class="kn-byline"><span>${c.byline}</span> <time datetime="${a.published}">${formatDate(a.published)}</time>${updated}</p>` : '';
  const sources = a.sources.map(({name, url}, i) =>
    `<li id="reference-${i+1}"><a href="${escape(url)}" dir="auto">${escape(name)}</a></li>`).join('');
  const sourceList = a.sectionSources ? 'ol' : 'ul';
  let evidenceLink = '';
  if (slug === releaseGuide) evidenceLink = `<a href="${trustPaths[lang]}#before-launch">${editorialCopy[lang].trust}</a>`;
  if (slug === handoffGuide) evidenceLink = `<a href="${articleUrl(lang,'verify-deepfake-video-in-class')}">${editorialCopy[lang].classroom}</a>`;
  const paired = aid && articles.find(item => item.slug === aid.companion);
  const pairedLink = paired && paired !== next
    ? `<a href="${articleUrl(lang, paired.slug)}">${escape(paired.title)}</a>` : '';
  const shopifyLink = slug === marketEvidenceGuide.slug
    ? `<a href="${base(lang)}services/shopify-first-order/">${shopifyServiceLabel[lang]}</a>` : '';
  const workLinks = (a.more ?? []).filter(([, href]) => href !== articleUrl(lang, next.slug))
    .map(([label, href]) => `<a href="${escape(href)}">${escape(label)}</a>`).join('');
  const action = a.cta
    ? `<p class="kn-article-call"><a class="kn-work-call" href="${a.actionPath ? escape(a.actionPath) : callUrl(lang, a.topic, 'article')}">${escape(a.cta)}</a></p>`
    : isContract ? `<p class="kn-article-call"><a class="kn-work-call" href="${callUrl(lang,'organisations','article')}">${escape(a.call)}</a></p>` : tool ? `<p class="kn-article-call"><a class="kn-work-call" href="${callUrl(lang,'secure-ai-automation',slug)}">${escape(actions[1])}</a></p>` : '';
  const main = `<main id="main" class="kn-reading"><article${isIllustratedGuide ? ' class="subsidy-guide"' : ''}>
    <a class="kn-back" href="${hubUrl(lang)}">${c.browse}</a>
    <header><h1>${escape(a.title)}</h1>${byline}<p class="kn-lead">${escape(a.intro ?? a.summary)}</p>${aid?.jump ?? ''}${tool ? '<a class="kn-work-jump" href="#work-tool">'+escape(actions[0])+'</a>' : ''}</header>
    ${illustration}${body}${aid?.content ?? ''}${consultation}${tool}<aside><h2>${knowledge[lang].apply}</h2><p>${escape(a.exercise)}</p>${action}</aside>
    <section class="kn-sources"><h2>${c.sources}</h2><${sourceList}>${sources}</${sourceList}></section>
    <nav aria-label="${knowledge[lang].further}"><h2>${knowledge[lang].further}</h2><a href="${base(lang) + a.related}${slug === 'monthly-ai-review' ? '#monthly-review' : ''}">${c.services[a.related]}</a>${workLinks}${shopifyLink}${pairedLink}${evidenceLink}<a href="${articleUrl(lang, next.slug)}">${escape(next.title)}</a></nav>
  </article></main>`;
  return readingPage(lang, a.title, a.summary, {innerPage:true, article:slug, hub:isIllustratedGuide, aidAssets:isContract ? checkAssets : aid?.assets}, main, Boolean(tool));
}
