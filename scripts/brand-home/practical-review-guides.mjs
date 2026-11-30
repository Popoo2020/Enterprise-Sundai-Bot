export const practicalReviewGuides = [
  {
    "slug": "invoice-ocr-validation",
    "category": "work",
    "related": "services/secure-ai-automation/",
    "published": "2026-11-30",
    "sources": [
      {
        "name": "European Commission: What is eInvoicing?",
        "url": "https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108851/What+is+eInvoicing"
      },
      {
        "name": "Microsoft Learn: Azure AI Document Intelligence, invoice fields",
        "url": "https://learn.microsoft.com/en-us/connectors/formrecognizer/#invoicefields"
      }
    ],
    "sectionSources": [
      [
        0,
        1
      ],
      [],
      []
    ],
    "text": {
      "en": {
        "title": "Invoice OCR: three checks before you post a supplier invoice",
        "summary": "How to check an invoice OCR draft against a PDF, catch duplicate bills and handle a credit note before anything reaches your ledger.",
        "intro": "A supplier sends a PDF invoice on Monday and forwards it again on Thursday with a friendlier subject line. Your invoice reader gets every digit right both times. You still only bought the goods once. If you're trying AI invoice processing in a small business, this is a better first test than asking whether the software can read a tidy invoice.",
        "sections": [
          [
            "Start with what the supplier actually sent",
            [
              "Ask your bookkeeper to show you one invoice as it arrives. A scan or a plain PDF can go through optical character recognition (OCR) and field extraction. If your accounting system already receives a structured e-invoice, import its data directly. The European Commission distinguishes this machine-readable format from a PDF containing only an image or unstructured text. Both routes still need a duplicate check.",
              "For the PDF route, keep the original beside the proposed entry. Show the supplier, invoice number, document type, currency and total. Some services return both the printed text and the number they inferred. Seeing both makes an unexpected decimal shift much easier to explain."
            ]
          ],
          [
            "Give the reader three documents to sort out",
            [
              "Try a fictional invoice numbered 1847. The supplier prints two cartons at EUR 500 each, EUR 200 in tax and a total of “1.200,00 EUR”. Your EUR ledger should receive 1200.00. If the reader proposes 1.20, park the entry. The line amounts and tax provide an independent way to check the total.",
              "Next, forward the same invoice under a different filename. Match the supplier and invoice number against existing entries, then compare the amount and currency. Finally, add a credit note for EUR 120 which refers to invoice 1847. The reference links the two documents. Record the credit under its own number and check that it reduces the amount owed to EUR 1,080."
            ]
          ],
          [
            "Decide what the bookkeeper sees when a check fails",
            [
              "A message that says “possible duplicate” should open the earlier entry and both source files. Give the reviewer room to record why they linked, corrected or released an item. Keep payment approval with the person already responsible for it.",
              "For the first batch, have the bookkeeper verify every draft and tally duplicate entries that slipped through, credits with the wrong sign and time spent resolving exceptions. Those figures tell you where a small rule change would save work next month."
            ]
          ]
        ],
        "exercise": "Make two copies of a fictional invoice and change the filename on one. Add a partial credit note. Before you enable posting, ask the bookkeeper to show you the one purchase and the credit in the draft ledger."
      },
      "he": {
        "title": "קליטת חשבוניות ספקים עם OCR: שלוש בדיקות לפני הרישום",
        "summary": "כך תבדקו אם מערכת לקליטת חשבוניות קוראת נכון סכומים, מזהה חשבונית כפולה ומשייכת זיכוי לחשבונית המקורית לפני הרישום בהנהלת החשבונות.",
        "intro": "ביום שני הספק שלח חשבונית במייל. ביום חמישי הוא שלח אותה שוב, הפעם עם הכותרת ״רק מוודא שקיבלתם״. המערכת קראה כל ספרה נכון, ועכשיו מחכות לאישור שתי טיוטות על אותה קנייה. זו בדיקת פתיחה טובה לעסק קטן ששוקל לעבור לקליטת חשבוניות אוטומטית. אפשר לערוך אותה גם בלי לחבר את הכלי למערכת הנהלת החשבונות.",
        "sections": [
          [
            "איזה קובץ מגיע מהספק?",
            [
              "בקשו ממנהלת החשבונות להראות לכם איך מגיע מסמך טיפוסי. אם זה צילום או קובץ PDF רגיל, אפשר להשתמש בזיהוי תווים אופטי (OCR) ולחלץ מהטקסט את השדות הדרושים. אם מערכת הנהלת החשבונות כבר מקבלת חשבונית אלקטרונית במבנה נתונים מוסכם, אפשר לייבא את השדות ישירות. הנציבות האירופית מסבירה את ההבדל הזה בהגדרה שלה לחשבונית אלקטרונית מובנית. בשני המקרים עדיין צריך לבדוק אם המסמך כבר נרשם.",
              "הציגו לצד הטיוטה את המקור ואת שם הספק, מספר המסמך, סוג המסמך, המטבע והסכום. כשאפשר, כדאי להציג גם את הסכום בדיוק כפי שנכתב וגם את הערך המספרי שהמערכת מתכוונת להעביר הלאה."
            ]
          ],
          [
            "חשבונית אחת, העתק אחד וזיכוי",
            [
              "קחו חשבונית פיקטיבית מספק אירופי שמספרה 1847. יש בה שני ארגזים במחיר 500 אירו לארגז, מס בסך 200 אירו וסכום כולל שהספק כתב כך: 1.200,00 EUR. הערך הנכון הוא 1,200 אירו. אם בטיוטה מופיע 1.20, עצרו את הרישום ובדקו בעזרת שורות הפריטים והמס היכן התחלפו הנקודה והפסיק.",
              "עכשיו שלחו שוב את אותה חשבונית בשם קובץ אחר. חפשו במסמכים שנקלטו את אותו הספק ואת מספר החשבונית, והשוו גם מטבע וסכום. לבסוף הוסיפו זיכוי על סך 120 אירו שמפנה לחשבונית 1847. לזיכוי יש מספר מסמך משלו. אחרי רישום הזיכוי, יתרת החוב לספק בדוגמה צריכה לרדת ל-1,080 אירו."
            ]
          ],
          [
            "מה רואים כשמשהו נעצר?",
            [
              "לחיצה על ״חשד לכפילות״ צריכה לפתוח את הרישום הקודם ואת שני המסמכים להשוואה. השאירו מקום להערה קצרה שמסבירה למה הטיוטה אושרה, תוקנה או קושרה לרישום קיים. אישור התשלום נשאר באחריות מי שמטפל בו היום. שמרו גם את הערך שהוצע בתחילה כדי שיהיה אפשר לחזור אליו.",
              "בהרצה הראשונה בקשו מהנהלת החשבונות לעבור על כל הטיוטות ולספור בנפרד כפילויות שחמקו וזיכויים שהגדילו בטעות את החוב. רשמו גם כמה דקות הושקעו בבירור כל חריגה. כך תוכלו לבחור איזו בדיקה לשפר לפני שמגדילים את מספר החשבוניות."
            ]
          ]
        ],
        "exercise": "הכינו שני עותקים של חשבונית לדוגמה ושנו את שם הקובץ של אחד מהם. הוסיפו זיכוי חלקי. לפני שמאפשרים רישום אוטומטי, בקשו לראות בטיוטת הכרטסת קנייה אחת ואת הזיכוי המשויך אליה."
      },
      "sv": {
        "title": "Fakturatolkning med AI: tre kontroller före bokföring",
        "summary": "Prova fakturatolkning med en leverantörsfaktura, en kopia och en kreditfaktura. Så hittar du decimalfel och dubbletter innan du bokför.",
        "intro": "På måndagen mejlar leverantören en faktura som PDF. På torsdagen kommer samma bilaga igen, nu med ämnesraden ”Har ni fått den här?”. Fakturatolkningen läser varenda siffra rätt båda gångerna. Ändå ligger det två förslag till bokföring för ett enda inköp. Börja gärna där när du provar AI för leverantörsfakturor i ett litet företag.",
        "sections": [
          [
            "Ta reda på vilket underlag som kommer in",
            [
              "Be den som sköter bokföringen att visa en faktura precis som den kom från leverantören. För en skannad faktura eller en vanlig PDF kan programmet läsa texten med optisk teckenigenkänning (OCR) och plocka ut fakturauppgifterna. Tar ekonomisystemet redan emot en strukturerad e-faktura kan det läsa in uppgifterna direkt. EU-kommissionen beskriver skillnaden mellan det maskinläsbara formatet och en PDF med en bild eller ostrukturerad text. Båda behöver en dubblettkontroll.",
              "Visa originalet bredvid bokföringsförslaget, med leverantör, fakturanummer, dokumenttyp, valuta och belopp. Om verktyget lämnar ut både den tryckta texten och det tolkade talet, visa båda. Då går det att följa vad som hände med decimaltecknet."
            ]
          ],
          [
            "Prova en faktura, en kopia och en kreditfaktura",
            [
              "Använd en påhittad faktura med nummer 1847. Den innehåller två kartonger à 500 euro, ett skattebelopp på 200 euro och totalsumman ”1.200,00 EUR”. I bokföringen ska det bli 1 200 euro. Föreslår programmet 1,20 euro får posten vänta medan någon räknar ihop raderna och skatten.",
              "Skicka sedan in samma PDF med ett nytt filnamn. Sök på leverantören och fakturanumret bland redan registrerade fakturor och jämför valuta och belopp. Lägg till sist in en kreditfaktura på 120 euro med hänvisning till faktura 1847. Registrera krediten med dess eget dokumentnummer och kontrollera att skulden till leverantören minskar till 1 080 euro."
            ]
          ],
          [
            "Ge den som granskar något att gå på",
            [
              "Från en markering om möjlig dubblett bör det gå att öppna den tidigare posten och båda underlagen. Lämna utrymme för en kort anteckning om varför posten rättades, godkändes eller kopplades till en befintlig faktura. Låt betalningen gå genom företagets vanliga attest.",
              "Granska samtliga förslag i första omgången. Räkna hur många dubbletter som passerade och hur många kreditfakturor som fick fel tecken. Anteckna också tiden det tog att reda ut avvikelserna. Då ser ni vilken kontroll som är värd att förbättra inför nästa månad."
            ]
          ]
        ],
        "exercise": "Spara två kopior av en påhittad faktura under olika filnamn och lägg till en delkreditering. Be den som sköter bokföringen visa de två poster som ska återstå i utkastet: ett inköp och en kredit."
      },
      "da": {
        "title": "Fakturascanning med OCR: tre tjek før bogføring",
        "summary": "Test automatisk fakturaaflæsning med en faktura, en dublet og en kreditnota. Fang decimalfejl og dobbeltregistreringer, før du bogfører.",
        "intro": "Leverandøren sender en faktura som PDF om mandagen. Torsdag kommer den igen, denne gang med emnelinjen »Har I fået min mail?«. Programmet læser alle cifrene rigtigt begge gange. Nu ligger der to kladder i bogføringen for ét indkøb. Det er en god første prøve, hvis din virksomhed overvejer at bruge AI til at aflæse leverandørfakturaer.",
        "sections": [
          [
            "Hvad sender leverandøren egentlig?",
            [
              "Bed bogholderen vise en faktura, sådan som den kommer ind. Ved en scanning eller en almindelig PDF kan optisk tegngenkendelse (OCR) og efterfølgende dataudtræk læse teksten og finde fakturafelterne. Hvis økonomisystemet allerede modtager en struktureret e-faktura, kan det indlæse felterne direkte. Europa-Kommissionen skelner mellem det maskinlæsbare format og en PDF med et billede eller ustruktureret tekst. I begge tilfælde er der brug for et dublettjek.",
              "Vis originalen ved siden af kladden sammen med leverandør, fakturanummer, dokumenttype, valuta og beløb. Nogle værktøjer kan både vise teksten præcis som på bilaget og tallet, som ender i økonomisystemet. Det gør det lettere at opdage et komma, der er blevet flyttet."
            ]
          ],
          [
            "Prøv med en faktura, en kopi og en kreditnota",
            [
              "Lav en fiktiv faktura med nummer 1847. Den indeholder to kasser à 500 euro, et afgiftsbeløb på 200 euro og totalen »1.200,00 EUR«. Der skal stå 1.200 euro i kladden. Foreslår systemet 1,20 euro, så sæt kladden på hold. Læg varelinjerne og afgiften sammen for at finde det rigtige beløb.",
              "Send så samme faktura ind med et nyt filnavn. Find leverandøren og fakturanummeret blandt registrerede bilag, og sammenlign beløb og valuta. Tilføj til sidst en kreditnota på 120 euro, der henviser til faktura 1847. Registrer kreditnotaen under dens eget nummer, og kontrollér, at gælden til leverandøren falder til 1.080 euro."
            ]
          ],
          [
            "Hvad skal bogholderen kunne se ved en fejl?",
            [
              "En advarsel om en mulig dublet bør føre direkte til den tidligere postering og begge bilag. Giv plads til en kort bemærkning om, hvorfor kladden blev rettet, godkendt eller knyttet til en eksisterende faktura. Lad betalingen følge virksomhedens sædvanlige godkendelse.",
              "Gennemgå alle kladderne i første omgang. Tæl oversete dubletter og kreditnotaer, der fejlagtigt øgede gælden. Skriv også ned, hvor lang tid afvigelserne tog at afklare. Så har I noget konkret at vælge næste forbedring ud fra."
            ]
          ]
        ],
        "exercise": "Gem den samme prøvefaktura under to filnavne, og tilføj en delvis kreditnota. Bed bogholderen vise de to poster, der skal være tilbage i kladden: ét køb og én kreditering."
      }
    }
  },
  {
    "slug": "ai-meeting-notes-teams-zoom",
    "category": "governance",
    "related": "services/compliance-ai-governance/",
    "published": "2026-11-30",
    "sources": [
      {
        "name": "Microsoft Support: Edit or delete a meeting transcript in Microsoft Teams",
        "url": "https://support.microsoft.com/en-us/teams/meetings/edit-or-delete-a-meeting-transcript-in-microsoft-teams"
      },
      {
        "name": "Zoom Support: Using Meeting Summary with AI",
        "url": "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0058013"
      }
    ],
    "sectionSources": [
      [
        0,
        1
      ],
      [],
      [],
      []
    ],
    "text": {
      "en": {
        "title": "AI meeting notes in Teams and Zoom: did anyone agree to Friday?",
        "summary": "How to check an AI meeting summary for promises, names and deadlines, choose who gets it, and keep a decision log when you don’t need a transcript.",
        "intro": "“I can check by Friday” and “We can deliver on Friday” mean very different things to a customer. They can look remarkably alike in a tidy set of AI meeting notes. Before your next project call, give one person the job of checking what the team actually agreed to and deciding which version the customer should see.",
        "sections": [
          [
            "Agree on the record before the call",
            [
              "A ten-minute scheduling call may only need a date and a name. For a longer discussion, ask whether anyone will need to revisit the exact wording. If you plan to transcribe it, tell participants what you will capture, who will see it and how to ask for a correction. Give people a way to contribute in writing, including anyone joining by phone or sharing a room microphone.",
              "Check the sharing settings while you still have time to change them. Zoom can send a summary automatically if the host enables sharing. In Teams, organisers can manage permissions for transcripts, subject to their organisation’s settings. Try the configuration on an internal call before using it with a customer."
            ]
          ],
          [
            "Read the verbs, then check the names",
            [
              "Suppose a supplier says, “I can ask the warehouse on Friday whether the blue units are available.” The draft reads, “Supplier will deliver blue units on Friday.” A project manager who copies that into a customer email has just promised a delivery nobody approved.",
              "A usable entry would read, “Stock check pending. Supplier will ask the warehouse on Friday and confirm availability. Delivery date still open.” Ask the supplier to confirm that wording. Look for the same jump anywhere the summary mentions money, a deadline or someone’s responsibility. Check the chat as well: someone may have corrected a quantity there while another person was speaking."
            ]
          ],
          [
            "Share the decision people need",
            [
              "Have the meeting owner release the checked version and give attendees a simple route to flag an error. Decide separately who needs the transcript and when to review or delete it under your organisation’s retention policy. Remember that a recipient may already have saved or forwarded an emailed summary."
            ]
          ],
          [
            "A four-line alternative to recording",
            [
              "Open a shared note with four headings: decision, owner, due date and open question. Fill it in during the last two minutes and read it aloud. Leave any unconfirmed detail marked “open”. The person who missed the call can see exactly what to do next, and the supplier can correct the wording before the customer sees it."
            ]
          ]
        ],
        "exercise": "Read a colleague the sentence about Friday’s stock check. Each of you writes one line for the customer. Compare the verb, the person responsible and the date. Which details still need confirmation?"
      },
      "he": {
        "title": "סיכום פגישות עם AI ב-Teams וב-Zoom: מה באמת הובטח ללקוח?",
        "summary": "איך בודקים אם סיכום פגישה אוטומטי שיבש הבטחה, שם או תאריך, למי כדאי לשלוח אותו ואיך לתעד החלטות גם בלי הקלטה.",
        "intro": "״אבדוק עד יום שישי״ ו״נספק עד יום שישי״ נשמעים אחרת לגמרי ללקוח שמחכה למשלוח. בסיכום פגישה שכתבה בינה מלאכותית קל לפספס את ההבדל, במיוחד כשהמשפט מופיע ברשימת משימות מסודרת. כדאי לבחור מראש אדם אחד שיעבור על הטיוטה, יבדוק מה באמת הוסכם ויחליט איזה נוסח אפשר להעביר ללקוח.",
        "sections": [
          [
            "מה צריך לתעד, ומי יקרא את זה?",
            [
              "משיחת תיאום של עשר דקות אולי צריך לשמור רק תאריך ושם. בשיחה מורכבת יותר, כדאי לשאול מי יצטרך לחזור לניסוח המדויק. אם מתכוונים להפעיל תמלול, ספרו למשתתפים מה יישמר, למי תהיה גישה ואיך יוכלו לבקש תיקון. השאירו גם אפשרות לכתוב בצ׳אט או לשלוח הערה אחרי הפגישה. זה חשוב במיוחד כשכמה אנשים יושבים סביב מיקרופון אחד.",
              "בדקו את הגדרות השיתוף עוד לפני הפגישה. Zoom יכולה לשלוח את הסיכום אוטומטית אם המארח הפעיל שיתוף. ב-Teams אפשר לנהל את הרשאות הגישה לתמליל בהתאם להגדרות הארגון. שווה לנסות את ההגדרה בשיחה פנימית ולראות מי קיבל מה בפועל."
            ]
          ],
          [
            "איזו פעולה באמת סוכמה?",
            [
              "נניח שספק אמר בשיחה: ״ביום שישי אוכל לברר במחסן אם הדגם הכחול במלאי״. בטיוטה מופיע המשפט ״הספק יספק את הדגם הכחול ביום שישי״. אם מנהלת הפרויקט תעתיק אותו למייל, הלקוח עלול להתחייב למועד הזה גם מול הלקוחות שלו.",
              "נוסח שאפשר להחזיר לספק לאישור הוא ״הספק יבדוק ביום שישי אם הדגם הכחול במלאי ויעדכן אותנו. מועד האספקה עדיין פתוח״. בדקו באותה צורה כל משפט שמייחס למישהו אחריות, סכום או מועד. כדאי לעבור גם על הצ׳אט: ייתכן שמישהי תיקנה בו את הכמות בזמן שאדם אחר דיבר."
            ]
          ],
          [
            "למי נחוץ התמליל המלא?",
            [
              "מי שנבחר לעבור על הסיכום שולח את הגרסה הבדוקה ומציין למי פונים אם נפלה טעות. החליטו בנפרד למי דרוש התמליל הגולמי ומתי לבדוק אם עדיין צריך לשמור אותו, בהתאם למדיניות הארגון. זכרו שמי שקיבל סיכום במייל יכול היה כבר לשמור עותק או להעביר אותו הלאה."
            ]
          ],
          [
            "אפשר לסיים גם בלי להקליט",
            [
              "פתחו מסמך משותף ובו ארבע שורות: מה הוחלט, מי אחראי, עד מתי ומה עדיין פתוח. הקדישו את שתי הדקות האחרונות למילוי השורות ולהקראה שלהן. השאירו סימן שאלה ליד פרטים שעוד מחכים לאישור. כך גם מי שהחמיץ את השיחה ידע מה הצעד הבא ולמי לפנות, והספק יוכל לתקן את הנוסח לפני שיגיע ללקוח."
            ]
          ]
        ],
        "exercise": "קראו לעמית את המשפט על בדיקת המלאי ביום שישי. נסחו בנפרד שורה אחת לעדכון הלקוח והשוו בין הפועל, האחראי והתאריך בכל גרסה. מה עדיין דורש אישור מהספק?"
      },
      "sv": {
        "title": "AI-anteckningar i Teams och Zoom: lovade någon leverans på fredag?",
        "summary": "Så granskar du namn, löften och datum i en AI-genererad mötessammanfattning, styr vem som får den och dokumenterar beslut utan inspelning.",
        "intro": "”Jag kan kolla på fredag” är en sak. ”Vi levererar på fredag” är ett löfte som kunden kan ha hunnit föra vidare innan någon upptäcker felet. I välskrivna mötesanteckningar är det lätt att läsa förbi skillnaden. Utse någon som granskar vad ni faktiskt kom överens om och avgör vilken version kunden ska få.",
        "sections": [
          [
            "Bestäm vad ni behöver ha kvar",
            [
              "Efter ett kort avstämningsmöte kanske det räcker att anteckna ett datum och ett namn. Inför en längre diskussion kan ni fråga om någon behöver kunna gå tillbaka till den exakta ordalydelsen. Om ni tänker transkribera mötet, berätta vad ni sparar, vem som får läsa och hur deltagarna kan be om en rättelse. Ge även den som ringer in eller delar mikrofon med en kollega möjlighet att lämna en skriftlig kommentar.",
              "Kontrollera delningen innan kunden kopplar upp sig. Zoom kan skicka ut sammanfattningen automatiskt om mötesvärden har aktiverat delning. I Teams kan organisatören hantera åtkomsten till transkriptionen inom ramen för organisationens inställningar. Prova gärna på ett internt möte och se vad som faktiskt hamnar i inkorgen."
            ]
          ],
          [
            "Kontrollera verbet och vem som ska göra jobbet",
            [
              "Anta att en leverantör säger: ”På fredag kan jag fråga lagret om de blå finns kvar.” I utkastet står det: ”Leverantören levererar de blå på fredag.” Kopierar projektledaren den raden till ett kundmejl har företaget plötsligt lämnat ett leveransbesked.",
              "Ett bättre underlag att stämma av med leverantören är: ”Leverantören frågar lagret på fredag och återkommer med besked om lagersaldot för den blå modellen. Leveransdatum är öppet.” Granska andra meningar om pengar, tidsfrister och ansvar på samma sätt. Läs också möteschatten. Någon kan ha rättat en beställd mängd där medan en kollega pratade."
            ]
          ],
          [
            "Välj vilka som behöver hela utskriften",
            [
              "Låt den som granskat anteckningarna skicka den färdiga versionen och tala om vart deltagarna kan vända sig om de hittar ett fel. Bestäm separat vem som behöver transkriptionen och när ni ska pröva om den ska sparas eller raderas enligt era rutiner. En sammanfattning som skickats med e-post kan redan ha sparats eller vidarebefordrats."
            ]
          ],
          [
            "Fyra rader när ni kan avstå från inspelning",
            [
              "Skriv fyra rubriker i en gemensam anteckning: beslut, ansvarig, klart senast och öppen fråga. Fyll i dem tillsammans under mötets sista två minuter och läs upp vad det står. Låt obekräftade uppgifter stå som öppna. Då kan den som missade mötet ta vid och leverantören hinner rätta ett missförstånd innan det når kunden."
            ]
          ]
        ],
        "exercise": "Läs upp meningen om fredagens lagerkontroll för en kollega. Skriv varsin rad till kunden och jämför verb, ansvarig och datum. Vilka uppgifter måste leverantören fortfarande bekräfta?"
      },
      "da": {
        "title": "AI-referater i Teams og Zoom: Lovede nogen levering på fredag?",
        "summary": "Sådan gennemgår du løfter, navne og frister i et automatisk mødereferat, vælger modtagere og fastholder beslutninger uden at optage mødet.",
        "intro": "»Jeg kan undersøge det på fredag« og »Vi leverer på fredag« giver kunden to vidt forskellige forventninger. I et velformuleret AI-referat kan man sagtens overse forskellen. Aftal inden næste kundemøde, hvem der tjekker, hvad I faktisk blev enige om, og afgør, hvilken version kunden skal have.",
        "sections": [
          [
            "Hvad skal I kunne slå op bagefter?",
            [
              "Efter et kort planlægningsmøde har I måske kun brug for et navn og en dato. Ved en længere drøftelse kan der være en god grund til at gemme den præcise ordlyd. Hvis I vil bruge transskription, så fortæl deltagerne, hvad I gemmer, hvem der kan læse med, og hvordan de kan få rettet en fejl. Giv også plads til skriftlige bemærkninger fra dem, der ringer ind eller deler mikrofon i mødelokalet.",
              "Tjek indstillingerne for deling før mødet. Zoom kan sende et referat ud automatisk, hvis værten har slået deling til. I Teams kan mødearrangøren styre adgangen til transskriptionen inden for de rammer, organisationen har valgt. Prøv opsætningen på et internt møde, og se, hvad der lander i indbakken."
            ]
          ],
          [
            "Se på udsagnsordet og den ansvarlige",
            [
              "Forestil dig en leverandør, der siger: »På fredag kan jeg spørge lageret, om vi har de blå på hylden.« I udkastet står der: »Leverandøren leverer de blå på fredag.« Hvis projektlederen kopierer den linje ind i en mail til kunden, har virksomheden pludselig lovet en leveringsdato.",
              "Send i stedet denne formulering til leverandøren til bekræftelse: »Leverandøren spørger lageret på fredag og vender tilbage om de blå. Leveringsdatoen er stadig åben.« Gennemgå andre sætninger om penge, frister og ansvar på samme måde. Tjek også mødechatten. En deltager kan have rettet et antal dér, mens en kollega talte."
            ]
          ],
          [
            "Afgør, hvem der skal have hvad",
            [
              "Lad den, der har gennemgået aftalerne, sende det endelige referat og fortælle, hvor deltagerne kan melde en fejl. Beslut særskilt, hvem der har brug for hele transskriptionen, og hvornår I efter jeres egne retningslinjer skal vurdere, om den stadig skal gemmes. Et referat sendt som mail kan allerede være gemt eller videresendt."
            ]
          ],
          [
            "Fire linjer kan være nok",
            [
              "Skriv fire overskrifter i et fælles dokument: beslutning, ansvarlig, frist og åbent spørgsmål. Udfyld dem i mødets sidste to minutter, og læs aftalerne højt. Lad ubekræftede detaljer stå åbne. Så kan den kollega, der gik glip af mødet, se næste skridt, og leverandøren kan nå at rette ordlyden, inden kunden får referatet."
            ]
          ]
        ],
        "exercise": "Læs sætningen om fredagens lagertjek højt for en kollega. Skriv hver jeres linje til kunden. Sammenlign udsagnsord, ansvarlig og dato. Hvad mangler leverandøren stadig at bekræfte?"
      }
    }
  },
  {
    "slug": "ai-alt-text-product-images",
    "category": "work",
    "related": "services/shopify-first-order/",
    "published": "2026-11-30",
    "sources": [
      {
        "name": "W3C Web Accessibility Initiative: An alt Decision Tree",
        "url": "https://www.w3.org/WAI/tutorials/images/decision-tree/"
      },
      {
        "name": "Shopify Help Center: Adding alt text to media",
        "url": "https://help.shopify.com/en/manual/products/product-media/add-alt-text"
      },
      {
        "name": "Google Search Central: Google image SEO best practices",
        "url": "https://developers.google.com/search/docs/appearance/google-images"
      }
    ],
    "sectionSources": [
      [],
      [
        0
      ],
      [
        1,
        2
      ]
    ],
    "text": {
      "en": {
        "title": "AI alt text for product images: can a shopper tell the variants apart?",
        "summary": "Review AI-generated alt text for product images with a two-variant test. See what to write for a product photo, a decorative image and a gallery button.",
        "intro": "Two navy backpacks sit side by side in an online shop. The first has a zip running across the front pocket. The second has a flap with a brass buckle. An AI tool suggests “navy backpack” for both photos. Each description is accurate. A customer looking for the buckle still has to guess. Here is how a shop editor can catch that mistake before updating a whole catalogue.",
        "sections": [
          [
            "Start with the detail a customer is choosing",
            [
              "Open the two product pages together. If the pocket is the visible difference, try “Navy backpack with a zipped front pocket” and “Navy backpack with a brass buckle on the front pocket flap.” A second photo might show something else worth describing, such as where the zip opens. Read the descriptions in gallery order and listen for what each one adds.",
              "Give the AI the image, the selected variant and its place on the page. Ask for one short draft and a separate note listing anything it could not verify. Keep that note in the editor’s queue. A photograph of wet fabric, for example, does not establish a waterproof rating."
            ]
          ],
          [
            "Decide what each image does on this page",
            [
              "The pocket close-up helps a customer choose. A strip of waves beneath the collection heading may be purely decorative. In HTML, a decorative image can have an empty alt attribute (alt=\"\"). Check what the storefront actually renders if the editing field is blank.",
              "A thumbnail can have another job entirely. If it is the only content of a button that opens the rear view, give the button an accessible name such as “Show the back of the navy backpack.” If the button already has a name, check that the same words are heard only once."
            ]
          ],
          [
            "Try one collection before approving the batch",
            [
              "In Shopify, open a product, select a photo and review its alt text in the media preview. Pick one family of similar products first. Ask a colleague to find the buckled bag using a screen reader on the storefront. Have them try the gallery buttons as well. If the two choices sound identical, keep the remaining drafts in review and fix the example you give the model.",
              "Google uses alt text alongside the page and the image itself. The product name belongs there when it helps the reader. A string of search phrases can bury the one detail your customer came to find."
            ]
          ]
        ],
        "exercise": "Pick two products a customer could easily confuse. Ask a colleague who has not seen the photos to choose a variant using the descriptions alone. Write down the first detail they had to ask you for."
      },
      "he": {
        "title": "טקסט חלופי לתמונות מוצר בעזרת AI: האם אפשר להבדיל בין הדגמים?",
        "summary": "איך בודקים טקסט חלופי שכתב AI לתמונות מוצר? דוגמה משני תיקים דומים, ניסוח לכפתורי גלריה ובדיקה קצרה לפני עדכון הקטלוג בחנות.",
        "intro": "בחנות מופיעים שני תיקי גב כחולים כהים. בראשון יש רוכסן לרוחב הכיס הקדמי. בשני אותו כיס נסגר באבזם פליז. כלי הבינה המלאכותית מציע לשתי התמונות את התיאור ״תיק גב כחול כהה״. התיאור נכון בשני המקרים, אבל מי שמחפש דווקא את התיק עם האבזם עדיין צריך לנחש. שווה לגלות את זה כשעובדים על שני מוצרים, עוד לפני שמעדכנים קטלוג שלם.",
        "sections": [
          [
            "מה הקונה צריך לדעת כדי לבחור?",
            [
              "פתחו את שני דפי המוצר זה לצד זה. אם ההבדל הנראה לעין הוא הסגירה, אפשר לכתוב ״תיק גב כחול כהה עם רוכסן בכיס הקדמי״ ו״תיק גב כחול כהה עם אבזם פליז על דש הכיס הקדמי״. עכשיו עברו לתמונה הבאה בגלריה. אולי היא מראה עד כמה הכיס נפתח או היכן מחוברות הרצועות. קראו את התיאורים לפי סדר התמונות ובדקו איזה פרט חדש מתקבל בכל פעם.",
              "כשמבקשים מהכלי לנסח טיוטה, כדאי לתת לו גם את שם הדגם שנבחר ואת מיקום התמונה בעמוד. בקשו משפט קצר אחד והערה נפרדת לעורך עם הפרטים שלא הצליח לאמת. צילום של תיק רטוב, למשל, אינו מספיק כדי לקבוע שהבד אטום למים."
            ]
          ],
          [
            "אותה תמונה יכולה לשמש גם ככפתור",
            [
              "תצלום תקריב של הכיס מסייע בבחירה. לעומתו, פס גלים שמפריד בין כותרת הקולקציה למוצרים עשוי להיות קישוט בלבד. לתמונה דקורטיבית אפשר להגדיר ב־HTML מאפיין alt ריק (alt=\"\"). אם השארתם שדה ריק בממשק העריכה, בדקו מה מוצג בפועל בחנות.",
              "ומה לגבי תמונה ממוזערת שפותחת את המבט האחורי? אם היא התוכן היחיד בכפתור, תנו לכפתור שם נגיש כמו ״הצגת התיק הכחול מאחור״. כשכבר יש לכפתור שם, הקשיבו לו פעם אחת עם קורא מסך כדי לוודא שאותו ניסוח אינו מוקרא פעמיים."
            ]
          ],
          [
            "ניסוי קצר על קולקציה אחת",
            [
              "ב־Shopify פתחו מוצר, בחרו תמונה ובדקו את הטקסט החלופי בחלון התצוגה המקדימה. התחילו במשפחת מוצרים שיש בה כמה דגמים דומים. בקשו מעמית או מעמיתה למצוא את התיק עם האבזם בעזרת קורא מסך בחנות עצמה, ואז לעבור לתמונה האחורית. אם קשה לבחור, השאירו את יתר הטיוטות לבדיקה ושפרו את הדוגמה שנתתם לכלי.",
              "גם גוגל נעזרת בטקסט החלופי, לצד התמונה ותוכן העמוד. שם הדגם מתאים כשיש בו תועלת לקורא. רשימת ביטויי חיפוש ארוכה עלולה להסתיר בדיוק את הפרט שלשמו הלקוח הגיע."
            ]
          ]
        ],
        "exercise": "בחרו שני מוצרים דומים ותנו לעמית שלא ראה את התמונות לבחור דגם לפי התיאורים בלבד. רשמו איזה פרט היה חסר לו כדי לבחור בביטחון."
      },
      "sv": {
        "title": "Alt-text med AI för produktbilder: hör kunden skillnad på modellerna?",
        "summary": "Granska AI-skriven alt-text för produktbilder i Shopify. Två nästan likadana ryggsäckar visar hur du testar bilder och knappar i webbutiken.",
        "intro": "Två marinblå ryggsäckar står bredvid varandra i en webbutik. På den ena löper en dragkedja längs framfickan. Den andra har ett lock med mässingsspänne. AI-verktyget föreslår ”marinblå ryggsäck” till båda bilderna. Det stämmer i båda fallen, men kunden som letar efter modellen med spänne får ändå gissa. Det är en bra brist att upptäcka medan du fortfarande bara arbetar med två artiklar.",
        "sections": [
          [
            "Börja med detaljen som avgör köpet",
            [
              "Öppna produktsidorna bredvid varandra. Om det är stängningen som skiljer modellerna åt kan du skriva ”Marinblå ryggsäck med dragkedja på framfickan” respektive ”Marinblå ryggsäck med mässingsspänne på framfickans lock”. Nästa bild i galleriet kanske visar hur långt fickan går att öppna. Läs texterna i den ordning bilderna visas och fundera på vad varje bild tillför.",
              "Ge AI-verktyget bilden, den valda modellen och uppgift om var på sidan bilden finns. Be om ett kort förslag och en separat kommentar till redaktören om sådant som inte går att avgöra. Ett foto av en våt väska räcker exempelvis inte för att påstå att tyget är vattentätt."
            ]
          ],
          [
            "Skilj på produktfoto, dekoration och knapp",
            [
              "En närbild av framfickan hjälper kunden att välja. En vågig bård under kollektionens rubrik kan vara ren dekoration. En dekorativ bild kan få ett tomt alt-attribut i HTML (alt=\"\"). Kontrollera vad butikens tema faktiskt visar när fältet i redigeringsvyn lämnas tomt.",
              "En miniatyrbild kan samtidigt vara en knapp. Om den är knappens enda innehåll och öppnar en bild av ryggsäckens baksida kan knappens tillgängliga namn vara ”Visa den marinblå ryggsäckens baksida”. Har knappen redan ett namn, lyssna efter om samma sak läses upp två gånger."
            ]
          ],
          [
            "Prova en kollektion innan resten får klartecken",
            [
              "Öppna en produkt i Shopify, välj ett foto och granska alt-texten i förhandsvisningen. Börja med några snarlika modeller. Be en kollega att hitta ryggsäcken med spänne med hjälp av en skärmläsare i själva butiken och sedan öppna bilden av baksidan. Om valen låter likadana, vänta med de övriga utkasten och justera exemplet som verktyget har fått.",
              "Google använder alt-texten tillsammans med sidans innehåll och själva bilden. Modellnamnet passar när det hjälper läsaren. En uppräkning av sökord gör det lätt att missa den enda detalj som kunden faktiskt vill åt."
            ]
          ]
        ],
        "exercise": "Välj två snarlika produkter. Be en kollega som inte har sett bilderna välja modell enbart utifrån beskrivningarna. Anteckna den första detalj som kollegan behöver fråga om."
      },
      "da": {
        "title": "Alt-tekst med AI til produktbilleder: kan kunden høre forskel på modellerne?",
        "summary": "Gennemgå AI-skrevet alt-tekst til produktbilleder i Shopify. To næsten ens rygsække viser, hvordan du tester både beskrivelser og knapper i din webshop.",
        "intro": "To marineblå rygsække står ved siden af hinanden i en webshop. Den ene har lynlås tværs over forlommen. Den anden har en klap med messingspænde. AI-værktøjet foreslår ”marineblå rygsæk” til begge billeder. Begge beskrivelser er korrekte, men en kunde, der leder efter modellen med spænde, må stadig gætte sig frem. Den fejl er værd at fange, mens du endnu kun har to produkter på bordet.",
        "sections": [
          [
            "Begynd med den detalje, kunden skal vælge ud fra",
            [
              "Åbn de to produktsider ved siden af hinanden. Hvis lukningen er den synlige forskel, kan du skrive ”Marineblå rygsæk med lynlås på forlommen” og ”Marineblå rygsæk med messingspænde på forlommens klap”. Det næste billede i galleriet viser måske, hvor langt lommen kan åbnes. Læs beskrivelserne i samme rækkefølge som billederne, og læg mærke til, hvad den næste beskrivelse tilfører.",
              "Giv AI-værktøjet billedet, den valgte variant og oplysning om, hvor billedet står på siden. Bed om ét kort udkast og en separat besked til redaktøren om detaljer, der er usikre. Et billede af en våd taske er for eksempel ikke i sig selv belæg for at kalde stoffet vandtæt."
            ]
          ],
          [
            "Se på billedets funktion på siden",
            [
              "Et nærbillede af forlommen hjælper kunden med at vælge. En bølget bort under kollektionens overskrift kan være ren pynt. Et dekorativt billede kan have en tom alt-attribut i HTML (alt=\"\"). Lader du feltet stå tomt i administrationen, så kontrollér, hvad butikkens tema rent faktisk viser.",
              "Et miniaturebillede kan også fungere som knap. Er det knappens eneste indhold, og åbner den et billede af rygsækkens bagside, kan knappens tilgængelige navn være ”Vis den marineblå rygsæks bagside”. Har knappen allerede et navn, så lyt med en skærmlæser, og tjek, om de samme ord bliver læst op to gange."
            ]
          ],
          [
            "Test én kollektion, før du godkender resten",
            [
              "Åbn et produkt i Shopify, vælg et foto, og gennemgå alt-teksten i forhåndsvisningen. Vælg først en lille gruppe modeller, der ligner hinanden. Bed en kollega om at finde rygsækken med spænde ved hjælp af en skærmlæser i selve webshoppen og derefter åbne billedet af bagsiden. Lyder valgene ens, så vent med de øvrige udkast, og ret det eksempel, du har givet værktøjet.",
              "Google bruger alt-teksten sammen med billedet og indholdet på siden. Modelnavnet hører hjemme i teksten, når det hjælper læseren. En lang række søgeord kan overdøve netop den detalje, som kunden leder efter."
            ]
          ]
        ],
        "exercise": "Vælg to produkter, der ligner hinanden. Bed en kollega, som ikke har set billederne, vælge model ud fra beskrivelserne alene. Skriv den første detalje ned, som kollegaen må spørge efter."
      }
    }
  }
];
