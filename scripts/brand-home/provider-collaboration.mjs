import { reportUrl } from './access-report.mjs';
import { callUrl } from './call.mjs';

const copy = {
  en: {
    title: ["Could your AI reveal", "another client’s contract?"],
    offer: "You keep the client relationship. I help your team check who can see which files before rollout. You get a permissions map and a list of fixes ranked by risk.",
    demo: "Compare all seven test results",
    practice: "Passwords and secure file sharing", format: "Practical workshop", discuss: "Plan a workshop",
    exercises: [
      ['Protect your account', 'Use a password manager and multi-factor authentication. What would you do if someone asked for your login code?'],
      ['Share a file securely', 'Check who should receive the file, remove unnecessary details and send it through an approved encrypted channel.']
    ]
  },
  he: {
    title: ["האם ה־AI שלכם עלול", "לחשוף חוזה של לקוח אחר?"],
    offer: "הקשר עם הלקוח נשאר בידיכם. לפני ההשקה אבדוק עם הצוות שלכם מי יכול לגשת לכל מסמך. תקבלו מפת הרשאות ורשימת תיקונים לפי רמת הסיכון.",
    demo: "להשוואת התוצאות של שבע הבדיקות",
    practice: "ניהול סיסמאות ושיתוף קבצים בטוח", format: "סדנה מעשית", discuss: "לתכנון סדנה",
    exercises: [
      ['הגנה על החשבון', 'מתרגלים שימוש במנהל סיסמאות ובאימות רב־שלבי. איך תגיבו אם מישהו יבקש מכם את קוד הכניסה לחשבון?'],
      ['שיתוף קבצים מאובטח', 'בודקים מי רשאי לקבל את הקובץ, מסירים מידע מיותר ושולחים אותו בערוץ מוצפן שאושר בארגון.']
    ]
  },
  sv: {
    title: ["Kan er AI visa", "en annan kunds avtal?"],
    offer: "Ni behåller kundkontakten. Före lansering testar jag med ert team vem som kan se vilka filer. Ni får en översikt över behörigheter och en lista med åtgärder prioriterade efter risk.",
    demo: "Jämför alla sju testresultat",
    practice: "Lösenord och säker fildelning", format: "Praktisk workshop", discuss: "Planera en workshop",
    exercises: [
      ['Skydda ditt konto', 'Använd en lösenordshanterare och flerfaktorsautentisering. Vad gör du om någon ber om din inloggningskod?'],
      ['Dela filer säkert', 'Kontrollera vem som ska få filen, ta bort onödiga uppgifter och skicka den via en godkänd, krypterad kanal.']
    ]
  },
  da: {
    title: ["Kan jeres AI vise", "en anden kundes aftale?"],
    offer: "I beholder kontakten til kunden. Før lancering tester jeg sammen med jeres team, hvem der kan se hvilke filer. I får et overblik over adgangsrettigheder og en liste over rettelser prioriteret efter risiko.",
    demo: "Sammenlign alle syv testresultater",
    practice: "Adgangskoder og sikker fildeling", format: "Praktisk workshop", discuss: "Planlæg en workshop",
    exercises: [
      ['Beskyt din konto', 'Brug en passwordmanager og flerfaktorgodkendelse. Hvad gør du, hvis nogen beder om din engangskode?'],
      ['Del filer sikkert', 'Tjek, hvem der må modtage filen, fjern unødvendige oplysninger, og send filen via en godkendt, krypteret kanal.']
    ]
  }
};

export function providerCollaboration(locale, business, art) {
  const t = copy[locale];
  return `<section id="it-providers" class="msp-section" aria-labelledby="msp-title">
    <div class="pc-wrap msp-inner">
      <div class="msp-copy">
        <p class="msp-label">${business.partner}</p>
        <h2 id="msp-title">${t.title.join(' ')}</h2>
        <p class="msp-offer">${t.offer}</p>
        <div class="biz-actions">
          <a class="fr-action" href="${callUrl(locale,'it-provider','partner')}">${business.providerCall}</a>
          <a class="biz-demo" href="${reportUrl}" aria-haspopup="dialog" aria-controls="access-report">${t.demo}</a>
        </div>
      </div>
      ${art}
    </div>
  </section>`;
}

export function staffWorkshop(locale) {
  const t = copy[locale];
  const exercises = t.exercises.map(([name, task]) =>
    `<div class="msp-exercise"><dt>${name}</dt><dd>${task}</dd></div>`
  ).join('');
  return `<details class="pc-course" name="training" data-audience="organisations">
    <summary><span><small>${t.format}</small><strong>${t.practice}</strong></span><i aria-hidden="true"></i></summary>
    <div class="pc-course-body">
      <dl class="msp-exercises">${exercises}</dl>
      <a class="pc-course-link" href="${callUrl(locale, 'cloud-security', 'course')}">${t.discuss}</a>
    </div>
  </details>`;
}
