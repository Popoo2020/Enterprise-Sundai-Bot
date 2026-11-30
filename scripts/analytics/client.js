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
  he: ['העדפות מדידה', 'האם לאפשר ל־SundAI להשתמש ב־HeyCatch למדידת ביקורים, לחיצות ומקורות תנועה? המדידה משתמשת במזהי דפדפן ובמיקום משוער לפי כתובת IP.', 'לאפשר מדידה', 'לדחות מדידה', 'מדיניות הפרטיות', '/privacy.html', 'הבחירה הנוכחית: המדידה מותרת', 'הבחירה הנוכחית: המדידה נדחתה'],
  sv: ['Statistikinställningar', 'Får SundAI använda HeyCatch för att mäta besök, klick och trafikkällor? Tjänsten använder webbläsaridentifierare och ungefärlig plats baserad på IP-adressen.', 'Tillåt statistik', 'Avböj statistik', 'Integritetspolicy', '/sv/integritet.html', 'Nuvarande val: tillåtet', 'Nuvarande val: avböjt'],
  da: ['Statistikindstillinger', 'Må SundAI bruge HeyCatch til at måle besøg, klik og trafikkilder? Tjenesten bruger browseridentifikatorer og omtrentlig placering ud fra IP-adressen.', 'Tillad statistik', 'Afvis statistik', 'Privatlivspolitik', '/da/privatliv.html', 'Nuværende valg: tilladt', 'Nuværende valg: afvist'],
};
const labels = copy[document.documentElement.lang.split('-')[0]] || copy.en;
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
    open.focus({preventScroll:true});
  });
  controls.append(button);
}
panel.append(title, create('p',labels[1]), notice, state, controls);
(document.querySelector('footer') || document.body).append(open);
document.body.append(panel);
function toggle(show) {
  panel.hidden = !show;
  open.setAttribute('aria-expanded', String(show));
  state.textContent = preference === 'allow' ? labels[6] : preference === 'deny' ? labels[7] : '';
}
open.addEventListener('click', () => { toggle(true); title.focus({preventScroll:true}); });
window.addEventListener('storage', event => {
  if (event.key !== preferenceKey && event.key !== null) return;
  preference = readPreference();
  if (preference === 'allow') analytics.optInCapturing();
  else analytics.optOutCapturing();
  toggle(!preference);
});
toggle(preference !== 'allow' && preference !== 'deny');
