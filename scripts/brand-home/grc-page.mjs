import { renderHeader, renderFooter } from './frame.mjs';
import { grcCopy, grcPlans, grcSlug } from './grc-copy.mjs';

const paths = Object.fromEntries(Object.keys(grcCopy).map(l => [l, (l === 'en' ? '/' : '/'+l+'/') + 'services/'+grcSlug+'/']));
const arrow = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
const tick = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M4 12l5 5L20 6"/></svg>';
const badge = `<svg class="gr-seal" width="85" height="85" viewBox="0 0 96 96" fill="none" aria-hidden="true">
<circle cx="48" cy="48" r="47" fill="#2563ec"/><circle cx="48" cy="48" r="40" stroke="#fff" stroke-dasharray="1 4" stroke-width="3"/>
<path d="M48 22q13 8 21 9v14q0 18-21 29-21-11-21-29V31q8-1 21-9Z" stroke="#fff" stroke-width="3"/>
<path d="m37 46 8 8 15-17" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export function renderGrc(lang) {
  const c = grcCopy[lang];
  const frame = {innerPage:true,languagePaths:paths};
  const base = lang==='en'?'/':'/'+lang+'/';
  const labels = Object.fromEntries(['states','explain','draft','refs','approve','undo','until','saved','print','source','reviewed','asof'].map(k=>[k,c[k]]));
  const attr = JSON.stringify(labels).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
  return `<!doctype html><html lang="${lang}" dir="${lang==='he'?'rtl':'ltr'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#090a0c"><link rel="icon" href="/assets/favicon.svg">
<title>${c.title} | SundAI</title><meta name="description" content="${c.description}">
${['shell','frame','grc'].map(k=>'<link rel="stylesheet" href="/assets/brand-home/'+k+'.css">').join('')}
${['frame','grc-engine','grc-review'].map(k=>'<script defer src="/assets/brand-home/'+k+'.js"></script>').join('')}
</head><body><a class="fr-skip" href="#questionnaire">${c.skip}</a>${renderHeader(lang,frame)}
<main class="gr" id="main">
<section class="gr-hero"><div class="gr-wrap gr-split"><div>
<a class="gr-tag" href="${base}services/compliance-ai-governance/">${c.tag}</a>
<h1>${c.headline}</h1><p>${c.intro}</p>
<div class="gr-actions"><a class="gr-button" href="#questionnaire">${c.primary} ${arrow}</a><a class="gr-link" href="#plans">${c.secondary}</a></div>
</div>
<div class="gr-illustration">
<div class="gr-paper"><div class="gr-caption"><bdi>01 / 04</bdi><span>${c.paper}</span></div>
<div class="gr-source">${tick} ${c.note}</div>
<blockquote><mark>${c.quote}</mark></blockquote>
<small>${c.policy}</small>
<div class="gr-needed"><b>${c.need}</b><span>${c.proof}</span></div>
${badge}</div></div></div></section>
<section class="gr-wrap gr-pad" id="questionnaire" aria-labelledby="gr-demo">
<div class="gr-heading"><div><span class="gr-eyebrow">${c.example}</span><h2 id="gr-demo">${c.demo}</h2></div><p>${c.demoLead}</p></div>
<div class="gr-desk" data-words="${attr}" hidden>
<div class="gr-index">${c.labels.map((label,i)=>`<button type="button" class="gr-case" aria-controls="gr-detail" data-i="${i}"><span>0${i+1}</span><b>${label}</b><small></small></button>`).join('')}</div>
<div id="gr-detail" aria-live="polite" aria-atomic="true"></div>
<div class="gr-tools"><span id="gr-total" role="status"></span><button type="button" class="gr-reset">${c.reset}</button><button type="button" class="gr-button gr-export" disabled>${c.download}</button></div>
<details class="gr-try"><summary>${c.edit}</summary>
<form autocomplete="off"><label>${c.question}<textarea name="question" maxlength="400" lang="en" dir="ltr" rows="2" required></textarea></label>
<label>${c.record}<textarea name="record" maxlength="800" lang="en" dir="ltr" rows="3" required></textarea></label>
<label>${c.until}<input type="date" name="expiry" required></label>
<button class="gr-button" type="submit">${c.run}</button>
<div id="gr-custom" aria-live="polite"></div></form></details>
</div><noscript><p>${c.cross} ${c.explain.conflict}</p></noscript>
<p class="gr-privacy">${c.privacy}</p></section>
<section class="gr-scope"><div class="gr-wrap gr-split gr-pad">
<div><span class="gr-eyebrow">SundAI / GRC</span><h2>${c.services}</h2><p>${c.lead}</p></div>
<ol>${c.items.map(([t,d],i)=>`<li><span>0${i+1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol>
</div></section>
<section class="gr-wrap gr-pad" id="plans" aria-labelledby="gr-pricing">
<div class="gr-heading"><h2 id="gr-pricing">${c.plans}</h2><p>${c.plansLead}</p></div>
<div class="gr-plans">${grPlansHtml(c,base)}</div><p class="gr-privacy">${c.terms}</p></section>
<section class="gr-wrap gr-pad gr-faq"><h2>${c.faq}</h2><div>
${c.qa.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
</main>${renderFooter(lang,frame)}</body></html>`;
}
function grPlansHtml(c,base) {
  return grcPlans.map(([code,price],i)=>`<article>
  <h3>${c.names[i]}</h3><div class="gr-price"><bdi>€${price}</bdi> ${i?c.month:c.once}</div>
  <strong>${c.limits[i]}</strong><ul>${c.features[i].map(f=>`<li>${tick}<span>${f}</span></li>`).join('')}</ul>
  <a class="gr-button" aria-label="${c.cta} · ${c.names[i]}" href="${base}governance-quote/?plan=${code}#request">${c.cta} ${arrow}</a>
  </article>`).join('');
}
