import {renderFrameworkStrip} from './framework-strip.mjs';
import {htmlEscape as esc} from '../seo-render.mjs';
import {testimonials} from '../testimonials.mjs';
import {reportUrl} from './access-report.mjs';
import {contactEmail} from './call.mjs';
import {sprintCopy} from './evidence-sprint-copy.mjs';
import {grcCopy, grcPlans} from './grc-copy.mjs';

import {mobileCopy} from './evidence-sprint-mobile.mjs';
import {filmCopy} from './sprint-film.mjs';

const languageNames = {en:'English', sv:'Svenska', da:'Dansk', he:'עברית'};
const privacy = {en:'/privacy.html', sv:'/sv/integritet.html', da:'/da/privatliv.html', he:'/privacy.html'};
const base = lang => lang === 'en' ? '/' : '/' + lang + '/';
const prices = [grcPlans[0][1],2450,3900];
const ranges = ['1–2','3–7','8–11','12–14'];
const crew = ['bot','mark','dan','sunny'];
const icons = [
  'M6 3h12v18H6z M9 8h6M9 12h6M9 16h3',
  'M6 6h12v12H6z M10 10h4v4h-4z M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3',
  'M4 6l1.5 1.5L8 4m3 2h9M4 12l1.5 1.5L8 10m3 2h9M4 18l1.5 1.5L8 16m3 2h9',
  'M10 2h4m-2 0v3m6 2 2-2M12 9v4l3 2M20 13a8 8 0 1 1-16 0 8 8 0 1 1 16 0'
];
function troll(name, lazy=false) {
  const src = '/brand/crew/v2/' + name;
  return `<img class="guide" alt=""${lazy ? ' loading="lazy"' : ''} width="160" height="160" src="${src}.webp" data-motion="${src}-motion.webp" decoding="async">`;
}
const standards = value => esc(value).replace(/ISO\/IEC (27001|42001)/g, '<bdi dir="ltr">ISO/IEC $1</bdi>');
const item = ([key, text]) => `<div><dt>${esc(key)}</dt><dd>${esc(text)}</dd></div>`;
const switches = (id, label, entries) => `<div class="selector" data-selector hidden role="group" aria-label="${esc(label)}">${
  entries.map((entry, i) => `<button type="button" aria-controls="${id}-${i}">${entry}</button>`).join('')
}</div>`;

