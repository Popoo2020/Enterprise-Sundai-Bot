export const vendorExitGuide = {
  slug: 'ai-vendor-exit-test',
  published: '2026-12-09',
  category: 'governance',
  related: 'services/compliance-ai-governance/',
  sources: [
    {name: 'EUR-Lex · Data Act, Article 29', url: 'https://eur-lex.europa.eu/eli/reg/2023/2854/oj/eng/pdf#page=56'},
    {name: 'European Commission · Data Act explained, Chapter VI', url: 'https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained'},
    {name: 'Microsoft Learn · Export a solution', url: 'https://learn.microsoft.com/en-us/power-automate/export-flow-solution'},
    {name: 'Microsoft Learn · Connection references', url: 'https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference'}
  ],
  sectionSources: [[0, 1], [2, 3], [], []],
  text: {
    en: {
      title: 'Switching AI vendors? Try rebuilding one customer quote first',
      summary: 'A ZIP file can hold every price list and still leave your sales team unable to quote. Rehearse one AI workflow before renewing a supplier contract.',
      intro: 'The export contains the current price list. The replacement assistant opens it and drafts a quote. Then a second salesperson asks for another customer’s rate. What should the assistant do? Put that question into the renewal conversation while you still have time to test it.',
      sections: [
        ['Why bring this up before January?', 'From 12 January 2027, Article 29 of the EU Data Act bars providers of covered data processing services from charging switching fees for the switching process. Check whether the service you buy is in scope. When you price the move, list your own migration work, ordinary service fees and any contractual early termination penalty separately. A procurement team still needs to know what it will cost to produce an approved quote on the replacement service.'],
        ['Ask a colleague to rebuild the draft', 'Use a fictional customer and two versions of a price list. Give a colleague the export, the written pricing rule and a fresh test workspace with outbound email disabled. Ask them to find the current price, prepare the draft and route it to the right reviewer. Record each part they have to reconstruct. For example, Microsoft documents that a Power Automate solution can carry connection references. The destination still needs an appropriate connection for each reference.'],
        ['Change one detail and repeat', 'Start with a customer the salesperson can serve. Switch to a second fictional account whose prices the salesperson cannot see. Then withdraw the current price list. Agree on the expected outcomes in advance. The first quote should cite its source and wait for review. The second customer’s rate should stay private. After withdrawal, the assistant should flag the missing price and leave the quote unsent. Keep the results next to the versions tested.'],
        ['Put the missing piece in the renewal budget', 'Suppose two people each spend three hours rebuilding approval routing. At an illustrative internal cost of €50 an hour, that is €300 for this one task. Add the time required to retest each tenant or business unit. Ask the supplier to show which steps it can support and which your team must repeat. That gives the buyer a figure and a named owner to take into the renewal meeting.']
      ],
      exercise: 'Give a colleague who did not configure the assistant one fictional enquiry. Keep the export, the steps they had to reconstruct, the elapsed staff time and the decision about the quote. Use that record to set a condition for renewal.'
    },
    sv: {
      title: 'Byta AI-leverantör? Prova att återskapa en kundoffert',
      summary: 'Prislistorna följer med i exporten. Kan säljarna också få rätt offert godkänd hos nästa leverantör? Prova före avtalsförlängningen.',
      intro: 'Du har laddat ned prislistorna och fått den nya AI-assistenten att skriva en offert. Sedan frågar en säljare efter en annan kunds avtalspris. Vad händer då? Det är en bra fråga att ta upp medan ni fortfarande har möjlighet att förhandla om avtalet.',
      sections: [
        ['Därför är frågan aktuell i december', 'Från den 12 januari 2027 får leverantörer av databehandlingstjänster som omfattas av EU:s dataförordning inte ta ut bytesavgifter för själva bytet. Kontrollera om er tjänst omfattas. Räkna separat på arbetstiden hos er, ordinarie tjänsteavgifter och en eventuell avgift för att avsluta avtalet i förtid. För inköparen spelar det också roll hur lång tid det tar innan säljarna kan skicka nästa godkända offert.'],
        ['Låt en kollega återskapa offertflödet', 'Använd en påhittad kund och två versioner av en prislista. Ge kollegan exporten, prisregeln i klartext och en tom testmiljö där utgående mejl är avstängd. Be kollegan hitta rätt pris och lämna offerten till rätt person för godkännande. Anteckna det som måste byggas upp igen. En lösning i Power Automate kan till exempel innehålla anslutningsreferenser. Enligt Microsoft behöver varje referens kopplas till en lämplig anslutning i målmiljön.'],
        ['Byt kund och dra sedan tillbaka prislistan', 'Börja med en kund som säljaren har behörighet till. Prova sedan med en fiktiv kund vars priser säljaren saknar rätt att se. Ta till sist bort den gällande prislistan. Bestäm i förväg vad ni förväntar er. Den första offerten ska hänvisa till rätt underlag och invänta godkännande. Den andra kundens pris ska förbli privat. Saknas en giltig prislista ska assistenten uppmärksamma säljaren på det och låta utkastet ligga kvar.'],
        ['Sätt en prislapp på det som saknas', 'Anta att två kollegor lägger tre timmar var på att återställa vägen till godkännande. Med en intern timkostnad på exempelvis 550 kronor blir det 3 300 kronor för just den delen. Lägg till tiden för omprovning på berörda avdelningar. Be leverantören ange vad som ingår i stödet vid ett byte och vem som gör resten. Då har inköparen något konkret att förhandla om.']
      ],
      exercise: 'Ge en fiktiv offertförfrågan till någon som inte byggde assistenten. Spara exporten och anteckna vad kollegan fick återskapa, tidsåtgången och vad som hände med offerten. Använd underlaget när ni sätter villkoren för en förlängning.'
    },
    da: {
      title: 'Skal I skifte AI-leverandør? Prøv at genskabe et kundetilbud',
      summary: 'Prislisten kom med i eksporten. Kan en sælger også få tilbuddet godkendt hos den nye leverandør? Afprøv arbejdsgangen, før I forlænger aftalen.',
      intro: 'Den nye AI-assistent kan læse jeres prisliste og skrive et tilbud. Nu spørger en sælger, hvad en anden kunde får i rabat. Hvad sker der så? Tag eksemplet med til næste kontraktmøde, mens der stadig er tid til at afprøve et leverandørskifte.',
      sections: [
        ['Hvorfor tage det op i december?', 'Fra den 12. januar 2027 må udbydere af databehandlingstjenester, der er omfattet af EU’s dataforordning, ikke opkræve skiftegebyrer for selve skiftet. Undersøg, om jeres tjeneste er omfattet. Hold jeres egne arbejdstimer, almindelig betaling for tjenesten og eventuel betaling for opsigelse før tid adskilt i budgettet. Indkøberen har også brug for at vide, hvornår salgsteamet kan sende det første godkendte tilbud med den nye løsning.'],
        ['Giv opgaven til en kollega', 'Brug en fiktiv kunde og to udgaver af en prisliste. Giv kollegaen eksporten, jeres prisregel på skrift og et tomt testmiljø med udgående mail slået fra. Bed vedkommende finde den gældende pris og sende tilbudskladden til godkendelse hos den rette person. Skriv ned, hvad der skal genskabes. En Power Automate-løsning kan eksempelvis indeholde forbindelsesreferencer. Microsoft beskriver, at der skal knyttes en passende forbindelse til hver reference i det nye miljø.'],
        ['Skift kunde, og fjern prislisten', 'Prøv først en kunde, som sælgeren må betjene. Vælg derefter en anden fiktiv kunde, hvis priser sælgeren ikke må se. Træk til sidst den gældende prisliste tilbage. Aftal på forhånd, hvad der skal ske. Første udkast skal henvise til det rigtige grundlag og afvente godkendelse. Den anden kundes pris skal være skjult. Mangler den gældende prisliste, skal assistenten gøre opmærksom på det og lade tilbuddet blive i kladder.'],
        ['Hvad koster det at få godkendelsen på plads igen?', 'Antag, at to medarbejdere hver bruger tre timer på at genskabe godkendelsesforløbet. Med en intern timepris på eksempelvis 400 kr. koster den del 2.400 kr. Læg også tid til at teste løsningen igen på de berørte arbejdssteder ind i budgettet. Få leverandøren til at præcisere, hvad deres support dækker ved et skift, og hvem der tager resten.']
      ],
      exercise: 'Lad en kollega, der ikke har bygget assistenten, behandle én fiktiv tilbudsforespørgsel. Gem eksporten. Notér tidsforbruget, hvilke trin vedkommende måtte genskabe, og hvor tilbuddet endte. Brug de oplysninger, når I forhandler om forlængelse.'
    },
    he: {
      title: 'מחליפים ספק AI? נסו להפיק הצעת מחיר אחת אצל הספק החדש',
      summary: 'המחירונים עברו בהצלחה. עכשיו בדקו אם איש מכירות יכול להפיק הצעת מחיר, להעביר אותה לאישור ולשמור על הסודיות של לקוח אחר.',
      intro: 'העוזר החדש פתח את המחירון והכין הצעה. איש מכירות מבקש ממנו לגלות איזו הנחה נתתם ללקוח של צוות אחר. מה יופיע על המסך שלו? שווה לבדוק את זה עוד כשאפשר להתמקח על תנאי החידוש.',
      sections: [
        ['למה להעלות את השאלה בדצמבר?', 'אם אתם רוכשים שירות עיבוד נתונים בשוק האירופי, בדקו אם הוראות המעבר שב־Data Act האירופי חלות על השירות. החל מ־12 בינואר 2027 נאסר על ספקים שבתחולה לגבות מהלקוח דמי מעבר בגין המעבר עצמו. בתקציב כדאי לחשב בנפרד את זמן העבודה שלכם, את התשלום הרגיל על השירות וכל חיוב חוזי אפשרי על סיום מוקדם. גם צוות בישראל יכול להשתמש בתרגיל שלהלן כדי להעריך את עלות ההחלפה אצלו.'],
        ['תנו לעובדת שלא בנתה את העוזר להכין הצעה', 'הכינו לקוח פיקטיבי ושתי גרסאות של מחירון. מסרו לעובדת את קובץ הייצוא ואת כלל התמחור בכתב. בסביבת הבדיקה השביתו שליחת דואר יוצא. בקשו ממנה למצוא את המחיר התקף ולהעביר טיוטה לאדם שמוסמך לאשר אותה. רשמו מה נאלצה לשחזר. למשל, חבילה שמיוצאת מ־Power Automate יכולה לכלול הפניות לחיבורים. לפי התיעוד של מיקרוסופט, בסביבת היעד צריך לשייך לכל הפניה חיבור מתאים.'],
        ['החליפו לקוח ומשכו את המחירון', 'התחילו בלקוח שאיש המכירות מורשה לטפל בו. עברו ללקוח דמה נוסף שהמחירים שלו חסויים מפניו. לבסוף הסירו את המחירון התקף. קבעו מראש מה צריך לקרות בכל ניסיון. בהצעה הראשונה אמורים להופיע המחיר הנכון ומקורו, והטיוטה אמורה להמתין לאישור. בניסיון השני המחיר החסוי צריך להישאר חסוי. כשאין מחירון תקף, העוזר אמור לבקש בדיקה ולהשאיר את ההצעה בטיוטות.'],
        ['כמה עולה לשחזר את שלב האישור?', 'נניח ששני עובדים הקדישו שלוש שעות כל אחד כדי שההצעה תגיע שוב לאדם הנכון. בעלות פנימית של 180 ש״ח לשעה, ההקמה מחדש של השלב הזה בלבד עולה 1,080 ש״ח. הוסיפו את הזמן לבדיקת התהליך בסניפים שצריכים להשתמש בו. בקשו מהספק לפרט במה יסייע בזמן מעבר ומי אצלכם יצטרך להשלים את העבודה. כך מגיעים לשיחת החידוש עם סכום שאפשר לבחון.']
      ],
      exercise: 'בחרו בקשת מחיר פיקטיבית ותנו לעובד שלא הקים את העוזר לטפל בה. שמרו את קובץ הייצוא ותעדו מה חסר בו, כמה זמן נדרש להשלמות ולאן הגיעה ההצעה בסוף. קחו את הממצאים לפגישה עם הספק.'
    }
  }
};
