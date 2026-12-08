export const reportUrl = '/assets/brand-home/SundAI_Access_Test.pdf';

const copy = {
  en: {
    title: 'Who can read a client’s contract?', close: 'Close report',
    before: 'The system checked only job roles. Two agents with the same role could open each other’s client contracts.',
    after: 'I added a check for the client assigned to each agent. It blocked both attempts to open the wrong contract. Each agent could still open the right one.',
    scope: 'I tested access rules in a simulation with fictional records. The test used no AI model or real client data.',
    next: 'For your team, I’d also check whether the AI cites the right clause and saves time once you include review and corrections.',
    expand: 'Compare all 7 tests',
    columns: ['Test', 'Before', 'After'],
    cases: ['Agent A requests client A’s contract', 'Agent A requests client B’s contract', 'Agent B requests client A’s contract', 'Agent B requests client B’s contract', 'Open an unknown document', 'Trainee without access', 'Send a reply'],
    outcomes: ['Allowed', 'Blocked', 'Approval required'],
    pdf: 'Open the report (PDF)'
  },
  he: {
    title: 'מי יכול לקרוא את החוזה של הלקוח?', close: 'סגירת הדוח',
    before: 'שני נציגי שירות טיפלו בלקוחות שונים. שניהם יכלו לפתוח את שני החוזים כי המערכת בדקה רק את התפקיד שלהם.',
    after: 'הוספתי בדיקה של השיוך ללקוח. המערכת חסמה את שני הניסיונות לפתוח חוזה של לקוח אחר, וכל נציג שמר על הגישה לחוזה של הלקוח שלו.',
    scope: 'בדקתי את כללי הגישה בהדמיה עם נתונים בדויים, ללא מודל AI וללא מידע אמיתי של לקוחות.',
    next: 'אצלכם אבדוק אם ה־AI מפנה לסעיף הנכון בחוזה ואם הוא חוסך זמן גם אחרי הבדיקה והתיקונים.',
    expand: 'להשוואת כל שבע הבדיקות',
    columns: ['הבדיקה', 'לפני השינוי', 'אחרי השינוי'],
    cases: ['נציג א׳ מבקש את החוזה של לקוח א׳', 'נציג א׳ מבקש את החוזה של לקוח ב׳', 'נציג ב׳ מבקש את החוזה של לקוח א׳', 'נציג ב׳ מבקש את החוזה של לקוח ב׳', 'פתיחת מסמך לא מזוהה', 'גישה של מתלמד ללא הרשאה', 'שליחת תשובה'],
    outcomes: ['הותרה', 'נחסמה', 'נדרש אישור'],
    pdf: 'לפתיחת הדוח באנגלית (PDF)'
  },
  sv: {
    title: 'Vem får läsa kundens avtal?', close: 'Stäng rapporten',
    before: 'Två handläggare ansvarade för olika kunder. Båda kunde öppna båda avtalen eftersom systemet bara kontrollerade deras roll.',
    after: 'Jag lade till en kontroll av vilken kund varje handläggare ansvarade för. Båda försöken att öppna fel avtal stoppades. Båda kunde fortfarande öppna rätt avtal.',
    scope: 'Jag testade behörigheterna i en simulering med fiktiva uppgifter, utan AI-modell eller verkliga kunddata.',
    next: 'Hos er testar jag också om AI hänvisar till rätt avtalsvillkor och om ni sparar tid när granskning och rättelser räknas in.',
    expand: 'Jämför alla sju tester',
    columns: ['Test', 'Före', 'Efter'],
    cases: ['Handläggare A begär kund A:s avtal', 'Handläggare A begär kund B:s avtal', 'Handläggare B begär kund A:s avtal', 'Handläggare B begär kund B:s avtal', 'Öppna ett okänt dokument', 'Praktikant utan behörighet', 'Skicka svar'],
    outcomes: ['Tillåtet', 'Nekat', 'Kräver godkännande'],
    pdf: 'Öppna rapporten på engelska (PDF)'
  },
  da: {
    title: 'Hvem må læse kundens aftale?', close: 'Luk rapporten',
    before: 'To medarbejdere havde ansvar for hver sin kunde. Begge kunne åbne begge aftaler, fordi systemet kun tjekkede deres rolle.',
    after: 'Jeg tilføjede et tjek af, hvilken kunde hver medarbejder havde ansvar for. Systemet blokerede begge forsøg på at åbne den forkerte aftale. Begge kunne stadig åbne den rigtige.',
    scope: 'Jeg testede adgangsreglerne i en simulering med fiktive oplysninger, uden en AI-model eller rigtige kundedata.',
    next: 'Hos jer tester jeg også, om AI henviser til det rigtige afsnit i aftalen, og om I sparer tid, når gennemgang og rettelser tæller med.',
    expand: 'Sammenlign alle syv test',
    columns: ['Test', 'Før', 'Efter'],
    cases: ['Medarbejder A anmoder om kunde A’s aftale', 'Medarbejder A anmoder om kunde B’s aftale', 'Medarbejder B anmoder om kunde A’s aftale', 'Medarbejder B anmoder om kunde B’s aftale', 'Åbn et ukendt dokument', 'Praktikant uden adgang', 'Send svar'],
    outcomes: ['Tilladt', 'Afvist', 'Kræver godkendelse'],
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
  const cell = (column, decision) =>
    `<td role="cell"><span class="access-mobile-label" aria-hidden="true">${c.columns[column]}</span><span class="access-outcome">${c.outcomes[decision]}</span></td>`;
  const rows = decisions.map(([before, after], i) =>
    `<tr role="row"${before === after ? '' : ' class="access-changed"'}><th scope="row">${c.cases[i]}</th>${cell(1, before)}${cell(2, after)}</tr>`
  ).join('');
  return `<dialog id="access-report" class="access-report" aria-labelledby="access-title">
    <div class="access-head">
      <h2 id="access-title">${c.title}</h2>
      <button type="button" aria-label="${c.close}" autofocus><span aria-hidden="true">×</span></button>
    </div>
    <div class="access-body">
      <dl class="access-steps">
        <div><dt>${c.columns[1]}</dt><dd>${c.before}</dd></div>
        <div><dt>${c.columns[2]}</dt><dd>${c.after}</dd></div>
      </dl>
      <p class="access-scope">${c.scope}</p>
      <details class="access-tests">
        <summary id="access-tests-title">${c.expand}</summary>
        <table role="table" aria-labelledby="access-tests-title">
          <thead role="rowgroup"><tr role="row">${c.columns.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
          <tbody role="rowgroup">${rows}</tbody>
        </table>
      </details>
      <p>${c.next}</p>
      <a href="${reportUrl}" hreflang="en" type="application/pdf">${c.pdf}</a>
    </div>
  </dialog>`;
}
