import { htmlEscape as esc } from '../seo-render.mjs';
import { callUrl } from './call.mjs';
import { profileCopy, projectUrls } from './eric-profile-copy.mjs';
import { moreProfileProjects, profileCredentials } from './eric-profile-evidence.mjs';
import { renderFooter, renderHeader } from './frame.mjs';
import { guideIndex } from './knowledge-data.mjs';

export const ericProfilePaths = {
  en: '/about-eric/',
  he: '/he/about-eric/',
  sv: '/sv/om-eric/',
  da: '/da/om-eric/'
};

export function renderEricProfile(lang) {
  const copy = profileCopy[lang];
  const options = {innerPage: true, languagePaths: ericProfilePaths, showClose: false};
  const home = lang === 'en' ? '/' : '/' + lang + '/';
  const styles = ['shell', 'frame', 'eric-profile'].map(name =>
    `<link rel="stylesheet" href="/assets/brand-home/${name}.css">`).join('\n');
  const background = copy.background.items.map(item =>
    `<div><h3${item.id ? ` id="${esc(item.id)}"` : ''}>${esc(item.title)}</h3><p>${esc(item.body)}</p></div>`).join('\n');
  const projects = copy.projects.items.map(item => `
    <article class="eric-project">
      <h3>${esc(item.title)}</h3>
      <p>${esc(item.body)}</p>
      <a class="eric-evidence" href="${esc(projectUrls[item.key])}">${esc(item.linkLabel)}</a>
    </article>`).join('');

  return `<!doctype html>
<html lang="${lang}" dir="${lang === 'he' ? 'rtl' : 'ltr'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#050607"><title>${esc(copy.title)}</title>
<meta name="description" content="${esc(copy.description)}">
<link rel="icon" href="/assets/sundai-brand-avatar.svg">
${styles}<script defer src="/assets/brand-home/frame.js"></script></head>
<body data-page-kind="eric-profile">
<a class="fr-skip" href="#main">${esc(guideIndex[lang].skip)}</a>${renderHeader(lang, options)}
<main class="eric-profile" id="main"><div class="eric-wrap">
  <p class="eric-crumb"><a href="${home}">${esc(copy.homeLabel)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(copy.aboutLabel)}</span></p>
  <header class="eric-intro">
    <div class="eric-identity"><p class="eric-role">${esc(copy.role)}</p><h1>${esc(copy.name)}</h1></div>
    <img class="eric-photo" src="/assets/brand-home/eric-ariel-rimon-300.webp" srcset="/assets/brand-home/eric-ariel-rimon-300.webp 300w, /assets/brand-home/eric-ariel-rimon-540.webp 540w" sizes="(max-width: 640px) 24vw, (max-width: 980px) 28vw, 300px" width="300" height="375" fetchpriority="high" alt="${esc(copy.portraitAlt)}">
    <div class="eric-pitch"><p>${esc(copy.intro)}</p><a class="fr-action" href="${callUrl(lang, 'general', 'profile')}">${esc(copy.callLabel)}</a></div>
  </header>
  <section class="eric-band" aria-labelledby="why-sundai">
    <h2 id="why-sundai">${esc(copy.why.heading)}</h2>
    <div class="eric-prose">${copy.why.paragraphs.map(text => `<p>${esc(text)}</p>`).join('')}</div>
  </section>
  <section class="eric-band" aria-labelledby="background">
    <h2 id="background">${esc(copy.background.heading)}</h2>
    <div class="eric-background">${background}
      ${profileCredentials(lang, copy.background.linkLabel)}
    </div>
  </section>
  <section class="eric-work" aria-labelledby="projects">
    <h2 id="projects">${esc(copy.projects.heading)}</h2>
    <div class="eric-projects">${projects}</div>
    ${moreProfileProjects(lang)}
  </section>
</div></main>${renderFooter(lang, options)}</body></html>`;
}
