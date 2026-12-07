import { callUrl } from './call.mjs';

const copy = {
  en: {
    title: 'Building AI for a client?',
    model: 'You keep the client relationship. I work with your team or IT provider to limit what a compromised account can expose. You get a permissions map, test results and a list of fixes ranked by risk, with an owner for each one.',
    practice: 'What staff practise in a workshop',
    exercises: [
      ['Protect your account', 'Use a password manager and multi-factor authentication. What would you do if someone asked for your login code?'],
      ['Share a file securely', 'Check who should receive the file, remove unnecessary details and send it through an approved encrypted channel.']
    ],
    call: 'Discuss a client project'
  },
  he: {
    title: 'מפתחים פתרון AI ללקוח?',
    model: 'אתם מנהלים את הקשר עם הלקוח. אני עובד עם הצוות שלכם או עם ספק ה־IT שלכם כדי לצמצם את היקף המידע שעלול להיחשף אם חשבון נפרץ. תקבלו מפת הרשאות, תוצאות בדיקה ורשימת תיקונים לפי רמת הסיכון, עם אחראי לכל משימה.',
    practice: 'מה העובדים מתרגלים בסדנה?',
    exercises: [
      ['הגנה על החשבון', 'מתרגלים שימוש במנהל סיסמאות ובאימות רב־שלבי. איך תגיבו אם מישהו יבקש מכם את קוד הכניסה לחשבון?'],
      ['שיתוף קבצים מאובטח', 'בודקים מי רשאי לקבל את הקובץ, מסירים מידע מיותר ושולחים אותו בערוץ מוצפן שאושר בארגון.']
    ],
    call: 'בואו נדבר על פרויקט ללקוח'
  },
  sv: {
    title: 'Utvecklar ni AI åt en kund?',
    model: 'Ni behåller kundkontakten. Jag arbetar med ert team eller er it-leverantör för att begränsa skadan vid ett kontointrång. Ni får en behörighetsöversikt, testresultat och en prioriterad åtgärdslista där det framgår vem som ansvarar för vad.',
    practice: 'Det här får medarbetarna öva på',
    exercises: [
      ['Skydda ditt konto', 'Använd en lösenordshanterare och flerfaktorsautentisering. Vad gör du om någon ber om din inloggningskod?'],
      ['Dela filer säkert', 'Kontrollera vem som ska få filen, ta bort onödiga uppgifter och skicka den via en godkänd, krypterad kanal.']
    ],
    call: 'Prata om ett kundprojekt'
  },
  da: {
    title: 'Udvikler I AI til en kunde?',
    model: 'I beholder kontakten til kunden. Jeg hjælper jeres team eller it-leverandør med at begrænse skaden, hvis en konto bliver misbrugt. I får et overblik over adgangsrettigheder, testresultater og en prioriteret liste over rettelser med en ansvarlig for hver opgave.',
    practice: 'Det øver vi på workshoppen',
    exercises: [
      ['Beskyt din konto', 'Brug en passwordmanager og flerfaktorgodkendelse. Hvad gør du, hvis nogen beder om din engangskode?'],
      ['Del filer sikkert', 'Tjek, hvem der må modtage filen, fjern unødvendige oplysninger, og send filen via en godkendt, krypteret kanal.']
    ],
    call: 'Tal med mig om et kundeprojekt'
  }
};

export function providerCollaboration(locale) {
  const t = copy[locale];
  const exercises = t.exercises.map(([name, task]) =>
    `<div class="msp-exercise"><dt>${name}</dt><dd>${task}</dd></div>`
  ).join('');
  return `<section id="it-providers" class="msp-section" aria-labelledby="msp-title">
    <div class="pc-wrap msp-inner">
      <div class="msp-copy">
        <h2 id="msp-title">${t.title}</h2><p>${t.model}</p>
        <a class="msp-call" href="${callUrl(locale, 'it-provider', 'partner')}">${t.call}</a>
      </div>
      <div class="msp-practice">
        <h3>${t.practice}</h3><dl class="msp-exercises">${exercises}</dl>
      </div>
    </div>
  </section>`;
}
