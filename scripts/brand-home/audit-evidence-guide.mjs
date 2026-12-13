export const auditEvidenceGuide = {
  slug: 'iso-27001-42001-ai-evidence',
  category: 'governance',
  related: 'services/compliance-ai-governance/',
  published: '2026-12-13',
  sources: [
    { name: 'Cloud Security Alliance · AI-CAIQ', url: 'https://cloudsecurityalliance.org/artifacts/aicm-and-ai-caiq-faq' },
    { name: 'ISO · ISO/IEC 27001:2022', url: 'https://www.iso.org/standard/27001' },
    { name: 'ISO · ISO/IEC 42001:2023', url: 'https://www.iso.org/standard/42001' },
    { name: 'ISO · Certification', url: 'https://www.iso.org/certification.html' }
  ],
  sectionSources: [[0], [1, 2], [], [3], []],
  text: {
    en: {
      title: 'How ISO 27001 and 42001 help answer AI security questions',
      summary: 'A buyer asks who can change a delivery address. See how to answer an AI security questionnaire with a permission record, a test result and one open issue.',
      sections: [
        ['Start with the question holding up the deal', [
          '“Can your AI assistant change our customers’ delivery addresses on its own?” Imagine this question lands in your inbox two days before a contract renewal. The buyer wants to know who can make a change and what stops an error from reaching the warehouse.',
          'A supplier questionnaire such as the Cloud Security Alliance’s AI-CAIQ helps organise the review. For each answer, name the feature, the person responsible and the record that supports it.'
        ]],
        ['How ISO 27001 and ISO 42001 fit together', [
          'ISO/IEC 27001 covers information security management. For the address change, show which accounts can update the order and where the update is recorded.',
          'ISO/IEC 42001 covers AI management systems. Explain what the assistant is meant to do, who assessed the risk of a misdirected parcel and when the team reviews that decision. These are examples of evidence for one workflow.'
        ]],
        ['Three items to share with the buyer', 'In this fictional example, a logistics software supplier tests version 2.4 of its web portal with a dummy order. The team prepares three short records.', [
          'Permissions. The assistant can propose a change. Only a signed-in dispatcher can save it.',
          'Test result. On 8 December the dispatcher rejected a proposal. The address stayed the same. In a second test the dispatcher approved it and the order history recorded the update.',
          'Open issue. The mobile app uses a separate integration. The product lead will test it by 18 December. The results so far cover only the web portal.'
        ]],
        ['What if procurement asks for a certificate?', 'Check the exact wording. If certification is required, confirm that a valid certificate covers the relevant organisation and activities. An independent certification body decides on certification. If the buyer accepts other evidence, agree what to share and remove customer details, credentials and internal links.'],
        ['A reply your sales team could send', '“In web portal 2.4, the assistant drafts changes. A dispatcher must approve them before the order is updated. Attached are the permissions summary and both test results. We will send a separate update on the mobile app by 18 December.”']
      ],
      exercise: 'Choose one question from a current buyer review. Ask a colleague to verify your answer using only the proposed attachments. If anything is missing, name an owner and a date. For a SundAI governance review, bring the question without confidential details.'
    },
    he: {
      title: 'איך עונים ללקוח על אבטחת AI בעזרת תקני ISO 27001 ו־42001?',
      summary: 'לקוח שואל מי יכול לשנות כתובת למשלוח. כך עונים לשאלון אבטחת מידע על שימוש ב־AI בעזרת מפת הרשאות, תוצאות בדיקה ופירוט של מה שעוד צריך לבדוק.',
      sections: [
        ['מתחילים בשאלה שמעכבת את העסקה', [
          '״האם עוזר ה־AI שלכם יכול לשנות בעצמו את כתובת המשלוח של לקוח שלנו?״ נניח שהשאלה הזאת מגיעה יומיים לפני חידוש חוזה. הקונה רוצה לדעת מי רשאי לבצע את השינוי ומה מונע מטעות להגיע למחסן.',
          'שאלון ספקים כמו AI-CAIQ של Cloud Security Alliance יכול לעזור לארגן את הבדיקה. בכל תשובה כדאי לציין מה המערכת עושה, מי אחראי לכך ואיזה מסמך תומך בתשובה.'
        ]],
        ['איך שני התקנים משתלבים בבדיקה?', [
          'תקן ISO/IEC 27001 עוסק בניהול אבטחת מידע. בדוגמה של שינוי כתובת, הציגו אילו חשבונות רשאים לעדכן את ההזמנה ואיפה השינוי מתועד.',
          'תקן ISO/IEC 42001 עוסק בניהול מערכות בינה מלאכותית. הסבירו מה תפקיד העוזר, מי בחן את הסיכון שחבילה תישלח לכתובת שגויה ומתי הצוות יבחן שוב את ההחלטה. אלה דוגמאות לתיעוד של תהליך אחד.'
        ]],
        ['מה מצרפים לתשובה ללקוח?', 'בדוגמה להמחשה, ספקית תוכנה לחברות שילוח בודקת את גרסה 2.4 של אתר ההזמנות בעזרת הזמנה פיקטיבית. הצוות מכין שלושה פריטי מידע.', [
          'הרשאות. העוזר יכול להציע שינוי. רק נציג שילוח שהתחבר לחשבון שלו יכול לשמור אותו.',
          'תוצאות הבדיקה. ב־8 בדצמבר דחה הנציג הצעה לשינוי. הכתובת נשארה כפי שהייתה. בבדיקה השנייה הנציג אישר את ההצעה והשינוי נרשם בהיסטוריית ההזמנה.',
          'מה עדיין פתוח? האפליקציה לנייד מתחברת למערכת בנפרד. מנהלת המוצר תבדוק את החיבור עד 18 בדצמבר. הממצאים הנוכחיים מתייחסים לאתר בלבד.'
        ]],
        ['מה עושים אם מחלקת הרכש מבקשת תעודה?', 'קראו את הדרישה המדויקת. אם נדרשת תעודה, בדקו שהיא בתוקף ושהיא מכסה את הארגון ואת הפעילות הרלוונטית. גוף התעדה עצמאי מחליט אם להעניק אותה. אם הלקוח מקבל תיעוד חלופי, סכמו מה לשלוח והסירו פרטי לקוחות, פרטי התחברות וקישורים פנימיים.'],
        ['נוסח תשובה לצוות המכירות', '״בגרסה 2.4 של אתר ההזמנות העוזר מציע שינוי כתובת. ההזמנה מתעדכנת רק אחרי אישור של נציג שילוח. מצורפים סיכום ההרשאות ותוצאות שתי הבדיקות. נשלח עדכון נפרד על האפליקציה לנייד עד 18 בדצמבר.״']
      ],
      exercise: 'בחרו שאלה אחת משאלון שקיבלתם מלקוח. בקשו מעמית לאמת את התשובה בעזרת המסמכים שבכוונתכם לצרף. אם חסר מידע, קבעו מי ישלים אותו ועד מתי. לבדיקת ממשל AI עם SundAI אפשר להביא את השאלה בלי פרטים חסויים.'
    },
    sv: {
      title: 'Så besvarar ni AI-frågor med stöd av ISO 27001 och 42001',
      summary: 'En kund vill veta vem som kan ändra en leveransadress. Så svarar ni på frågor om AI-säkerhet med en behörighetslista, testresultat och en öppen fråga.',
      sections: [
        ['Börja med frågan som bromsar affären', [
          '”Kan er AI-assistent på egen hand ändra leveransadressen för våra kunder?” Tänk er att frågan dyker upp två dagar innan avtalet ska förnyas. Inköparen vill veta vem som får göra ändringen och vad som hindrar en felaktig adress från att nå lagret.',
          'Ett frågeformulär för leverantörer, som AI-CAIQ från Cloud Security Alliance, kan ge struktur åt granskningen. Ange i varje svar vilken funktion ni avser, vem som ansvarar för den och vilket underlag som styrker svaret.'
        ]],
        ['Så kompletterar standarderna varandra', [
          'ISO/IEC 27001 gäller ledningssystem för informationssäkerhet. Vid en adressändring kan ni visa vilka konton som får uppdatera ordern och var ändringen registreras.',
          'ISO/IEC 42001 gäller ledningssystem för AI. Förklara vad assistenten ska göra, vem som har bedömt risken för en felleverans och när ni omprövar beslutet. Det här är exempel på underlag för ett enskilt arbetsflöde.'
        ]],
        ['Tre underlag till inköparen', 'I det här fiktiva exemplet testar en leverantör av logistiksystem version 2.4 av sin webbportal med en påhittad order. Teamet dokumenterar tre saker.', [
          'Behörigheter. Assistenten kan föreslå en ändring. Bara en inloggad transportledare kan spara den.',
          'Testresultat. Den 8 december avslog transportledaren ett förslag. Adressen förblev oförändrad. I nästa test godkände transportledaren förslaget och ändringen syntes i orderhistoriken.',
          'Kvar att kontrollera. Mobilappen har en separat integration. Produktansvarig testar den senast den 18 december. Resultaten hittills gäller bara webbportalen.'
        ]],
        ['Om inköparen kräver ett certifikat', 'Läs hur kravet är formulerat. Om certifiering krävs ska ni kontrollera att certifikatet är giltigt och omfattar rätt organisation och verksamhet. Ett oberoende certifieringsorgan beslutar om certifiering. Om inköparen godtar andra underlag, kom överens om vad ni ska lämna ut och ta bort kunduppgifter, inloggningsuppgifter och interna länkar.'],
        ['Så kan säljaren svara', '”I version 2.4 av vår webbportal föreslår assistenten adressändringar. En transportledare måste godkänna förslaget innan ordern uppdateras. Vi bifogar behörighetslistan och resultaten från båda testerna. Vi återkommer om mobilappen senast den 18 december.”']
      ],
      exercise: 'Välj en fråga som ni har fått från en inköpare. Be en kollega kontrollera svaret enbart med hjälp av bilagorna. Om något saknas, bestäm vem som kompletterar och när. Ta gärna med frågan till en genomgång av AI-styrning med SundAI. Utelämna konfidentiella uppgifter.'
    },
    da: {
      title: 'Sådan besvarer I spørgsmål om AI med ISO 27001 og 42001',
      summary: 'En kunde spørger, hvem der kan ændre en leveringsadresse. Sådan dokumenterer I jeres AI-sikkerhed med adgangsrettigheder, testresultater og en åben opgave.',
      sections: [
        ['Start med det spørgsmål, der forsinker aftalen', [
          '”Kan jeres AI-assistent selv ændre vores kunders leveringsadresse?” Forestil jer, at spørgsmålet kommer to dage før en kontraktfornyelse. Indkøberen vil vide, hvem der må foretage ændringen, og hvordan I undgår, at en forkert adresse når frem til lageret.',
          'Et leverandørspørgeskema som AI-CAIQ fra Cloud Security Alliance kan give struktur til gennemgangen. Beskriv i hvert svar, hvilken funktion det drejer sig om, hvem der har ansvaret, og hvad der underbygger svaret.'
        ]],
        ['Sådan supplerer standarderne hinanden', [
          'ISO/IEC 27001 handler om ledelsessystemer for informationssikkerhed. Ved en adresseændring kan I vise, hvilke konti der må opdatere ordren, og hvor ændringen bliver registreret.',
          'ISO/IEC 42001 handler om ledelsessystemer for AI. Forklar, hvad assistenten skal gøre, hvem der har vurderet risikoen for fejllevering, og hvornår I tager beslutningen op igen. Det er eksempler på dokumentation for én arbejdsgang.'
        ]],
        ['Tre ting, I kan sende til indkøberen', 'I dette fiktive eksempel tester en leverandør af logistiksoftware version 2.4 af sin webportal med en opdigtet ordre. Teamet dokumenterer tre ting.', [
          'Adgangsrettigheder. Assistenten kan foreslå en ændring. Kun en transportleder, der er logget ind, kan gemme den.',
          'Testresultater. Den 8. december afviste transportlederen et forslag. Adressen forblev uændret. I den næste test godkendte transportlederen forslaget, og ændringen fremgik af ordrehistorikken.',
          'Åben opgave. Mobilappen har sin egen integration. Den produktansvarlige tester den senest den 18. december. De foreløbige resultater gælder kun webportalen.'
        ]],
        ['Hvad hvis indkøberen kræver et certifikat?', 'Læs den præcise formulering. Hvis kunden kræver certificering, skal I kontrollere, at certifikatet er gyldigt og dækker den relevante organisation og aktivitet. Et uafhængigt certificeringsorgan træffer afgørelse om certificering. Hvis indkøberen accepterer anden dokumentation, så aftal, hvad I deler, og fjern kundeoplysninger, loginoplysninger og interne links.'],
        ['Sådan kan sælgeren svare', '”I version 2.4 af webportalen foreslår assistenten adresseændringer. En transportleder skal godkende forslaget, før ordren opdateres. Vi har vedlagt en oversigt over adgangsrettighederne og resultaterne af begge tests. Vi vender tilbage om mobilappen senest den 18. december.”']
      ],
      exercise: 'Vælg et spørgsmål fra en indkøber. Bed en kollega om at kontrollere svaret alene ud fra de bilag, I vil sende. Aftal, hvem der følger op på mangler, og hvornår. Tag gerne spørgsmålet med til en gennemgang af AI-styring med SundAI uden at dele fortrolige oplysninger.'
    }
  }
};
