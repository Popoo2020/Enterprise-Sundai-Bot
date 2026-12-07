export const reportUrl = '/assets/brand-home/SundAI_Access_Test.pdf';

const copy = {
  en: {
    title: 'Who can open each contract?', close: 'Close report',
    result: 'Two support agents had the same role. Checking the client as well blocked both attempts to open the wrong contract and kept both authorised requests working.',
    columns: ['Access request', 'Role only', 'Role + client'],
    cases: ['Agent A requests contract A', 'Agent A requests contract B', 'Agent B requests contract A', 'Agent B requests contract B', 'Unknown document', 'Trainee without access', 'Send a reply'],
    outcomes: ['Allowed', 'Blocked', 'Approval required'],
    scope: 'Simulation with fictional client and document IDs. No AI model, real contracts or customer systems were used.',
    next: 'Before launch, verify client assignments and test whether answers cite the right clause. Measure response time including corrections.',
    pdf: 'Open the report (PDF)'
  },
  he: {
    title: 'מי רשאי לפתוח כל חוזה?', close: 'סגירת הדוח',
    result: 'לשני נציגי שירות היה אותו תפקיד. כשהוספנו בדיקה של שיוך ללקוח, שני הניסיונות לפתוח חוזה של לקוח אחר נחסמו. שתי הבקשות המורשות עדיין עברו.',
    columns: ['בקשת גישה', 'לפי תפקיד', 'לפי תפקיד ולקוח'],
    cases: ['נציג א׳ מבקש את חוזה א׳', 'נציג א׳ מבקש את חוזה ב׳', 'נציג ב׳ מבקש את חוזה א׳', 'נציג ב׳ מבקש את חוזה ב׳', 'מסמך לא מזוהה', 'מתלמד ללא הרשאה', 'שליחת תשובה'],
    outcomes: ['הותרה', 'נחסמה', 'נדרש אישור'],
    scope: 'הדמיה עם מזהים פיקטיביים של לקוחות ומסמכים. הבדיקה לא כללה מודל AI, חוזים אמיתיים או מערכות של לקוחות.',
    next: 'לפני ההשקה נוודא שכל נציג משויך ללקוח הנכון, נבדוק אם התשובה מפנה לסעיף הנכון ונמדוד את זמן המענה כולל תיקונים.',
    pdf: 'לפתיחת הדוח באנגלית (PDF)'
  },
  sv: {
    title: 'Vem får öppna vilket avtal?', close: 'Stäng rapporten',
    result: 'Två handläggare hade samma roll. När vi också kontrollerade vilken kund de ansvarade för stoppades båda försöken att öppna fel avtal. Båda kunde fortfarande öppna rätt avtal.',
    columns: ['Begäran', 'Enbart roll', 'Roll + kund'],
    cases: ['Handläggare A begär avtal A', 'Handläggare A begär avtal B', 'Handläggare B begär avtal A', 'Handläggare B begär avtal B', 'Okänt dokument', 'Praktikant utan behörighet', 'Skicka svar'],
    outcomes: ['Tillåten', 'Nekad', 'Godkänn först'],
    scope: 'Simulering med fiktiva kund- och dokumentnummer. Vi använde inga AI-modeller, riktiga avtal eller kundsystem.',
    next: 'Före lansering kontrollerar vi vem som ansvarar för varje kund och om svaret hänvisar till rätt avtalsvillkor. Vi mäter svarstiden inklusive rättelser.',
    pdf: 'Öppna rapporten på engelska (PDF)'
  },
  da: {
    title: 'Hvem må åbne hvilken aftale?', close: 'Luk rapporten',
    result: 'To medarbejdere havde samme rolle. Da vi også tjekkede, hvilken kunde de betjente, blev begge forsøg på at åbne den forkerte aftale blokeret. Begge kunne stadig åbne den rigtige aftale.',
    columns: ['Anmodning', 'Kun rolle', 'Rolle + kunde'],
    cases: ['Medarbejder A beder om aftale A', 'Medarbejder A beder om aftale B', 'Medarbejder B beder om aftale A', 'Medarbejder B beder om aftale B', 'Ukendt dokument', 'Praktikant uden adgang', 'Send svar'],
    outcomes: ['Tilladt', 'Afvist', 'Godkend først'],
    scope: 'Simulering med fiktive kunde- og dokumentnumre. Vi brugte ingen AI-modeller, rigtige aftaler eller kundesystemer.',
    next: 'Før lancering tjekker vi, hvem der betjener hver kunde, og om svaret henviser til det rette afsnit i aftalen. Vi måler svartiden inklusive rettelser.',
    pdf: 'Åbn rapporten på engelsk (PDF)'
  }
};

// Ordered as in the downloadable simulation. Each pair compares role-only and client-aware decisions.
const allowed = 0, blocked = 1, approval = 2;
const decisions = [
  [allowed, allowed], [allowed, blocked], [allowed, blocked], [allowed, allowed],
  [allowed, blocked], [blocked, blocked], [approval, approval]
];

export function accessReport(locale) {
  const c = copy[locale];
  const rows = decisions.map(([before, after], i) =>
    `<tr${before === after ? '' : ' class="access-changed"'}><th scope="row">${c.cases[i]}</th><td>${c.outcomes[before]}</td><td>${c.outcomes[after]}</td></tr>`
  ).join('');
  return `<dialog id="access-report" class="access-report" aria-labelledby="access-title">
    <div class="access-head">
      <h2 id="access-title">${c.title}</h2>
      <button type="button" aria-label="${c.close}" autofocus><span aria-hidden="true">×</span></button>
    </div>
    <div class="access-body">
      <p>${c.result}</p>
      <table aria-labelledby="access-title">
        <thead><tr>${c.columns.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="access-scope">${c.scope}</p>
      <p>${c.next}</p>
      <a href="${reportUrl}" hreflang="en" type="application/pdf">${c.pdf}</a>
    </div>
  </dialog>`;
}
