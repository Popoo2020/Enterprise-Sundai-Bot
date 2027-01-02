import {htmlEscape as esc} from '../seo-render.mjs';
import {grcCopy, grcPlans} from './grc-copy.mjs';
import {comparisonCopy} from './evidence-sprint-comparison-copy.mjs';

const icon = (path, size=20, weight=1.8) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${path}"/></svg>`;
const check = icon('m5.2 12.4 4.5 4.5 9.3-10',19,2.8);
const dash = icon('M6 12H18');
const list = icon('M3 6l1.4 1.5L7 4M3 13l1.4 1.5L7 11M3 20l1.4 1.5L7 18M11 6h10M11 13h10M11 20h10',23);
const calendar = icon('M6 5H4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H6M7 3v4m10-4v4M3 10h18m-13 5 2.5 2.5 4.5-4.5',19);
const arrow = icon('M3 12h18m-7-7 7 7-7 7',22);

function comparison(c, columns, monthly=false) {
  const cell = value => {
    if (typeof value !== 'boolean') return '<td>' + esc(value) + '</td>';
    const key = value ? 'yes' : 'no';
    return `<td><span class="${key}">${value ? check : dash}<span class="sr">${esc(c[key])}</span></span></td>`;
  };
  const headers = columns.map(([name, fee, detail]) =>
    `<th scope="col"><span class="name">${monthly ? '<bdi lang="en" dir="ltr">'+esc(name)+'</bdi>' : esc(name)}</span><strong>${fee}</strong><small>${esc(detail)}</small></th>`).join('');
  const rows = (monthly ? c.subrows : c.rows).map(([label, a, b]) =>
    `<tr><th scope="row">${esc(label)}</th>${cell(a)}${cell(b)}</tr>`).join('\n');
  return `<div class="sprint-matrix"><table aria-label="${esc(monthly ? c.t2 : c.access)}">
<colgroup><col class="features"><col><col></colgroup>
<thead><tr><th scope="col">${list}<span>${esc(c.label)}</span></th>${headers}</tr></thead>
<tbody>${rows}</tbody></table></div>`;
}

export function renderPricing(lang, price, reviewPrice, cta, base, fold) {
  const c = comparisonCopy[lang];
  const support = grcCopy[lang];
  const pilot = 2450;
  const fees = {review:price(reviewPrice), pilot:price(pilot), deposit:price(pilot / 2)};
  const insertFees = text => esc(text).replace(/\{(review|pilot|deposit)\}/g, (_, key) => fees[key]);
  const setup = [[c.first,fees.review,c.pre],[c.full,price(3900),c.days]];
  const plans = grcPlans.flatMap(([code,fee],i) =>
    code === 'keep' || code === 'monthly' ? [{code, name:support.names[i], fee:price(fee)}] : []);
  const quote = ({code,name}) => `<a data-plan="${code}" href="${base}governance-quote/?plan=${code}#request" aria-label="${esc(support.cta)} · ${esc(name)}">${esc(support.cta)}</a>`;
  const notes = plans.map(plan =>
    `<p><bdi lang="en" dir="ltr">${esc(plan.name)}</bdi> · ${esc(c[plan.code==='keep'?'keep':'buyer'])} ${quote(plan)}</p>`).join('\n');
  return `<section class="pricing" id="pricing" aria-labelledby="pricing-title">
<div class="price-grid">
<div class="price-heading"><div class="price-kicker"><bdi dir="ltr" lang="en">Evidence Sprint</bdi></div><h2 id="pricing-title">${esc(c.title)}</h2></div>
<div class="prices">${comparison(c,setup)}</div>
<div class="payment">
<p class="credit">${insertFees(c.credit)}</p>
<div class="sprint-pilot"><div class="pilot-date">${calendar}${esc(c.pilot)}</div>
<h3>${insertFees(c.offer)}</h3><p>${insertFees(c.terms)}</p></div>
<a class="fr-action" href="#call" data-call="pricing">${esc(cta)}${arrow}</a>
</div></div></section>
<section class="after-setup" id="after-setup" aria-labelledby="monthly-title">
<div class="price-grid">
<div class="price-heading"><h2 id="monthly-title">${esc(c.also)}</h2><p>${esc(c.own)}</p></div>
<div class="price-options">
<details class="support"><summary><span>${esc(c.opt)}</span></summary>
<div class="support-plans"><p>${esc(c.subtext)}</p>
${comparison(c,plans.map(p=>[p.name,p.fee,c.month]),true)}
${notes}</div></details>
<div class="phone timeline">${fold(c.plan,'.plan')}</div>
<details class="corrections"><summary><span>${esc(support.coverTitle)}</span></summary><div><p>${esc(support.cover)}</p><p>${esc(support.extra)}</p></div></details>
<details class="separate-review"><summary><span>${esc(c.extra)} · ${price(1950)}</span></summary>
<div><p><bdi dir="ltr" lang="en">Readiness Review</bdi> · ${esc(c.separate)}</p></div></details>
</div></div></section>`;
}