export function renderSprint(lang='en') {
  const c = sprintCopy[lang];
  const mobile = mobileCopy[lang];
  const pair = ([a, b]) => esc(a) + ' <span>' + esc(b) + '</span>';
  // Preserve a single heading, including the original wording on large screens.
  let title = pair(c.headline);
  if (lang === 'en') title = title.replace(/(customer |next )/g, '<span class="wide">$1</span>');
  if (mobile.heading) title = '<span class="wide">' + title + '</span><span class="phone">' + pair(mobile.heading) + '</span>';
  const fold = (label, contents) => `<details data-collect="${contents}" hidden><summary><span>${esc(label)}</span></summary></details>`;
  const credentials = standards(c.credentials)
    .replace(/(?:ו־)?Lead (?:Auditor|Implementer)/g, '<bdi>$&</bdi>')
    .replace(/(ול־|ל־)(<bdi dir="ltr">ISO\/IEC \d+<\/bdi>)/g, '<bdi dir="rtl">$1$2</bdi>');
  const support = grcCopy[lang];
  const film = filmCopy[lang];
  const movie = '/assets/sprint-video/evidence-' + lang;
  const client = testimonials.find(item => item.id === 'easq');
  const excerpt = client.quote.split('. ')[1] + '.';
  if (!client.quote.includes(excerpt)) throw new Error('Review the approved testimonial excerpt');
  const cta = position => `<a class="fr-action" href="#call" data-call="${position}">${esc(c.cta)}</a>`;
  const price = n => {
    const value = n.toLocaleString({sv:'sv-SE',da:'da-DK'}[lang] || 'en-GB');
    return `<bdi dir="ltr">${['sv','da'].includes(lang) ? value + '&nbsp;€' : '€' + value}</bdi>`;
  };
  const days = i => `${c.days} <bdi dir="ltr">${ranges[i]}</bdi>`;
  return `<!doctype html>
<html lang="${lang}" dir="${lang==='he'?'rtl':'ltr'}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.desc)}">
<link rel="preload" href="/assets/brand-home/outfit-latin.woff2" as="font" type="font/woff2" crossorigin>
${lang === 'he' ? '<link rel="preload" href="/assets/brand-home/rubik-hebrew.woff2" as="font" type="font/woff2" crossorigin>' : ''}
<link rel="stylesheet" href="/assets/brand-home/shell.css">
<link rel="stylesheet" href="/assets/brand-home/frame.css">
<link rel="stylesheet" href="/assets/brand-home/evidence-sprint.css" media="not all and (max-width: 760px)">
<link rel="stylesheet" href="/assets/brand-home/evidence-sprint-mobile.css" media="(max-width: 760px)">
<script defer src="/assets/brand-home/evidence-sprint.js"></script>
<script defer src="/assets/upgrade-forms.js"></script>
</head><body class="sprint">
<a class="fr-skip" href="#main">${c.skip}</a>
<header class="fr-header"><div class="wrap">
<a class="fr-brand" href="${base(lang)}" aria-label="${esc(c.home)}"><img src="/assets/sundai-wordmark-dark.svg" width="500" height="117" alt="SundAI"></a>
<nav class="sprint-lang" aria-label="${c.language}">
<div id="sprint-locales" dir="ltr">${Object.entries(languageNames).map(([l,name])=>
  `<a href="${base(l)}evidence-sprint/" lang="${l}" hreflang="${l}" aria-label="${name}" title="${name}"${l===lang?' aria-current="page"':''}><span class="language-code">${l==='he'?'עברית':l.toUpperCase()}</span><span class="language-name">${name}</span></a>`).join('')}</div></nav>
</div></header>
<main id="main">
<section class="fr-landing wrap">
<div class="pitch">
<p class="fr-principle">${esc(c.who)}</p>
<h1 class="fr-title">${title}</h1>
<p class="lead"><span class="wide">${esc(c.lead)}</span><span class="phone">${esc(mobile.intro)}</span></p>
<p class="founder-proof"><strong>${esc(c.founder)}</strong> ${credentials}</p>
<div class="offer"><div><strong>${price(prices[0])}</strong> <span class="wide">${esc(c.each)}</span><span class="pilot wide">${esc(c.pilot)}</span><span class="phone">${esc(mobile.review)}</span></div>
<div class="phone scope">${esc(mobile.scope)}<br>${esc(mobile.separate)}</div>${troll('bot')}</div>
${cta('hero')}
<div class="phone sub">${esc(mobile.bring)}</div>
</div>
<aside>
${troll('sunny')}
<p class="source"><span>${esc(c.simulation)}</span> <a href="${reportUrl}" hreflang="en">${esc(c.pdf)}</a></p>
<div class="numbers"><div><strong>7</strong>${esc(c.tests)}</div><div><strong>${c.ratio}</strong>${esc(c.blocked)}</div></div>
<figure><blockquote lang="en" dir="ltr">“${esc(excerpt)}”</blockquote>
<figcaption><bdi lang="en" dir="ltr">${esc(client.name)}, ${esc(client.role)}, EASQ</bdi><br>${esc(c.attribution)}</figcaption></figure>
</aside></section>
<div class="wrap">
<section class="split film" id="video" aria-labelledby="film-title">
<details class="screening" hidden>
<summary><i aria-hidden="true">▶</i><span><small>${esc(film.label)} · <bdi dir="ltr">0:51</bdi></small>${esc(film.title)}</span></summary>
</details>
<div class="film-head"><p class="fr-principle">${esc(film.label)} · <bdi dir="ltr">0:51</bdi></p>
<h2 id="film-title">${esc(film.title)}</h2></div>
<div class="film-player">
<div class="film-screen">
<video width="1080" height="1350" dir="ltr" aria-labelledby="film-title" aria-describedby="film-language" controls playsinline preload="none" poster="${movie}.webp" src="${movie}.mp4"></video>
<button type="button" aria-label="${esc(film.play)}" hidden><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M25 18 47 32 25 46Z" fill="currentColor"/></svg></button>
</div>
<small id="film-language">${esc(film.audio)}</small>
<a href="${movie}.mp4" hidden>${esc(film.file)}</a>
</div>
<div class="film-body"><p>${esc(film.description)}</p>
${cta('video')}
<details><summary>${esc(film.read)}</summary>${film.transcript.map(paragraph => '<p>' + esc(paragraph) + '</p>').join('')}</details></div>
</section>
<section class="split demo">
<div class="phone illustration"><div><div class="eyebrow">${esc(mobile.example)}</div><h2>${esc(mobile.draft)}</h2></div>
<img src="/brand/crew/v2/bot.webp" width="76" height="76" alt=""></div>
<div class="demo-intro"><p class="fr-principle">${esc(c.exampleTag)}</p><h2>${esc(c.exampleTitle)}</h2>
<p>${esc(c.exampleIntro).replace('20–200','<bdi dir="ltr">20–200</bdi>')}</p>${troll('mark', true)}</div>
<div class="sample" data-switch="1"><h3>${esc(c.sampleTitle)}</h3><dl>${item(c.sample[0])}</dl>
${switches('answer',c.sampleTitle,[esc(c.before),esc(c.after)])}
<div aria-live="polite" class="switch-body">
<div id="answer-0"><h4>${esc(c.before)}</h4><dl>${item(c.sample[1])}<div><dt>${esc(c.sample[2][0])}</dt><dd><s>${esc(c.risky)}</s></dd></div></dl><p><strong>${esc(c.warning)}</strong></p>
${fold(mobile.source, '#answer-0 dl>div:first-child')}</div>
<div id="answer-1"><h4>${esc(c.after)}</h4><dl>${c.sample.slice(1).map(item).join('')}</dl>
${fold(mobile.evidence, '#answer-1 dl>div:first-child, #answer-1 dl>div:last-child')}</div></div></div></section>
<section class="split deliver">
<div class="phone overview"><h2>${esc(mobile.deliver)}</h2></div><div class="wide"><p class="fr-principle">${esc(c.deliverTag)}</p><h2>${esc(c.deliverTitle)}</h2></div>
<div>${c.deliver.map(([name,text],i)=>`<details${i===0?' open':''}><summary><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"><path d="${icons[i]}"/></svg>${esc(name)}</summary><p>${esc(text)}</p></details>`).join('')}</div></section>
<div class="phone timeline">${fold(c.planTag,'.plan')}</div>
<section class="plan" data-switch="0">
<div class="plan-head"><div><p class="fr-principle">${esc(c.planTag)}</p><h2>${esc(c.planTitle)}</h2></div>
<p>${esc(c.planIntro)}</p></div>
${switches('step', c.planTag, c.plan.map((_,i)=>days(i)))}
<div aria-live="polite" class="switch-body">${c.plan.map(([name,text],i)=>`<div id="step-${i}" class="phase"><div><h4>${days(i)}</h4><h3>${esc(name)}</h3><p>${esc(text)}</p></div>${troll(crew[i], true)}</div>`).join('')}</div>
</section>
<section class="split pricing" id="pricing"><div><p class="fr-principle" lang="en" dir="ltr">${esc(c.pricingTag)}</p><h2>${esc(c.pricingTitle)}</h2>
<p>${esc(c.pricingIntro)}</p>
<p class="separate-review"><strong>${esc(c.separate)} · ${price(1950)}</strong> ${esc(c.other)}</p></div>
<div class="prices">${c.prices.map(([name,text],i)=>`<details${i===1?' open':''}><summary><span>${esc(name)}</span><b>${price(prices[i])}</b></summary><p>${esc(text)}</p></details>`).join('')}</div>
${cta('pricing')}<p class="phone once">${esc(mobile.included)}</p></section>
<section class="split after-setup" id="after-setup" aria-labelledby="after-title">
<div><h2 id="after-title">${esc(support.followTitle)}</h2><p>${esc(support.follow)}</p></div>
<div class="support-plans">${grcPlans.map(([code,fee],i) => {
  if (code !== 'keep' && code !== 'monthly') return '';
  return `<article data-plan="${code}">
    <h3><bdi lang="en">${esc(support.names[i])}</bdi><span>${price(fee)} <small>${esc(support.month)}</small></span></h3>
    <p>${esc(support.limits[i])}</p>
    <ul>${support.features[i].map(text=>`<li>${esc(text)}</li>`).join('')}</ul>
    <a href="${base(lang)}governance-quote/?plan=${code}#request" aria-label="${esc(support.cta)} · ${esc(support.names[i])}">${esc(support.cta)}</a>
  </article>`;
}).join('')}</div>
<div class="corrections"><h3>${esc(support.coverTitle)}</h3><p>${esc(support.cover)}</p><p>${esc(support.extra)}</p></div>
</section>
<section class="split faq" id="faq"><h2>${esc(c.faqTitle)}</h2>
<div class="faq-list">${c.faq.map(([q,a],i)=>`<details${i===0?' open':''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
<div class="faq-services"><p>${esc(c.more)}</p>
<div class="courses"><h3>${esc(c.courseTitle)}</h3>
<ul lang="en" dir="ltr">
<li>ISO/IEC 27001:2022 Lead Implementer</li>
<li><a href="https://coursera.org/verify/EJRZ6JYOOE6U" hreflang="en">AI System Impact Assessment Guidance</a></li>
</ul><small>${standards(c.coverage)}</small>${troll('bot', true)}</div></div></section>
<section class="phone extras" hidden><h2>${esc(mobile.extras)}</h2>
${fold(support.coverTitle,'.corrections')}
${fold(mobile.monthly,'.after-setup>div:first-child, .support-plans')}
${fold(mobile.assessment,'.separate-review')}
</section>
<section class="phone further" hidden><h2>${esc(mobile.further)}</h2>
${fold(mobile.simulation,'aside .source, aside .numbers')}
${fold(mobile.feedback+' Decision Review','aside figure')}
${fold(c.courseTitle,'.faq-services')}
${fold(c.pricingTag,'.fr-frameworks')}
</section>
<section class="split" id="call" tabindex="-1"><div>
<img class="phone" src="/brand/crew/v2/sunny.webp" loading="lazy" width="68" height="68" alt=""><p class="fr-principle">${esc(c.callTag)}</p><h2 id="sprint-call-title">${esc(c.callTitle)}</h2><p id="sprint-call-note">${esc(c.callIntro)}</p></div>
<form aria-labelledby="sprint-call-title" aria-describedby="sprint-call-note" data-upgrade-form data-kind="booking" data-booking-minutes="10" data-lang="${lang}" action="/api/contact" method="post" data-accepted-copy="${esc(c.accepted)}" data-invalid-copy="${esc(c.invalid)}">
<label>${c.name}<input required name="name" pattern=".*\\S.*" minlength="2" maxlength="100" autocomplete="name" dir="auto"></label>
<label>${c.company}<input required name="organisation" pattern=".*\\S.*" maxlength="150" autocomplete="organization" dir="auto"></label>
<label>${c.email}<input required type="email" name="email" maxlength="200" autocomplete="email" dir="ltr"></label>
<input type="hidden" name="message" value="${esc(c.message)}">
<div data-turnstile></div><button type="submit" class="fr-action" data-call="form">${esc(c.cta)}</button>
<p role="status" aria-live="polite" data-form-status></p>
<a class="fallback" dir="ltr" href="mailto:${contactEmail}?subject=NIS2%20Supplier%20Evidence%20Sprint">${contactEmail}</a>
<small>${esc(c.privacy)} <a href="${privacy[lang]}"${lang==='he'?' hreflang="en"':''}>${esc(c.notice)}</a></small></form></section>
</div></main><footer class="fr-footer"><div class="wrap">${renderFrameworkStrip(lang)}
<small class="completed"><strong>${esc(c.additional)}</strong>
<bdi lang="en" dir="ltr"><abbr title="Certified Threat Intelligence Analyst (CTIA)">CTIA</abbr>, <abbr title="EC-Council Certified DevSecOps Engineer (E|CDE) v2">E|CDE</abbr> (DevSecOps), <abbr title="Certified Ethical Hacker (CEH) v13 AI">CEH AI v13</abbr>.</bdi>
</small>
<bdi dir="ltr">SundAI · RIIMON HOLDINGS LTD</bdi></div></footer></body></html>`;
}
