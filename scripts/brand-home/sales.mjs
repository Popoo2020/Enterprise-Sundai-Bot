import { renderHeader, renderFooter } from './frame.mjs';
import { callUrl } from './call.mjs';
import { trustPaths } from './framework-strip.mjs';
import en from './sales-en.mjs';
import he from './sales-he.mjs';
import da from './sales-da.mjs';
import sv from './sales-sv.mjs';
import { conversations } from './sales-chat.mjs';
import { renderArrivalDemo } from './arrival-demo.mjs';
import { renderFounderProof } from './founder-proof.mjs';
import { whatsappLink } from './sales-channels.mjs';

const copy = {en, he, da, sv};
const base = lang => lang === 'en' ? '/' : '/' + lang + '/';
const partners = Object.fromEntries(Object.keys(copy).map(key => [key,base(key)+'partners/']));
const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';
const download = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>';
const check = '<svg aria-hidden="true" viewBox="0 0 20 20"><path d="m3 10 5 5 9-10"/></svg>';
const primary = (url, name) => `<a class="sk-primary" href="${url}">${name}${arrow}</a>`;
const handout = (name, label) => `<a class="sk-file" download href="/downloads/SundAI_${name}_Brief.pdf">${download}${label}</a>`;
const contactLabels = {
  en: 'Message SundAI on WhatsApp',
  he: 'לשליחת הודעה ל־SundAI בוואטסאפ',
  sv: 'Skriv till SundAI på WhatsApp',
  da: 'Skriv til SundAI på WhatsApp'
};
const contact = (lang, partner = false) => `<a class="sk-contact" href="${whatsappLink(lang, partner)}" rel="noreferrer">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 15a9 9 0 1 1 4 5l-5 1 1-6Zm4-5h8m-8 4h5"/></svg>${contactLabels[lang]}</a>`;
// The travel card is an illustration, never a request sent by a visitor.
function ticket(t){
  return `<div class="sk-stage">
    <div class="sk-paper sk-ticket">
      <div class="sk-stub">
        <div><span>${t.arrival}</span><b dir="ltr">23:40</b></div>
        <svg viewBox="0 0 202 96" fill="none" aria-hidden="true">
          <circle cx="168" cy="33" r="28" fill="#ffffff1f"/>
          <path d="M8 80Q56 90 84 54T149 35" stroke="#fff" stroke-dasharray="3 5" stroke-width="2"/>
          <circle cx="8" cy="80" r="4" fill="currentColor"/>
          <path fill="currentColor" d="m148 11 7 1 11 13 12 3q7 2 6 5-1 2-7 2l-12-1-15 10-6-1 10-12-9-3-6 3-4-1 5-6-2-8 4 1 4 5 10 1Z"/>
        </svg>
      </div>
      <div class="sk-note" aria-live="polite">
        <div><small>${t.guest} · <bdi dir="ltr">WhatsApp</bdi></small><p>${t.cases[0][1]}</p></div>
        <div hidden id="draft"><small>${t.desk}</small><p>${t.cases[0][2]}</p></div>
      </div>
      <button class="sk-switch" data-ticket type="button" aria-controls="draft" aria-expanded="false" hidden><span>${t.show}</span><span hidden>${t.back}</span>${arrow}</button>
    </div><span class="sk-caption">${t.sample}</span></div>`;
}
const tierBands = ['1–3','4–9','10+'];
function receipt(t){
  return `<div class="sk-stage"><div class="sk-paper sk-receipt">
    <div class="sk-stub"><span>${t.illustration}</span><strong dir="ltr">SundAI</strong></div>
    <div class="sk-invoice" dir="ltr"><p><span>2 × Starter</span><strong>€1,990</strong></p><p><span>1 × Growth</span><strong>€2,190</strong></p></div>
    <div class="sk-total"><span>${t.paid} · <bdi dir="ltr">15%</bdi></span><bdi dir="ltr">€627</bdi></div>
    <div class="sk-other"><bdi dir="ltr">€1,045</bdi> ${t.atRate} <bdi dir="ltr">25%</bdi></div>
    </div><span class="sk-caption">${t.bundle}</span></div>`;
}
function scenarios(t){
  return `<section class="sk-section sk-wrap" id="examples" aria-labelledby="sk-ex-title">
    <h2 id="sk-ex-title">${t.examples}</h2><p class="sk-context">${t.tools}</p>
    <div class="sk-options" role="group" aria-label="${t.channel}" hidden>${t.cases.map(([name],i)=>`<button type="button" aria-pressed="${i===0}" aria-controls="sk-case-${i}">${name}</button>`).join('')}</div>
    <div aria-live="polite">${t.cases.map(([name,...lines],i)=>`<article class="sk-case" id="sk-case-${i}"><h3>${name}</h3>${lines.map((s,k)=>`<div><small><bdi dir="ltr">0${k+1}</bdi> ${[t.received,t.next,t.approval][k]}</small><p>${s}</p></div>`).join('')}</article>`).join('')}</div>
  </section>`;
}
function packages(t){
  const plans = [['Starter','€995','€195'],['Growth','€2,190','€345'],['Enterprise','€4,500','€650']];
  const from = t.from + (t.from.endsWith('־') ? '' : ' ');
  return `<section class="sk-section sk-wrap" id="plans" aria-labelledby="sk-pack"><h2 id="sk-pack">${t.plans}</h2>
    <div class="sk-plans">${plans.map(([name,price,care],i)=>{
      const prefix = i===2 ? from : '';
      return `<article><h3 lang="en">${name}</h3><p>${t.tier[i]}</p>
      <div class="sk-cost">${prefix}<bdi dir="ltr">${price}</bdi><small>${t.setup}</small></div>
      <p class="sk-month">${t.care} · ${prefix}<bdi dir="ltr">${care}</bdi>${i<2?' ('+t.optional+')':''}</p>
      <ul>${t.features[i].map(s=>`<li>${check}${s}</li>`).join('')}</ul></article>`;
    }).join('')}</div>
    <div class="sk-guarantee"><div><h3>${t.guarantee}</h3><p>${t.terms}</p></div><div><p>${t.bonus}</p>${handout('Client',t.pdf)}</div></div>
    <div class="sk-guarantee sk-aftercare" id="aftercare">
      <div><h3>${t.warranty}</h3><p>${t.cover}</p><p><strong>${t.allowance}</strong></p><p>${t.changes}</p></div>
      <div><h3>${t.care} · <span>${from}<bdi dir="ltr">${plans[0][2]}</bdi></span></h3>
        <ul>${t.careItems.map(item=>`<li>${check}${item}</li>`).join('')}</ul>
        <p>${t.response}</p>
      </div>
    </div>
  </section>`;
}
function calculator(t){
  return `<section class="sk-band" id="value" hidden><div class="sk-section sk-wrap sk-halves"><div><h2>${t.estimate}</h2>
    <p>${t.explain}</p>
    <div class="sk-fields">${[120,4,35,30].map((n,i)=>`<label>${t.inputs[i]}<input name="number-${i}" type="number" step="${i?'0.01':'1'}" min="0" max="${i===1?1440:1000000}" value="${n}" inputmode="${i?'decimal':'numeric'}"></label>`).join('')}</div>
    <label class="sk-toggle"><input type="checkbox">${t.inputs[4]}</label></div>
    <div class="sk-results"><div aria-live="polite">${t.result.map(s=>`<div><span>${s}</span><bdi dir="ltr">…</bdi></div>`).join('')}</div><p>${t.maths}</p></div>
  </div></section>`;
}
function chat(t,locale,url){
  const key = locale==='sv'?'en':locale;
  return `<section id="whatsapp" class="sk-band"><div class="sk-section sk-wrap sk-halves">
    <div><h2>${t.chat}</h2><p>${t.demoNote}</p>
     <div class="sk-languages" role="group" aria-label="WhatsApp" hidden>${Object.entries(conversations).map(([id,d])=>`<button type="button" lang="${id}" aria-pressed="${id===key}" aria-controls="demo-${id}">${d[0]}</button>`).join('')}</div>
     <div class="sk-chat-actions"><a class="sk-text" href="${url}&amp;demo=whatsapp">${t.demoRequest}${arrow}</a>
       ${contact(locale)}</div>
    </div>
    <div class="sk-messages"><div aria-live="polite" class="sk-transcript">${Object.entries(conversations).map(([id,d])=>`<ol lang="${id}" dir="${id==='he'?'rtl':'ltr'}" id="demo-${id}"${id===key?'':' hidden'}>${d.slice(2,8).map((msg,i)=>`<li><strong>${i%2?d[1]:'SundAI'}</strong>${msg}</li>`).join('')}</ol>`).join('')}</div>
    <button class="sk-switch" id="sk-more" type="button" hidden><span>${t.more}</span><span hidden>${t.reset}</span>${arrow}</button></div>
  </div></section>`;
}
function security(t,lang){
  return `<section class="sk-section sk-wrap" id="scope"><h2>${t.security}</h2><div class="sk-rules">${t.rules.map(([title,desc])=>`<div><h3>${title}</h3><p>${desc}</p></div>`).join('')}</div>
  <a class="sk-text" href="${trustPaths[lang]}">${t.trust}${arrow}</a></section>`;
}
function partnerSections(t,lang){
  return `<section class="sk-section sk-wrap" id="tracks"><h2>${t.tracks}</h2>
    <div class="sk-pair">${[t.referral,t.label].map(([label,title,detail])=>`<article><small>${label}</small><h3>${title}</h3><p>${detail}</p></article>`).join('')}</div>
    ${handout('Partner',t.pdf)}</section>
  <section class="sk-band" id="commission"><div class="sk-wrap sk-section">
    <h2>${t.rates}</h2><p class="sk-context">${t.rateText}</p>
    <table><thead><tr>${t.heads.map(s=>`<th scope="col">${s}</th>`).join('')}</tr></thead>
    <tbody>${tierBands.map((s,i)=>`<tr><th scope="row"><span aria-hidden="true">${t.heads[0]}</span><bdi dir="ltr">${s}</bdi></th>${[[15,0,'149.25','328.50'],[20,10,'199.00','438.00'],[25,15,'248.75','547.50']][i].map((n,k)=>`<td><span>${t.heads[k+1]}</span><bdi dir="ltr">${k<2?n+'%':'€'+n}</bdi></td>`).join('')}</tr>`).join('')}</tbody></table>
    <div class="sk-referral sk-halves" hidden><div><h3>${t.example}</h3><p>${t.exIntro}</p>
      <div class="sk-fields">${[tierBands,['Starter','Growth']].map((values,i)=>`<label>${t.choose[i]}<select>${values.map((name,k)=>`<option value="${k}">${name}</option>`).join('')}</select></label>`).join('')}</div>
    </div><div class="sk-results"><div aria-live="polite">${t.choose.slice(2).map(s=>`<div><span>${s}</span><bdi dir="ltr">…</bdi></div>`).join('')}</div></div></div>
  </div></section>
  <section class="sk-section sk-wrap sk-halves"><h2>${t.scene}</h2><div><p>${t.sceneBody}</p><a class="sk-text" href="${base(lang)}services/secure-ai-automation/">${t.clientLink}${arrow}</a></div></section>`;
}
export function renderSales(lang,partner=false){
  const t=copy[lang], name=partner?t.partner:t.automation, lead=partner?t.partnerLead:t.lead;
  const options={innerPage:true,service:partner?'partners':'secure-ai-automation',languagePaths:partner?partners:null,showClose:false};
  const url=callUrl(lang,partner?'partner-chat':'roi-check',partner?'partners':'service');
  const action=primary(url,partner?t.talk:t.roi);
  const title=partner?t.partnerHeadline:t.headline;
  const assets='/assets/brand-home/';
  const styles = ['shell','frame','services','sales','founder-proof'];
  if (!partner) styles.push('arrival-demo');
  return `<!doctype html><html lang="${lang}" dir="${lang==='he'?'rtl':'ltr'}"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="theme-color" content="#0a0b0d"><title>${name} | SundAI</title><meta name="description" content="${lead}">
  <link rel="icon" href="/assets/favicon.svg">${styles.map(n=>`<link rel="stylesheet" href="${assets}${n}.css">`).join('')}
  <script defer src="${assets}frame.js"></script><script defer src="${assets}sales.js"></script>
  ${partner ? '' : `<script defer src="${assets}arrival-demo.js"></script>`}</head>
  <body class="sk"><a class="fr-skip" href="#main">${t.skip}</a>${renderHeader(lang,options)}
  <main id="main"><section class="sk-hero"><div class="sk-wrap">
    <div class="sk-intro"><p class="sk-label">${name}</p><h1>${title[0]} <span>${title[1]}</span></h1>
    <p class="sk-lead">${lead}</p><p class="sk-start">${partner?t.partnersFor:t.start}</p>
    <div class="sk-actions">${action}<a class="sk-line" href="${partner?'#tracks':'#plans'}">${partner?t.compare:t.fees}</a>${partner?'':`<a class="sk-line" href="#aftercare">${t.warranty}</a>`}</div></div>
    ${partner?receipt(t):ticket(t)}</div></section>
    ${partner?partnerSections(t,lang):renderArrivalDemo(lang)+scenarios(t)+chat(t,lang,url)+packages(t)+calculator(t)+security(t,lang)}
    ${renderFounderProof(lang,partner)}
    <section class="sk-close"><div class="sk-wrap sk-section sk-halves"><div><h2>${partner?t.partnerClose:t.close}</h2>
    <p>${partner?t.partnerEnd:t.closeText}</p></div><div>${action}${contact(lang,partner)}${partner?'':`<a class="sk-line" href="${partners[lang]}">${t.resources[3]}</a>`}</div></div></section>
    ${partner?'':`<nav class="sk-links sk-wrap" aria-label="${t.resources[0]}"><a href="${base(lang)}read/ai-cost-per-approved-quote/">${t.resources[1]}</a><a href="${base(lang)}services/shopify-first-order/">${t.resources[2]}</a></nav>`}
  </main>${renderFooter(lang,options)}</body></html>`;
}

