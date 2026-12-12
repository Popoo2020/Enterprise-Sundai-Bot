import { callArrow, callUrl } from './call.mjs';

export const trainingPartners = {
  en: {
    nav: 'For training providers', summary: 'AI trainers for your client programmes.', courseLink: 'Running this course for a client? Teach it with SundAI',
    heading: "AI training for your clients",
    offer: "SundAI can lead one session or a full series alongside your trainers. You keep the client relationship.",
    action: 'Discuss a training partnership', time: '20 minutes · free'
  },
  he: {
    nav: 'לספקי הדרכה ולשותפים', summary: 'מדריכי AI לתוכניות שאתם מפעילים.', courseLink: 'מארגנים את הקורס עבור לקוח? הכירו את אפשרויות שיתוף הפעולה',
    heading: "הדרכות AI ללקוחות שלכם",
    offer: "לתוכניות הכשרה בחברות, באוניברסיטאות ובבתי ספר נבנה יחד סדנה סביב משימה של המשתתפים. אריק יעביר מפגש אחד או סדרה לצד הצוות שלכם.",
    action: 'נדבר על שיתוף פעולה בהדרכה', time: '20 דקות · ללא עלות'
  },
  sv: {
    nav: 'För utbildningsanordnare', summary: 'AI-utbildare till era kunduppdrag.', courseLink: 'Ordnar ni kursen åt en kund? Samarbeta med SundAI',
    heading: "AI-utbildning för era kunder",
    offer: "SundAI kan leda ett enstaka pass eller en hel serie tillsammans med era utbildare. Ni behåller kundkontakten.",
    action: 'Prata med oss om ett utbildningssamarbete', time: '20 minuter · kostnadsfritt'
  },
  da: {
    nav: 'For kursusudbydere', summary: 'AI-undervisere til jeres kunders kurser.', courseLink: 'Arrangerer I kurset for en kunde? Samarbejd med SundAI',
    heading: "AI-kurser til jeres kunder",
    offer: "SundAI kan stå for et enkelt kursus eller en hel serie sammen med jeres undervisere. I beholder kontakten til kunden.",
    action: 'Tal med os om et undervisningssamarbejde', time: '20 minutter · gratis'
  }
};

export function renderTrainingPartners(locale) {
  const t = trainingPartners[locale];
  return `<section class="pc-wrap pc-training-partners" id="training-partners" aria-labelledby="training-partners-heading">
    <div class="pc-partner-heading"><p>${t.nav}</p><h2 id="training-partners-heading">${t.heading}</h2></div>
    <div class="pc-partner-detail"><p>${t.offer}</p>
      <div class="pc-partner-action"><a href="${callUrl(locale, 'training-partner', 'training-partners')}">${t.action} ${callArrow}</a><span>${t.time}</span></div>
    </div>
  </section>`;
}
