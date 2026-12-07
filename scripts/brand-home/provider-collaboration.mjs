import { callUrl } from './call.mjs';

const copy = {
  en: {
    title: ["Could your AI reveal", "another client’s contract?"],
    offer: "You keep the client relationship. I help your team check who can see which files before rollout. You get a permissions map and a list of fixes ranked by risk.",
    lead: "In a simulation, two agents with the same role could open each other’s client contracts. After we checked client assignments, each agent could open only the right contract.",
    demo: "Compare all seven test results",
    practice: 'What staff practise in a workshop',
    exercises: [
      ['Protect your account', 'Use a password manager and multi-factor authentication. What would you do if someone asked for your login code?'],
      ['Share a file securely', 'Check who should receive the file, remove unnecessary details and send it through an approved encrypted channel.']
    ]
  },
  he: {
    title: ["האם ה־AI שלכם עלול", "לחשוף חוזה של לקוח אחר?"],
    offer: "הקשר עם הלקוח נשאר בידיכם. לפני ההשקה אבדוק עם הצוות שלכם מי יכול לגשת לכל מסמך. תקבלו מפת הרשאות ורשימת תיקונים לפי רמת הסיכון.",
    lead: "בהדמיה עם שני לקוחות פיקטיביים, בדיקה לפי תפקיד בלבד אפשרה לשני הנציגים לפתוח את החוזה הלא נכון. כשהוספנו בדיקה של שיוך ללקוח, כל נציג יכול היה לפתוח רק את החוזה הנכון.",
    demo: "להשוואת התוצאות של שבע הבדיקות",
    practice: 'מה העובדים מתרגלים בסדנה?',
    exercises: [
      ['הגנה על החשבון', 'מתרגלים שימוש במנהל סיסמאות ובאימות רב־שלבי. איך תגיבו אם מישהו יבקש מכם את קוד הכניסה לחשבון?'],
      ['שיתוף קבצים מאובטח', 'בודקים מי רשאי לקבל את הקובץ, מסירים מידע מיותר ושולחים אותו בערוץ מוצפן שאושר בארגון.']
    ]
  },
  sv: {
    title: ["Kan er AI visa", "en annan kunds avtal?"],
    offer: "Ni behåller kundkontakten. Före lansering testar jag med ert team vem som kan se vilka filer. Ni får en översikt över behörigheter och en lista med åtgärder prioriterade efter risk.",
    lead: "I ett test med två fiktiva kunder gav rollen ensam båda handläggarna tillgång till fel avtal. När vi även kontrollerade vilken kund de ansvarade för kunde båda bara öppna rätt avtal.",
    demo: "Jämför alla sju testresultat",
    practice: 'Det här får medarbetarna öva på',
    exercises: [
      ['Skydda ditt konto', 'Använd en lösenordshanterare och flerfaktorsautentisering. Vad gör du om någon ber om din inloggningskod?'],
      ['Dela filer säkert', 'Kontrollera vem som ska få filen, ta bort onödiga uppgifter och skicka den via en godkänd, krypterad kanal.']
    ]
  },
  da: {
    title: ["Kan jeres AI vise", "en anden kundes aftale?"],
    offer: "I beholder kontakten til kunden. Før lancering tester jeg sammen med jeres team, hvem der kan se hvilke filer. I får et overblik over adgangsrettigheder og en liste over rettelser prioriteret efter risiko.",
    lead: "I en test med to fiktive kunder gav rollen alene begge medarbejdere adgang til den forkerte aftale. Da vi også tjekkede, hvilken kunde de betjente, kunne de kun åbne den rigtige aftale.",
    demo: "Sammenlign alle syv testresultater",
    practice: 'Det øver vi på workshoppen',
    exercises: [
      ['Beskyt din konto', 'Brug en passwordmanager og flerfaktorgodkendelse. Hvad gør du, hvis nogen beder om din engangskode?'],
      ['Del filer sikkert', 'Tjek, hvem der må modtage filen, fjern unødvendige oplysninger, og send filen via en godkendt, krypteret kanal.']
    ]
  }
};

export function providerCollaboration(locale, business, offerHeading) {
  const t = copy[locale];
  const exercises = t.exercises.map(([name, task]) =>
    `<div class="msp-exercise"><dt>${name}</dt><dd>${task}</dd></div>`
  ).join('');
  return `<section id="it-providers" class="msp-section" aria-labelledby="msp-title">
    <div class="pc-wrap msp-inner">
      ${offerHeading({...business, ...t, category: business.partner, partner: null},
        'msp-title', callUrl(locale, 'it-provider', 'partner'))}
      <div class="msp-practice">
        <h3>${t.practice}</h3><dl class="msp-exercises">${exercises}</dl>
      </div>
    </div>
  </section>`;
}
