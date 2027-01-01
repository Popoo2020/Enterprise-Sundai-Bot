import { renderHeader, renderFooter } from './frame.mjs';
import { grcCopy, grcPlans, grcSlug } from './grc-copy.mjs';

const paths = Object.fromEntries(Object.keys(grcCopy).map(l => [l, (l === 'en' ? '/' : '/'+l+'/') + 'services/'+grcSlug+'/']));
const arrow = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
const tick = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M4 12l5 5L20 6"/></svg>';
// A sheet from the questionnaire, marked up by the same reviewer as in the homepage crew.
const artwork = `<div class="gr-art" aria-hidden="true">
<svg viewBox="0 0 520 400" fill="none">
  <path fill="#2563ec" d="M75 310A204 204 0 1 1 472 310Z"/>
  <g stroke="#fff" stroke-width="4" stroke-linecap="round">
    <path d="M473 105l27-23m-17 42 23-5M196 64l-16-26m-3 44-27-12"/>
  </g>
  <g class="gr-sheet" transform="rotate(-9 160 245)">
    <path d="M44 121h213v259H44z" fill="#b9ccff" stroke="#0a0b0d" stroke-width="4"/>
    <path d="M54 110h171l43 42v216H54z" fill="white" stroke="#0a0b0d" stroke-width="4" stroke-linejoin="round"/>
    <path d="M225 110v42h43" fill="#c6d6ff" stroke="#0a0b0d" stroke-width="4" stroke-linejoin="round"/>
    <path stroke="#14181d" stroke-width="11" d="M78 147h112"/>
    <path stroke="#b6bfce" stroke-width="6" d="M78 170h85m-85 30h164M78 214h124M78 296h164M78 310h148M78 324h118"/>
    <path class="gr-swipe" stroke="#76e7bc" stroke-width="26" pathLength="1" d="M75 254l155-3"/>
    <path stroke="#101822" stroke-width="6" d="M81 253h132"/>
  </g>
</svg>
<img src="/brand/crew/v2/mark.webp" width="256" height="256" alt="" fetchpriority="high">
<svg viewBox="0 0 520 400" fill="none" stroke-linejoin="round" stroke-linecap="round">
  <path class="gr-ring" pathLength="1" stroke="#2158da" stroke-width="5" d="M202 220C135 215 27 255 66 279c30 17 158-15 162-39 4-22-68-14-110 0"/>
  <path class="gr-stroke" pathLength="1" stroke="#68eaca" stroke-width="4" d="M440 327c-46 53-101 54-142-7m1 28-4-35 33 12"/>
</svg></div>`;
const plus = '<i aria-hidden="true" class="gr-plus"></i>';
export function renderGrc(lang) {
  const c = grcCopy[lang];
  const frame = {innerPage:true,languagePaths:paths};
  const base = lang==='en'?'/':'/'+lang+'/';
  const labels = Object.fromEntries(['states','explain','draft','refs','approve','undo','until','saved','print','source','reviewed','asof','need','proof','inspect'].map(k=>[k,c[k]]));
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
<a class="gr-tag" href="${base}services/compliance-ai-governance/">${c.nav}</a>
<h1>${c.headline}</h1><p>${c.intro}</p>
<div class="gr-actions"><a class="gr-button" href="${base}governance-quote/?plan=single#request">${c.cta} ${arrow}</a><a class="gr-link" href="#questionnaire">${c.primary}</a><a class="gr-link" href="#plans">${c.secondary}${lang==='he'?'':' '}<bdi>€${grcPlans[0][1]}</bdi></a></div>
</div>
${artwork}</div></section>
<section class="gr-wrap gr-pad" id="questionnaire" aria-labelledby="gr-demo">
<div class="gr-heading"><div><span class="gr-eyebrow">${c.example}</span><h2 id="gr-demo">${c.demo}</h2></div><p>${c.demoLead}</p></div>
<div class="gr-desk" data-words="${attr}" hidden>
<div class="gr-index" role="group" aria-labelledby="gr-demo">${c.labels.map((label,i)=>`<button type="button" class="gr-case" aria-controls="gr-detail" data-i="${i}"><span>0${i+1}</span><b>${label}</b><small></small></button>`).join('')}</div>
<div id="gr-detail" aria-live="polite" aria-atomic="true"></div>
<div class="gr-tools"><span id="gr-total" role="status"></span><button type="button" class="gr-reset">${c.reset}</button><button type="button" class="gr-button gr-export" disabled>${c.download}</button></div>
<details class="gr-try"><summary>${c.edit}${plus}</summary>
<p class="gr-privacy">${c.privacy}</p>
<form autocomplete="off"><label>${c.question}<textarea name="question" maxlength="400" lang="en" dir="ltr" rows="2" required></textarea></label>
<label>${c.record}<textarea name="record" maxlength="800" lang="en" dir="ltr" rows="3" required></textarea></label>
<label>${c.until}<input type="date" name="expiry" required></label>
<button class="gr-button" type="submit">${c.run}</button>
<div id="gr-custom" aria-live="polite"></div></form></details>
</div><noscript><blockquote lang="en" dir="ltr">${c.quote}</blockquote><p>${c.policy} · ${c.note}</p><p>${c.need} · ${c.proof}</p></noscript>
</section>
<section class="gr-plans-band" id="plans" aria-labelledby="gr-pricing">
<div class="gr-wrap gr-pad">
<div class="gr-heading"><h2 id="gr-pricing">${c.plans}</h2><p>${c.plansLead}</p></div>
<div class="gr-plans">${grPlansHtml(c,base)}</div>
<div class="gr-setup gr-corrections"><h3>${c.coverTitle}</h3><div><p>${c.cover}</p><p>${c.extra}</p><p class="gr-privacy">${c.terms}</p></div></div>
</div></section>
<div class="gr-wrap gr-more gr-pad">
<section class="gr-scope">
<h2>${c.services}</h2>
${c.items.map(([t,d],i)=>`<details name="gr-scope"><summary><span>0${i+1}</span>${t}${plus}</summary><p>${d}</p></details>`).join('')}
</section>
<section class="gr-faq"><h2>${c.faq}</h2>
${c.qa.map(([q,a])=>`<details name="gr-answers"><summary>${q}${plus}</summary><p>${a}</p></details>`).join('')}
</section></div>
</main>${renderFooter(lang,frame)}</body></html>`;
}
function grPlansHtml(c,base) {
  return grcPlans.map(([code,price],i)=>`<article>
  <details data-plan="${code}"${code==='keep'||code==='monthly'?' open':''}>
    <summary><span class="gr-name">${c.names[i]}</span><span class="gr-limit">${c.limits[i]}</span>
      <span class="gr-price"><bdi>€${price}</bdi> <span>${i?c.month:c.once}</span></span>${plus}
    </summary>
    <div class="gr-includes">
      <ul>${c.features[i].map(f=>`<li>${tick}<span>${f}</span></li>`).join('')}</ul>
      <a class="gr-button" aria-label="${c.cta} · ${c.names[i]}" href="${base}governance-quote/?plan=${code}#request">${c.cta} ${arrow}</a>
    </div>
  </details></article>
  ${i===0 ? `<article class="gr-setup">
    <h3>${c.setupTitle}</h3>
    <div><p>${c.setup}</p><a class="gr-link" href="${base}evidence-sprint/#pricing">${c.setupLink}</a></div>
  </article>
  <div class="gr-setup gr-follow"><h3>${c.followTitle}</h3><p>${c.follow}</p></div>` : ''}`).join('');
}
