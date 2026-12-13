import { callUrl } from './call.mjs';
import { trustPaths } from './framework-strip.mjs';
import { homeCopy } from './home-copy.mjs';
import { reviewCopy } from './review-copy.mjs';

const paths = {
  file: '<path d="M13 3H5v18h14V9zm0 0v6h6M8 13h7m-7 4h5"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  out: '<path d="m5 19 14-14M5 5h14v14"/>',
  check: '<path d="m4 12 5 5 11-11" stroke-width="2.4"/>',
  cost: '<path d="M19 6a8 8 0 1 0 0 12M3 10h12M3 14h11"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  shield: '<path d="M12 2 4 5v6c0 5 3 9 8 11 5-2 8-6 8-11V5z"/><path d="m8.5 11.5 2.5 2.6 4.5-5"/>',
  overview: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M11 10v10"/>',
  calculator: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 7h8M9 12h.5m5 0h.5M9 17h.5m5 0h.5"/>',
  contact: '<circle cx="12" cy="8" r="4"/><path d="M5 21v-2a7 5 0 0 1 14 0v2"/>',
  down: '<path d="M3 5.3 10 12.5 14.5 8l7 7.3M13 16h9V7" stroke-linejoin="round" stroke-width="2.15"/>',
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${paths[name]}</svg>`;
}

const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

function comparison(c) {
  const rows = [
    ['time', 'clock', ...c.time],
    ['cost', 'cost', ...c.amounts],
    ['access', 'lock', c.visible, c.blocked]
  ];
  const measure = value => `<bdi>${escape(value)}</bdi><span class="lab-bar" aria-hidden="true"><i></i></span>`;
  return `<table aria-label="${escape(c.navLabel)}">
      <thead><tr><td></td><th scope="col">${escape(c.before)}</th><th scope="col">${escape(c.after)}</th></tr></thead>
      <tbody>${rows.map(([key, glyph, before, after], i) => `
        <tr class="lab-${key}-row">
          <th scope="row"><span class="lab-rowtitle"><span class="lab-symbol">${icon(glyph)}</span>${escape(c.rows[i])}</span></th>
          <td>${key === 'access' ? escape(before) : measure(before)}</td>
          <td>${key === 'access' ? `<span class="lab-passed">${icon('check')}${escape(after)}</span>` : measure(after)}</td>
        </tr>`).join('')}
      </tbody>
    </table>
    <div class="lab-bottom">${icon('shield')}${escape(c.foot)}</div>`;
}

function calculator(c, locale) {
  const initial = new Intl.NumberFormat(locale === 'en' ? 'en-IE' : locale, {
    style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 0
  }).format(150);
  return `<div><h3>${escape(c.costTitle)}</h3><p class="lab-sub">${escape(c.costBasis)}</p></div>
    <div>
      <div class="lab-scale"><label for="sample-qty">${escape(c.volume)}</label><span id="sample-volume" aria-hidden="true">100</span></div>
      <input id="sample-qty" type="range" min="10" max="1000" value="100" step="10" aria-describedby="sample-note">
    </div>
    <div class="lab-saved"><label for="sample-delta">${escape(c.save)}</label>
      <output for="sample-qty" id="sample-delta" dir="auto">${initial}</output>
    </div>
    <p class="lab-note" id="sample-note">${escape(c.exclude)}</p>`;
}

function accessTest(c, trust) {
  return `<div><h3 id="sample-access-question">${escape(c.test)}</h3><p class="lab-sub">${escape(c.desc)}</p></div>
    <div class="lab-clients" role="group" aria-labelledby="sample-access-question">
      ${c.clients.map((client, i) => `<button type="button" aria-pressed="${i === 1}"
        data-result="${escape(c.state[i])}" data-reason="${escape(c.reply[i])}">${icon('contact')}${escape(client)}</button>`).join('')}
    </div>
    <div class="lab-outcome" role="status" aria-atomic="true">${icon('shield')}
      <p><strong id="sample-result">${escape(c.state[1])}</strong><span id="sample-why">${escape(c.reply[1])}</span></p>
    </div>
    <div class="lab-links"><span class="lab-note">${escape(c.simulation)}</span>${trust}</div>`;
}

export function sampleReport(locale) {
  const c = reviewCopy[locale];
  const trust = `<a class="lab-link" href="${trustPaths[locale]}#before-launch">${escape(homeCopy[locale].trust)}${icon('out')}</a>`;
  const panels = [
    ['summary','overview',comparison(c)],
    ['calc','calculator',calculator(c, locale)],
    ['access','shield',accessTest(c, trust)]
  ];
  const mark = '/brand/crew/v2/mark';
  const spacing = locale === 'sv' || locale === 'da' ? '&thinsp;' : '';
  return `<section class="demo-lab" id="sample-report" tabindex="-1" aria-labelledby="sample-label sample-title">
    <div class="lab-intro">
      <div class="lab-kicker" id="sample-label"><strong>${icon('file')}${escape(c.label)}</strong><i aria-hidden="true"></i>${escape(c.example)}</div>
      <h2 id="sample-title" class="lab-title"><span class="lab-num"><span>30<span class="pct">${spacing}%</span></span>${icon('down')}</span> <span class="lab-phrase">${escape(c.title)}</span></h2>
      <p class="lab-fine">${escape(c.fine)}</p>
    </div>
    <div class="lab-folder">
      <div class="lab-mark" aria-hidden="true">
        <img src="${mark}.webp" width="256" height="256" alt="" loading="lazy" decoding="async">
        <span class="gesture"></span>
      </div>
      <div class="lab-paper">
        <div role="tablist" class="lab-tabs" aria-label="${escape(c.navLabel)}">
          ${panels.map(([, glyph], i) => `<button type="button" role="tab" id="sample-sel${i}" aria-controls="sample-panel${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${icon(glyph)}${escape(c.tabs[i])}</button>`).join('')}
        </div>
        ${panels.map(([name, , body], i) => `<div role="tabpanel" id="sample-panel${i}" aria-labelledby="sample-sel${i}" class="lab-pane lab-${name}${i ? '' : ' active'}" tabindex="0"${i ? ' hidden' : ''}>${body}</div>`).join('')}
        <div class="lab-fallback"><p>${escape(c.costBasis)}</p>${trust}</div>
      </div>
    </div>
    <div class="lab-cta">
      <div class="lab-book">
        <a href="${callUrl(locale, 'organisations', 'service')}">${escape(c.book)}${icon('out')}</a>
        <span>${escape(c.free)}</span>
      </div>
      <a class="lab-workflow" href="#example-enquiries">${escape(c.workflow)}${icon('arrow')}</a>
    </div>
  </section>`;
}
