export const aiCostGuide = {
  slug: 'ai-cost-per-approved-quote',
  category: 'work',
  related: 'services/secure-ai-automation/',
  published: '2026-12-13',
  sources: [
    { name: 'FinOps Foundation · Unit Economics', url: 'https://www.finops.org/framework/capabilities/unit-economics/' },
    { name: 'Microsoft Learn · Measure and communicate the business value of Power Platform solutions', url: 'https://learn.microsoft.com/en-us/power-platform/guidance/adoption/business-value' }
  ],
  sectionSources: [[0], [1], [], [], []],
  text: {
    en: {
      title: 'How much does an AI-assisted sales quote really cost?',
      summary: 'Find the monthly quote volume that covers your AI subscription and upkeep. See how one extra minute of review can change the decision.',
      intro: 'A sales rep prepares three drafts before the manager approves one quote. The tool counts three runs. The customer receives one price. Which number should you use to decide whether to renew the subscription?',
      sections: [
        ['Count the quotes your team approves', 'Count each quote once, when the team approves it for sending. Include the cost of every draft, even the ones you throw away. Divide the total monthly cost by the number of approved quotes. Compare similar requests, keeping standard orders separate from jobs that require engineering estimates.'],
        ['Time the review as well as the draft', 'Compare the same steps with and without AI. Include the time spent checking the current price list, correcting the quantity, verifying a client discount and approving the final amount. The figures below are an example you can replace with your own.', [
          'By hand, ten minutes of staff time at €30 an hour costs €5 per quote.',
          'With AI, six minutes including review and corrections costs €3. Add €0.50 for all the AI runs per approved quote. That brings the variable cost to €3.50.'
        ]],
        ['Why the monthly break-even point is 80 quotes', 'Suppose the subscription costs €90 a month and upkeep costs €30. Each approved quote costs €1.50 less after usage charges, before fixed costs. Dividing €120 by €1.50 gives a break-even point of 80 quotes a month, before any setup cost.', [
          'At 60 quotes, fixed costs add €2 per quote. Each one costs €5.50, more than the manual process.',
          'At 120 quotes, fixed costs add €1. Each quote costs €4.50, a difference of €60 over the month.'
        ]],
        ['What if checking the discount takes one more minute?', 'At €30 an hour that minute costs €0.50. At 120 quotes a month it wipes out the entire €60 difference. If the same discount keeps causing rework, check which price list the assistant uses. Keep the approval step and time the corrected process again.'],
        ['What actually changes on the invoice?', 'At six minutes per quote and 120 quotes, the team gets eight hours back. If payroll stays the same, the business still pays €180 more for the subscription, upkeep and usage. Before renewing, check whether those hours reduced paid overtime or helped the team win enough extra work to cover that outlay.']
      ],
      exercise: 'Bring last month’s approved quote count, staff cost per hour, minutes per quote with and without AI, and fixed and usage fees to a review with SundAI. We can work out your break-even volume without seeing client names or price lists.'
    },
    he: {
      title: 'כמה באמת עולה להכין הצעת מחיר בעזרת AI?',
      summary: 'כמה הצעות מחיר בחודש מצדיקות את עלות המנוי והתחזוקה? חישוב לדוגמה מראה איך דקה נוספת של בדיקה משנה את התשובה.',
      intro: 'נציג מכירות הכין שלוש טיוטות עד שהמנהלת אישרה הצעת מחיר אחת. הכלי חייב את העסק על שלוש הפעלות. הלקוח קיבל מחיר אחד. באיזה מספר כדאי להשתמש כשמחליטים אם לחדש את המנוי?',
      sections: [
        ['סופרים כל הצעה שאושרה פעם אחת', 'ספרו כל הצעת מחיר פעם אחת, ברגע שהצוות אישר לשלוח אותה. כללו בחישוב את העלות של כל הטיוטות, גם אלה שנמחקו. חלקו את העלות החודשית הכוללת במספר ההצעות שאושרו. כדי שההשוואה תהיה הוגנת, הפרידו בין הזמנות רגילות לבקשות שמצריכות תמחור של מהנדס.'],
        ['כמה זמן לוקח לבדוק את הטיוטה?', 'מדדו את אותם שלבים עם AI ובלעדיו. כללו את הזמן שהצוות מקדיש לבדיקת המחירון העדכני, לתיקון הכמות, לאימות ההנחה של הלקוח ולאישור הסכום הסופי. כל המספרים בהמשך הם להמחשה.', [
          'בעבודה ידנית, עשר דקות לפי עלות של 30 אירו לשעת עבודה עולות 5 אירו להצעה.',
          'בעזרת AI, שש דקות עבודה כולל בדיקה ותיקונים עולות 3 אירו. נוסיף חצי אירו לכל ההפעלות שנדרשו להכנת ההצעה. העלות המשתנה היא 3.50 אירו להצעה שאושרה.'
        ]],
        ['נקודת האיזון היא 80 הצעות בחודש', 'נניח שהמנוי עולה 90 אירו בחודש והתחזוקה עולה עוד 30 אירו. אחרי התשלום על השימוש בכלי, ההפרש לטובת העבודה עם AI הוא 1.50 אירו להצעה. כשמחלקים את ההוצאה הקבועה של 120 אירו ב־1.50, מקבלים 80 הצעות בחודש. בשלב הזה עוד לא כללנו את עלות ההקמה.', [
          'אם הצוות מאשר 60 הצעות בחודש, ההוצאות הקבועות מוסיפות 2 אירו להצעה. כל הצעה עולה 5.50 אירו, חצי אירו יותר מהצעה שמכינים ידנית.',
          'אם הצוות מאשר 120 הצעות בחודש, התוספת היא אירו אחד. כל הצעה עולה 4.50 אירו וההפרש החודשי מסתכם ב־60 אירו.'
        ]],
        ['מה קורה אם בדיקת ההנחה לוקחת עוד דקה?', 'בדוגמה שלנו דקת עבודה עולה חצי אירו. ב־120 הצעות בחודש הדקה הנוספת מוחקת את כל ההפרש של 60 אירו. אם הנציגים מתקנים שוב ושוב את אותה הנחה, בדקו מאיזה מחירון העוזר שולף אותה. השאירו את שלב האישור ומדדו שוב אחרי התיקון.'],
        ['מה השתנה בחשבון הבנק?', 'בשש דקות להצעה ובקצב של 120 הצעות בחודש, מתפנות לצוות שמונה שעות. אם הוצאות השכר נשארו קבועות, העסק עדיין משלם 180 אירו נוספים על מנוי, תחזוקה ושימוש. לפני חידוש המנוי בדקו אם השעות שהתפנו צמצמו תשלום על שעות נוספות או הניבו רווח מעבודה נוספת שמכסה את ההוצאה.']
      ],
      exercise: 'לפגישה עם SundAI הכינו את מספר ההצעות שאושרו בחודש האחרון, עלות שעת עבודה וזמן הכנת הצעה עם AI ובלעדיו. הפרידו בין תשלום קבוע לתשלום לפי שימוש. נחשב יחד את נקודת האיזון בלי שתצטרכו לשתף שמות לקוחות או מחירונים.'
    },
    sv: {
      title: 'Vad kostar det att ta fram en offert med AI?',
      summary: 'Räkna ut hur många offerter som krävs för att täcka abonnemang och underhåll. En enda extra minut för granskning kan ändra hela kalkylen.',
      intro: 'En säljare tar fram tre utkast innan chefen godkänner en offert. Företaget betalar för tre körningar. Kunden får ett pris. Vilken siffra ska ni utgå från när det är dags att förnya abonnemanget?',
      sections: [
        ['Räkna varje godkänd offert en gång', 'Räkna offerten när säljteamet har godkänt den för utskick. Ta med kostnaden för alla utkast, även dem som ni slänger. Dela månadens totala kostnad med antalet godkända offerter. Jämför liknande förfrågningar och skilj vanliga beställningar från jobb där en ingenjör behöver räkna på priset.'],
        ['Ta tid på granskningen också', 'Mät samma moment med och utan AI. Ta med tiden för att kontrollera att prislistan gäller, rätta antalet, stämma av kundens rabatt och godkänna slutbeloppet. Alla siffror nedan är räkneexempel.', [
          'För hand tar en offert tio minuter. Med en timkostnad på 30 euro blir det 5 euro per offert.',
          'Med AI kostar sex minuters arbete inklusive granskning och rättelser 3 euro. Lägg till 0,50 euro för alla körningar som behövs för offerten. Den rörliga kostnaden blir 3,50 euro per godkänd offert.'
        ]],
        ['Vid 80 offerter i månaden blir kostnaden densamma', 'Anta att abonnemanget kostar 90 euro i månaden och underhållet 30 euro. När vi räknat med avgiften för körningarna är skillnaden 1,50 euro per offert till AI-lösningens fördel. Delar vi 120 euro med 1,50 får vi en brytpunkt på 80 offerter per månad. Kostnaden för införandet tillkommer.', [
          'Vid 60 offerter i månaden tillkommer 2 euro per offert i fasta kostnader. Varje offert kostar då 5,50 euro, mer än om ni gör den för hand.',
          'Vid 120 offerter i månaden tillkommer 1 euro per offert. Kostnaden blir 4,50 euro per offert och skillnaden för hela månaden blir 60 euro.'
        ]],
        ['Tar det en minut extra att kontrollera rabatten?', 'En minut kostar 0,50 euro. Vid 120 offerter i månaden äter den extra minuten upp hela skillnaden på 60 euro. Om säljarna ofta behöver rätta samma rabatt, undersök vilken prislista assistenten läser. Behåll godkännandet och mät igen när ni rättat felet.'],
        ['Vad syns på kontot?', 'Vid sex minuter per offert och 120 offerter får teamet åtta timmar över. Om lönekostnaden är oförändrad betalar företaget fortfarande 180 euro extra för abonnemang, underhåll och körningar. Kontrollera inför förnyelsen om tiden har minskat utgifterna för övertid eller lett till nya affärer med tillräcklig marginal för att täcka kostnaden.']
      ],
      exercise: 'Inför en genomgång med SundAI, ta fram antalet godkända offerter förra månaden, timkostnaden och tiden per offert med och utan AI. Dela upp verktygets kostnader i fasta och rörliga. Vi kan räkna ut brytpunkten utan kundnamn eller prislistor.'
    },
    da: {
      title: 'Hvad koster det at udarbejde et tilbud med AI?',
      summary: 'Beregn, hvor mange tilbud der skal til for at dække abonnement og vedligeholdelse. Ét ekstra minuts kontrol kan ændre hele regnestykket.',
      intro: 'En sælger laver tre udkast, før chefen godkender ét tilbud. Virksomheden betaler for tre kørsler. Kunden får én pris. Hvilket tal skal I bruge, når I beslutter, om I vil forny abonnementet?',
      sections: [
        ['Tæl hvert godkendt tilbud én gang', 'Tæl tilbuddet, når salgsteamet har godkendt det til afsendelse. Medregn udgiften til alle udkast, også dem I kasserer. Del månedens samlede omkostninger med antallet af godkendte tilbud. Sammenlign ensartede forespørgsler og hold standardordrer adskilt fra opgaver, hvor en ingeniør skal beregne prisen.'],
        ['Tag også tid på kontrollen', 'Mål de samme trin med og uden AI. Medregn den tid, I bruger på at tjekke, om prislisten er gældende, rette antallet, kontrollere kundens rabat og godkende det endelige beløb. Alle tal nedenfor er regneeksempler.', [
          'I hånden tager et tilbud ti minutter. Med en timepris på 30 euro koster det 5 euro pr. tilbud.',
          'Med AI koster seks minutters arbejde inklusive kontrol og rettelser 3 euro. Læg 0,50 euro til for alle kørsler, der indgår i tilbuddet. Den variable omkostning er 3,50 euro pr. godkendt tilbud.'
        ]],
        ['Ved 80 tilbud om måneden koster de to løsninger det samme', 'Antag, at abonnementet koster 90 euro om måneden og vedligeholdelsen 30 euro. Når vi har medregnet betalingen for kørslerne, er forskellen 1,50 euro pr. tilbud i AI-løsningens favør. Dividerer vi 120 euro med 1,50, går regnestykket i nul ved 80 tilbud om måneden. Hertil kommer udgiften til at sætte løsningen op.', [
          'Ved 60 tilbud om måneden lægger de faste udgifter 2 euro til hvert tilbud. Hvert tilbud koster nu 5,50 euro, mere end hvis I lavede det i hånden.',
          'Ved 120 tilbud om måneden er tillægget 1 euro pr. tilbud. Det giver en pris på 4,50 euro pr. tilbud og en forskel på 60 euro for hele måneden.'
        ]],
        ['Tager det et minut ekstra at tjekke rabatten?', 'Et minut koster 0,50 euro. Ved 120 tilbud om måneden forsvinder hele forskellen på 60 euro. Hvis sælgerne ofte retter den samme rabat, så tjek, hvilken prisliste assistenten bruger. Behold godkendelsen, og mål igen, når I har rettet fejlen.'],
        ['Hvad kan I se på kontoen?', 'Med seks minutter pr. tilbud og 120 tilbud får teamet otte timer til andre opgaver. Hvis lønudgiften er uændret, betaler virksomheden stadig 180 euro ekstra for abonnement, vedligeholdelse og kørsler. Inden I fornyer aftalen, så undersøg, om timerne har sænket udgifterne til overarbejde eller skabt ekstra salg med en margen, der dækker udgiften.']
      ],
      exercise: 'Inden en gennemgang med SundAI skal I finde antallet af godkendte tilbud fra sidste måned, timeprisen og tiden pr. tilbud med og uden AI. Del udgifterne til værktøjet op i faste og variable omkostninger. Vi kan beregne, hvor mange tilbud der skal til, uden at I deler kundenavne eller prislister.'
    }
  }
};
