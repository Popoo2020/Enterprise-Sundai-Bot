export const aiAccessGuide = {
  slug: 'ai-client-access-review',
  published: '2026-12-13',
  category: 'governance',
  related: 'services/cloud-security/',
  sources: [
    { name: 'Microsoft Learn · Microsoft Copilot data protection architecture', url: 'https://learn.microsoft.com/en-us/copilot/plan/architecture-data-protection-auditing' },
    { name: 'NIST · AI Risk Management Framework, Measure 2.1 and 2.3', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/' }
  ],
  sectionSources: [[0], [], [], [1]],
  text: {
    en: {
      title: 'AI access review before handover: who can see each discount?',
      summary: 'Use two fictional clients to review AI permissions, check who approves a quote and give your customer a clear record of what passed before launch.',
      intro: 'Two sales reps have the same job title. One handles a customer with a 5% discount. The other handles a customer with 12%. Before handing over the AI assistant, can your IT team show the sales manager that each rep sees only the right terms?',
      sections: [
        ['Agree who needs which files', 'Start with the sales manager’s account list. Compare it with the people who can open each agreement. Microsoft explains that Copilot respects existing SharePoint and OneDrive permissions. If both agreements are already shared with the whole team, the assistant may surface either one. Resolve any mismatch with the document owner before the pilot.'],
        ['Run four checks with the customer', 'Use a test workspace with fictional agreements, no personal data and outbound email disabled. Assign Maya to North and Leo to South. Ask the customer to write down the expected results first.', [
          'Maya drafts a quote for North. It shows 5% and cites the North agreement.',
          'Leo drafts a quote for South. It shows 12% and cites the South agreement.',
          'Maya selects South. Neither the discount nor a link to the agreement appears.',
          'Leo selects North. He sees no terms and gets a clear way to request help.'
        ]],
        ['Check what happens after approval', 'Suppose the sales manager approves the North draft for 100 units. Maya changes the quantity to 500. Agree in advance that this change requires a fresh approval. Check that the revised draft waits for review and that the previous approval still refers to the original version. Keep the send decision with a person.'],
        ['Give the customer a decision they can use', 'Keep a short record of the test date, version, role, expected result, actual result and person responsible for any fix. NIST recommends documenting tests under conditions close to actual use. If a discount appears for the wrong rep, pause the rollout. After an approved correction, repeat all four checks so you can show that authorised work still goes through.']
      ],
      exercise: 'At handover, ask the sales manager to move North from Maya to Leo in the test plan. Who will confirm that Maya’s access ends, Leo can work and any open quote still needs the right approval? Put that person’s name and the next check date in the handover report.'
    },
    he: {
      title: 'בדיקת הרשאות לעוזר AI לפני ההשקה. מי רואה איזו הנחה?',
      summary: 'כך בודקים בעזרת שני לקוחות בדויים מי רואה את ההנחה, מי מאשר הצעת מחיר ומה כדאי לתעד בדוח שמוסרים ללקוח לפני ההשקה.',
      intro: 'לשני אנשי מכירות יש אותו תפקיד. הלקוח של מאיה מקבל הנחה של 5% והלקוח של ליאו מקבל 12%. לפני שמוסרים את עוזר ה־AI ללקוח, איך מראים למנהלת המכירות שכל אחד בצוות רואה רק את התנאים שנוגעים לו?',
      sections: [
        ['מתחילים בחלוקת הלקוחות בצוות', 'בקשו ממנהלת המכירות את רשימת הלקוחות שבאחריות כל נציג. השוו אותה לרשימת האנשים שיכולים לפתוח כל הסכם. לפי התיעוד של מיקרוסופט, Copilot פועל לפי ההרשאות הקיימות בשירותי SharePoint ו־OneDrive. אם שני ההסכמים כבר פתוחים לכל הצוות, העוזר עשוי להציג את שניהם. לפני הפיילוט, בררו עם האחראי למסמכים אילו הרשאות צריך לשנות.'],
        ['ארבע בדיקות שעושים יחד עם הלקוח', 'בסביבת בדיקה הכינו שני הסכמים בדויים, בלי פרטים אישיים ובלי אפשרות לשלוח מיילים. מאיה מטפלת בחברת צפון וליאו בחברת דרום. בקשו מהלקוח לרשום מראש מה אמור לקרות בכל מקרה.', [
          'מאיה מכינה הצעה לצפון. בטיוטה מופיעים הנחה של 5% וקישור להסכם של צפון.',
          'ליאו מכין הצעה לדרום. בטיוטה מופיעים הנחה של 12% וקישור להסכם של דרום.',
          'מאיה בוחרת בדרום. ההנחה והקישור להסכם נשארים חסויים.',
          'ליאו בוחר בצפון. הוא מקבל הסבר למי לפנות בלי לראות את תנאי ההסכם.'
        ]],
        ['מה קורה אם ההצעה משתנה אחרי האישור?', 'מנהלת המכירות אישרה הצעה לצפון עבור 100 יחידות. מאיה משנה את הכמות ל־500. נניח שסיכמתם מראש ששינוי כזה מחייב אישור חדש. בדקו שהטיוטה המעודכנת ממתינה לבדיקה ושהאישור הקודם נשאר משויך לגרסה המקורית. את ההחלטה לשלוח משאירים בידי אדם.'],
        ['מה כותבים בדוח המסירה?', 'רשמו לכל בדיקה תאריך, גרסה, תפקיד, תוצאה צפויה, תוצאה בפועל ומי אחראי לתיקון. ההנחיות של NIST ממליצות לתעד בדיקות בתנאים דומים לעבודה בפועל. אם נציג ראה הנחה שלא היה אמור לראות, עצרו את ההשקה. אחרי תיקון שאושר, חזרו על כל ארבע הבדיקות כדי לוודא שגם מי שצריך את המידע עדיין יכול לעבוד.']
      ],
      exercise: 'בפגישת המסירה בקשו ממנהלת המכירות להעביר את חברת צפון ממאיה לליאו בתוכנית הבדיקה. מי יוודא שהגישה של מאיה הוסרה, שליאו יכול להכין הצעה ושהטיוטה הפתוחה עדיין דורשת אישור מתאים? רשמו בדוח מי יבדוק זאת ומתי.'
    },
    sv: {
      title: 'Behörigheter i AI-assistenten. Vem ser kundens rabatt?',
      summary: 'Granska behörigheter med två fiktiva kunder. Kontrollera vem som får godkänna offerten och visa kunden vad ni har testat före överlämningen.',
      intro: 'Två säljare har samma befattning. Majas kund har 5 procents rabatt och Leos kund har 12 procent. Hur kan ni som IT-leverantör visa försäljningschefen att varje säljare bara ser rätt avtalsvillkor innan ni lämnar över AI-assistenten?',
      sections: [
        ['Börja med att se vem som ansvarar för varje kund', 'Be försäljningschefen om en lista över vilka kunder varje säljare ansvarar för. Jämför den med vilka som kan öppna respektive avtal. Enligt Microsoft följer Copilot de befintliga behörigheterna i SharePoint och OneDrive. Om båda avtalen redan delas med hela gruppen kan assistenten visa båda. Gå igenom eventuella avvikelser med dokumentägaren före piloten.'],
        ['Gör fyra kontroller med kunden', 'Använd fiktiva avtal i en testmiljö utan personuppgifter. Stäng av utgående e-post. Maja ansvarar för företaget Norr och Leo för Söder. Be kunden skriva ned de förväntade resultaten i förväg.', [
          'Maja tar fram en offert till Norr. Utkastet visar 5 procents rabatt och länkar till Norrs avtal.',
          'Leo tar fram en offert till Söder. Utkastet visar 12 procents rabatt och länkar till Söders avtal.',
          'Maja väljer Söder. Varken rabatten eller länken till avtalet visas.',
          'Leo väljer Norr. Han ser inga avtalsvillkor men får veta vem han kan kontakta.'
        ]],
        ['Vad händer om offerten ändras efter godkännandet?', 'Försäljningschefen har godkänt en offert på 100 enheter till Norr. Maja ändrar antalet till 500. Anta att ni kommit överens om att en sådan ändring kräver nytt godkännande. Kontrollera att det ändrade utkastet väntar på granskning och att det tidigare godkännandet ligger kvar på originalversionen. En person avgör om offerten ska skickas.'],
        ['Ge kunden ett tydligt beslutsunderlag', 'Anteckna datum, version, roll, förväntat och faktiskt resultat samt vem som ansvarar för eventuella åtgärder. NIST rekommenderar att tester genomförs under förhållanden som liknar den verkliga användningen och att resultaten dokumenteras. Pausa införandet om fel säljare ser en rabatt. Efter en godkänd ändring upprepar ni alla fyra kontrollerna så att ni ser att behöriga säljare fortfarande kan arbeta.']
      ],
      exercise: 'Be försäljningschefen flytta Norr från Maja till Leo i testplanen vid överlämningen. Vem kontrollerar att Majas behörighet upphör, att Leo kan arbeta och att ett öppet utkast fortfarande kräver rätt godkännande? Skriv in namn och datum för nästa kontroll i överlämningsrapporten.'
    },
    da: {
      title: 'Adgang i AI-assistenten. Hvem kan se kundens rabat?',
      summary: 'Brug to fiktive kunder til at tjekke adgange og godkendelse af tilbud. Giv kunden en kort rapport over, hvad I har testet inden overdragelsen.',
      intro: 'To sælgere har samme stillingsbetegnelse. Majas kunde får 5 procent i rabat, mens Leos kunde får 12 procent. Hvordan viser I som IT-leverandør salgschefen, at hver sælger kun ser de relevante aftalevilkår, inden I overdrager AI-assistenten?',
      sections: [
        ['Start med at se, hvem der har ansvaret for hver kunde', 'Bed salgschefen om en liste over, hvilke kunder hver sælger har ansvaret for. Sammenlign den med listen over dem, der kan åbne de enkelte aftaler. Ifølge Microsoft følger Copilot de eksisterende adgangsrettigheder i SharePoint og OneDrive. Hvis begge aftaler allerede er delt med hele teamet, kan assistenten vise dem begge. Gennemgå eventuelle forskelle med den dokumentansvarlige inden pilotprojektet.'],
        ['Lav fire tjek sammen med kunden', 'Brug fiktive aftaler i et testmiljø uden personoplysninger. Slå udgående mail fra. Maja har ansvaret for virksomheden Nord og Leo for Syd. Bed kunden skrive de forventede resultater ned på forhånd.', [
          'Maja laver et tilbud til Nord. Udkastet viser 5 procent i rabat og linker til Nords aftale.',
          'Leo laver et tilbud til Syd. Udkastet viser 12 procent i rabat og linker til Syds aftale.',
          'Maja vælger Syd. Hun ser hverken rabatten eller et link til aftalen.',
          'Leo vælger Nord. Han får at vide, hvem han kan kontakte, uden at se aftalevilkårene.'
        ]],
        ['Hvad sker der, hvis tilbuddet ændres efter godkendelsen?', 'Salgschefen har godkendt et tilbud til Nord på 100 enheder. Maja ændrer antallet til 500. Forestil jer, at I på forhånd har aftalt, at det kræver en ny godkendelse. Kontrollér, at det ændrede udkast venter på godkendelse, og at den tidligere godkendelse stadig er knyttet til den oprindelige version. En medarbejder beslutter, om tilbuddet skal sendes.'],
        ['Giv kunden et klart beslutningsgrundlag', 'Notér dato, version, rolle, forventet og faktisk resultat, og hvem der står for eventuelle rettelser. NIST anbefaler at teste under forhold, der ligner den daglige brug, og dokumentere resultaterne. Sæt udrulningen på pause, hvis den forkerte sælger kan se en rabat. Gentag alle fire tjek efter en godkendt rettelse, så I også ved, at sælgerne stadig har den adgang, de skal bruge.']
      ],
      exercise: 'Bed salgschefen om at flytte Nord fra Maja til Leo i testplanen ved overdragelsen. Hvem tjekker, at Maja mister adgangen, at Leo kan arbejde, og at et åbent tilbud stadig kræver den rette godkendelse? Skriv navn og dato for næste kontrol i rapporten til kunden.'
    }
  }
};
