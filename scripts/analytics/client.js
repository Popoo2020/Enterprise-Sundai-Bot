import { analytics } from '@heycatch/sdk';

const preferenceKey = 'sundai.analytics.v1';
function readPreference() {
  try { return localStorage.getItem(preferenceKey); } catch { return null; }
}
let preference = readPreference();
analytics.init({
  projectKey: 'hck_pk_vqDItBwbiS1TKbblKAFLFZUaU0v11F-j',
  install: { framework: 'web', agent: 'codex' },
  requestBatching: false,
  optOutCapturingByDefault: preference !== 'allow',
  maskAllText: true,
  maskAllElementAttributes: true,
});

const copy = {
  en: ['Analytics preferences', 'May SundAI use HeyCatch to measure visits, clicks and traffic sources? It uses browser identifiers and IP-based location.', 'Allow analytics', 'Decline analytics', 'Privacy notice', '/privacy.html', 'Current choice: allowed', 'Current choice: declined'],
  he: ['העדפות מדידה', 'האם לאפשר ל־SundAI להשתמש ב־HeyCatch למדידת ביקורים, לחיצות ומקורות תנועה? המדידה משתמשת במזהי דפדפן ובמיקום משוער לפי כתובת IP.', 'לאפשר מדידה', 'לדחות מדידה', 'מדיניות הפרטיות (באנגלית)', '/privacy.html', 'הבחירה הנוכחית: המדידה מותרת', 'הבחירה הנוכחית: המדידה נדחתה'],
  sv: ['Statistikinställningar', 'Får SundAI använda HeyCatch för att mäta besök, klick och trafikkällor? Tjänsten använder webbläsaridentifierare och ungefärlig plats baserad på IP-adressen.', 'Tillåt statistik', 'Avböj statistik', 'Integritetspolicy', '/sv/integritet.html', 'Nuvarande val: tillåtet', 'Nuvarande val: avböjt'],
  da: ['Statistikindstillinger', 'Må SundAI bruge HeyCatch til at måle besøg, klik og trafikkilder? Tjenesten bruger browseridentifikatorer og omtrentlig placering ud fra IP-adressen.', 'Tillad statistik', 'Afvis statistik', 'Privatlivspolitik', '/da/privatliv.html', 'Nuværende valg: tilladt', 'Nuværende valg: afvist'],
};
const compactCopy = {
  en: ['Optional site analytics', 'How it works'],
  he: ['מדידה לבחירתכם', 'איך המדידה עובדת'],
  sv: ['Frivillig besöksstatistik', 'Så fungerar det'],
  da: ['Valgfri besøgsstatistik', 'Sådan virker det'],
};
const lang = document.documentElement.lang.split('-')[0];
const labels = copy[lang] || copy.en;
const [compactTitle, detailsLabel] = compactCopy[lang] || compactCopy.en;
const mobile = window.matchMedia('(max-width: 760px), (max-width: 1050px) and (pointer: coarse)');
const hero = document.querySelector('main > .fr-landing, main > .sk-hero, main.fc-main > .fc-columns');
const inlineChoice = () => mobile.matches || Boolean(hero);
let openedFromFooter = false;
const create = (tag, text) => Object.assign(document.createElement(tag), {textContent:text});
const open = create('button', labels[0]);
open.type = 'button';
open.className = 'sundai-privacy-open';
const panel = document.createElement('section');
panel.className = 'sundai-privacy-panel';
panel.id = 'sundai-analytics-choice';
panel.setAttribute('aria-label', labels[0]);
open.setAttribute('aria-controls', panel.id);
const title = create('strong', labels[0]);
title.tabIndex = -1;
const state = create('span', '');
const notice = create('a', labels[4]);
notice.href = labels[5];
if (lang === 'he') notice.hreflang = 'en';
const disclosure = document.createElement('details');
disclosure.className = 'sundai-privacy-details';
disclosure.append(create('summary', detailsLabel), create('p', labels[1]), notice);
const controls = create('div', '');
controls.className = 'sundai-privacy-actions';
for (const [value, label] of [['allow',labels[2]], ['deny',labels[3]]]) {
  const button = create('button', label);
  button.type = 'button';
  button.addEventListener('click', () => {
    try { localStorage.setItem(preferenceKey, value); } catch { /* Apply the choice for this page. */ }
    if (value !== preference) {
      if (value === 'allow') analytics.optInCapturing();
      else analytics.optOutCapturing();
    }
    preference = value;
    toggle(false);
    if (openedFromFooter || !inlineChoice()) open.focus({preventScroll:true});
    openedFromFooter = false;
  });
  controls.append(button);
}
panel.append(title, disclosure, state, controls);
const footer = document.querySelector('footer');
(footer || document.body).append(open);

function placePanel() {
  title.textContent = mobile.matches ? compactTitle : labels[0];
  disclosure.open = !mobile.matches;
  if (!inlineChoice()) {
    document.body.append(panel);
    return;
  }
  // In the page flow, visitors can read the offer and use the booking controls
  // while optional analytics stays off. Reopening uses the footer's location.
  if (openedFromFooter) open.before(panel);
  else if (document.body.classList.contains('sprint')) footer.before(panel);
  else if (hero) hero.after(panel);
  else if (footer) footer.before(panel);
  else open.before(panel);
}
function toggle(show) {
  panel.hidden = !show;
  open.setAttribute('aria-expanded', String(show));
  state.textContent = preference === 'allow' ? labels[6] : preference === 'deny' ? labels[7] : '';
}
open.addEventListener('click', () => {
  openedFromFooter = true;
  placePanel();
  toggle(true);
  title.focus({preventScroll:!inlineChoice()});
});
mobile.addEventListener('change', placePanel);
placePanel();
window.addEventListener('storage', event => {
  if (event.key !== preferenceKey && event.key !== null) return;
  preference = readPreference();
  if (preference === 'allow') analytics.optInCapturing();
  else analytics.optOutCapturing();
  if (!preference) {
    openedFromFooter = false;
    placePanel();
  }
  toggle(!preference);
});
toggle(preference !== 'allow' && preference !== 'deny');

// Only fixed labels leave this page. Do not send form values to analytics.
for (const link of document.querySelectorAll('.fr-header .fr-sprint-call')) {
  link.addEventListener('click', () => {
    if (preference === 'allow') analytics.trackEvent('evidence_sprint_cta_click', {position:'home_menu', language:lang});
  });
}
if (document.querySelector('body.sprint')) {
  const record = (event, position) => {
    if (preference === 'allow') analytics.trackEvent(event, {position, language:lang});
  };
  for (const link of document.querySelectorAll('a[data-call]')) {
    link.addEventListener('click', () => record('evidence_sprint_cta_click', link.dataset.call));
  }
  document.querySelector('form[data-upgrade-form]').addEventListener('submit', () => record('evidence_sprint_cta_click', 'form'));
  window.addEventListener('sundai:metric', event => {
    if (event.detail?.event === 'enquiry_submitted') record('evidence_sprint_request_accepted', 'form');
  });
}
