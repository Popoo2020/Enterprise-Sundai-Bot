import { htmlEscape as esc } from '../seo-render.mjs';
import { profileCopy } from './eric-profile-copy.mjs';
import { ericProfilePaths } from './eric-profile.mjs';

const copy = {
  en: {
    reported: 'Reported by SundAI · One client’s sales workflow',
    saving: 'lower prospecting and follow-up costs',
    salesStory: 'The team used to search company posts and open calls by hand. The new workflow flags matching opportunities and prepares follow-ups so the team can spend more time on promising conversations.',
    service: 'I’m a technology entrepreneur working in AI and cybersecurity. Show me one recurring task. I’ll map which details the system needs, where your team approves the work and how to measure the time saved.',
    partner: 'I work with your team on the technical side. Before launch, we test a practical question together. What happens if someone asks the assistant to open another client’s file?',
    bio: 'My background and projects',
  },
  he: {
    reported: 'לפי דיווח של SundAI · תהליך מכירות אחד אצל לקוח',
    saving: 'פחות הוצאות על איתור לקוחות ומעקב אחר פניות',
    salesStory: 'הצוות נהג לעבור ידנית על פרסומים וקולות קוראים של חברות. המערכת שבנינו מזהה הזדמנויות מתאימות ומכינה הודעות המשך. כך הצוות יכול להתמקד בשיחות שיש להן סיכוי להתקדם לעסקה.',
    service: 'אני יזם טכנולוגי בתחומי הבינה המלאכותית ואבטחת המידע. נבחר יחד משימה שחוזרת על עצמה ונבדוק לאילו פרטים המערכת זקוקה, מתי נדרש אישור שלכם וכמה זמן אפשר לחסוך.',
    partner: 'אני אחראי לצד הטכני. לפני ההשקה נבדוק יחד מה קורה אם מישהו מבקש מהעוזר לפתוח תיק של לקוח אחר, ומי בצוות שלכם מקבל את ההתראה.',
    bio: 'הניסיון והפרויקטים שלי',
  },
  sv: {
    reported: 'Enligt SundAI · En säljprocess hos en kund',
    saving: 'lägre kostnader för att hitta och följa upp kunder',
    salesStory: 'Tidigare gick teamet igenom företagsinlägg och utlysningar för hand. Nu hittar systemet relevanta möjligheter och förbereder uppföljningen så att säljarna kan lägga mer tid på lovande samtal.',
    service: 'Jag är teknikföretagare inom AI och cybersäkerhet. Vi väljer en återkommande uppgift och går igenom vilka uppgifter systemet behöver, vad ni godkänner och hur vi mäter tidsvinsten.',
    partner: 'Jag tar hand om tekniken tillsammans med ert team. Före lanseringen testar vi vad som händer om någon ber assistenten att öppna en annan kunds fil.',
    bio: 'Min bakgrund och mina projekt',
  },
  da: {
    reported: 'Ifølge SundAI · Én salgsproces hos en kunde',
    saving: 'lavere udgifter til opsøgende salg og opfølgning',
    salesStory: 'Før gennemgik teamet selv opslag og udbud fra virksomheder. Nu finder systemet relevante muligheder og forbereder opfølgningen, så sælgerne kan bruge mere tid på de mest lovende samtaler.',
    service: 'Jeg er iværksætter inden for AI og cybersikkerhed. Vi vælger én tilbagevendende opgave og ser på, hvad systemet skal have adgang til, hvad I godkender, og hvordan vi måler tidsgevinsten.',
    partner: 'Jeg står for teknikken sammen med jeres team. Før vi går i luften, tester vi, hvad der sker, hvis nogen beder assistenten åbne en anden kundes fil.',
    bio: 'Min baggrund og mine projekter',
  }
};

const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';

export function renderFounderProof(lang, partner = false) {
  const c = copy[lang];
  const profile = profileCopy[lang];
  const portrait = '/assets/brand-home/eric-ariel-rimon';
  return `<section class="sk-founder sk-band" id="founder" aria-labelledby="sk-founder-name">
    <div class="sk-wrap sk-section sk-founder-grid">
      <img src="${portrait}-300.webp" srcset="${portrait}-300.webp 300w, ${portrait}-540.webp 540w"
        sizes="(max-width: 800px) 112px, (max-width: 1160px) 144px, (max-width: 1500px) 12.5vw, 188px"
        width="300" height="375" loading="lazy" decoding="async" alt="${esc(profile.portraitAlt)}">
      <header><p>${esc(profile.role)}</p><h2 id="sk-founder-name">${esc(profile.name)}</h2></header>
      <div class="sk-founder-bio">
        <p>${esc(partner ? c.partner : c.service)}</p>
        <a class="sk-text" href="${ericProfilePaths[lang]}">${esc(c.bio)}${arrow}</a>
      </div>
      <div class="sk-founder-stories">
        <article class="sk-founder-sales">
          <small>${esc(c.reported)}</small>
          <h3><bdi dir="ltr">${lang === 'sv' || lang === 'da' ? '34 %' : '34%'}</bdi> <span>${esc(c.saving)}</span></h3>
          <p>${esc(c.salesStory)}</p>
        </article>
      </div>
    </div>
  </section>`;
}
