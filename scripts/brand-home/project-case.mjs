import { projectPage, projectPaths, storyCopy } from '../home-story.mjs';
import { htmlEscape as esc } from '../seo-render.mjs';
import { guideIndex } from './knowledge-data.mjs';
import { callUrl } from './call.mjs';
import { renderHeader, renderFooter } from './frame.mjs';

const origin = 'https://sundaibot.com';
const homeLabels = {en: 'Home', da: 'Forside', sv: 'Hem', he: 'דף הבית'};
const services = {en: '/services/', da: '/da/ydelser/', sv: '/sv/tjanster/'};

export function renderProjectCase(lang) {
  const c = storyCopy[lang];
  const base = lang === 'en' ? '/' : '/' + lang + '/';
  const routes = lang === 'he'
    ? {bookingUrl: callUrl(lang, 'secure-ai-automation', 'case-study'), assistantUrl: base + 'services/private-ai-agents-rag/'}
    : {book: base + 'book/', services: services[lang]};
  const options = {innerPage: true, languagePaths: projectPaths};
  const breadcrumb = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    {'@type': 'ListItem', position: 1, name: homeLabels[lang], item: origin + base},
    {'@type': 'ListItem', position: 2, name: c.projectTitle, item: origin + projectPaths[lang]}
  ]};
  const css = ['shell', 'frame', 'knowledge', 'legacy-pages'].map(name =>
    `<link rel="stylesheet" href="/assets/brand-home/${name}.css">`).join('');
  return `<!doctype html><html lang="${lang}" dir="${lang === 'he' ? 'rtl' : 'ltr'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#050607"><title>${esc(c.projectTitle)} | SundAI</title><meta name="description" content="${esc(c.projectIntro)}">
<link rel="icon" href="/assets/sundai-brand-avatar.svg"><link rel="alternate" type="application/json" href="/discovery.json">
<script type="application/ld+json">${JSON.stringify(breadcrumb).replaceAll('<', '\\u003c')}</script>${css}<script defer src="/assets/brand-home/frame.js"></script></head>
<body data-page-kind="project-story"><a class="fr-skip" href="#main">${esc(guideIndex[lang].skip)}</a>${renderHeader(lang, options)}
<main id="main" class="lp-page">${projectPage(lang, routes)}</main>${renderFooter(lang, options)}</body></html>`;
}
