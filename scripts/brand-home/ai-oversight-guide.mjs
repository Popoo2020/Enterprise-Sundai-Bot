export const aiOversightGuide = {
  slug: 'monthly-ai-review',
  published: '2026-12-13',
  category: 'governance',
  related: 'services/compliance-ai-governance/',
  sources: [
    { name: 'NIST · AI Risk Management Framework · GOVERN 2.2, MANAGE 4.1–4.2', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/' },
    { name: 'ISO · ISO/IEC 42001 explained', url: 'https://www.iso.org/insights/iso-42001-explained' }
  ],
  sectionSources: [[], [], [0], [], [0, 1]],
  text: {
    en: {
      title: 'Monthly AI monitoring for customer service teams',
      summary: 'An AI assistant promises a visit before the technician has confirmed it. Pair a 15-minute team exercise with monthly checks on access, cost and quality.',
      sections: [
        ['A technician is assigned. Is the visit booked?', 'Imagine a repair company that has just updated its scheduling software. A customer asks whether to stay home on Tuesday. The assistant drafts “Your visit is confirmed.” The new system shows the name of a technician, but the appointment field is blank. A colleague catches the mistake before sending. How would the manager know how often the team has to make that correction?'],
        ['Compare two months of similar requests', 'Here is an illustrative review of 40 appointment enquiries from each month. Keep the mix of jobs and the review criteria similar. Ask the service lead to bring correction counts, IT to check access and the budget owner to bring usage charges.', [
          'Quality. Staff corrected dates in 2 of 40 drafts last month and 8 of 40 this month. Check which status the assistant saw each time.',
          'Access. A new team calendar is available to the assistant. Check whether it needs the whole calendar to answer a question about one job.',
          'Cost. The tool cost €12 for the first sample and €20 for the second. That is €0.30 and €0.50 per enquiry, excluding staff time. Check whether repeated attempts account for the increase.'
        ]],
        ['Run a 15-minute workshop with the people who send replies', 'Use three fictional jobs. Give the team five minutes to mark which visits are confirmed, five to compare the drafts with the schedule and five to agree on a response when a date is missing. Let a new colleague explain who can confirm the visit. NIST’s AI risk framework recommends involving users in monitoring after deployment. This exercise is one way to do that.'],
        ['When to pause and what to retest', 'If a draft promises an unconfirmed visit, pause automatic drafting for appointments and have staff reply manually. If another customer’s details appear, stop the affected connection and alert the incident lead immediately. For the scheduling error, change one rule. Only a confirmed appointment field can supply a date. Have IT replay the three examples before the service lead decides whether to resume.', [
          'Technician assigned, no appointment. The draft says the team will confirm a time.',
          'Confirmed appointment. The draft gives the exact date and time in the schedule.',
          'Cancelled appointment. The draft makes clear that the original visit is off.'
        ]],
        ['Leave one decision on record', 'Record the change, the three results, the person who approved the next step and the date for checking the next 40 enquiries. Check quality and cost separately. A fix for wrong dates may leave the extra charges untouched. A monthly review is a starting point for ongoing improvement. Repeat the relevant checks whenever a system or access changes.']
      ],
      exercise: 'Choose one recurring mistake. Ask a colleague to show what the assistant saw and what they corrected, using made-up data. For a monthly review with SundAI, bring the counts and a description of the workflow. Leave customer records in your own system.'
    },
    he: {
      title: 'בקרה חודשית על AI בשירות לקוחות',
      summary: 'עוזר AI אישר ביקור טכנאי לפני שנקבע מועד. כך תשלבו תרגיל צוות של 15 דקות בבדיקת האיכות, ההרשאות והעלויות של החודש.',
      sections: [
        ['שיבצו טכנאי. האם גם קבעו ביקור?', 'נניח שחברת תיקונים עדכנה את מערכת התיאום שלה. לקוחה שואלת אם להישאר בבית ביום שלישי. עוזר ה־AI מנסח תשובה ומאשר את הביקור. במערכת מופיע שם הטכנאי, אבל שדה המועד עדיין ריק. נציגה מזהה את הטעות לפני השליחה. איך מנהלת השירות תדע כמה פעמים הצוות נאלץ לתקן את אותה טעות?'],
        ['מה השתנה מחודש לחודש?', 'בדוגמה להמחשה בחרנו 40 פניות בנושא תיאום ביקורים מכל חודש. חשוב להשוות פניות דומות לפי אותם כללי בדיקה. מנהלת השירות מרכזת את התיקונים, צוות המחשוב בודק הרשאות והאחראי לתקציב מביא את נתוני החיוב.', [
          'איכות. בחודש הקודם הצוות תיקן תאריכים בשתי טיוטות מתוך 40. החודש נדרשו שמונה תיקונים מתוך 40. בדקו מה היה מצב ההזמנה כשהעוזר ניסח כל תשובה.',
          'הרשאות. העוזר קיבל גישה ליומן צוות נוסף. האם הוא צריך לקרוא את כל היומן כדי לענות על שאלה שנוגעת לביקור אחד?',
          'עלות. השימוש בכלי עלה 12 אירו במדגם הראשון ו־20 אירו בשני. העלות לפנייה עלתה מ־0.30 ל־0.50 אירו, לפני זמן העבודה של הצוות. בדקו אם ניסיונות חוזרים מסבירים את העלייה.'
        ]],
        ['תרגיל של 15 דקות לצוות שעונה ללקוחות', 'הכינו שלוש הזמנות בדויות. בחמש הדקות הראשונות סמנו אילו ביקורים אושרו. בחמש הבאות השוו את הטיוטות ליומן. בחמש האחרונות נסחו תשובה ללקוחה שעדיין מחכה למועד. בקשו מנציג חדש להסביר מי מוסמך לאשר ביקור. התרגיל מיישם את המלצת המכון האמריקאי לתקנים ולטכנולוגיה (NIST) לשלב משוב ממשתמשים בבקרה על מערכות AI לאחר ההשקה.'],
        ['מתי עוצרים ואיך בודקים את התיקון?', 'אם טיוטה מאשרת ביקור שטרם נקבע, עוצרים את הכנת הטיוטות לתיאום ביקורים ועונים ידנית. אם נחשפו פרטים של לקוח אחר, עוצרים את החיבור הרלוונטי ומדווחים מיד לאחראי לטיפול באירוע. כדי לתקן את טעות התיאום משנים כלל אחד. העוזר ימסור תאריך רק משדה של מועד מאושר. צוות המחשוב יחזור על שלוש הבדיקות לפני שמנהלת השירות תחליט אם לחדש את הפעילות.', [
          'שובץ טכנאי וטרם נקבע ביקור. הטיוטה מסבירה שהצוות יחזור ללקוחה לאישור המועד.',
          'נקבע ביקור. התאריך והשעה בטיוטה תואמים בדיוק ליומן.',
          'הביקור בוטל. הטיוטה מבהירה שהטכנאי לא יגיע במועד המקורי.'
        ]],
        ['איזו החלטה מתעדים בסוף החודש?', 'רשמו מה השתנה, מה היו התוצאות בשלושת המקרים, מי אישר את הצעד הבא ומתי תבדקו את 40 הפניות הבאות. עקבו בנפרד אחרי האיכות והעלות. ייתכן שתיקנתם את התאריכים והחיוב עדיין גבוה. בקרה חודשית היא נקודת פתיחה לשיפור שוטף. בכל שינוי במערכת או בהרשאות חזרו על הבדיקות הרלוונטיות.']
      ],
      exercise: 'בחרו טעות שחוזרת על עצמה. בקשו מחבר צוות להמחיש באמצעות נתונים בדויים מה העוזר ראה ומה היה צריך לתקן. לשיחה עם SundAI על בקרה חודשית מספיק להביא את מספר המקרים ותיאור קצר של התהליך. פרטי הלקוחות נשארים אצלכם.'
    },
    sv: {
      title: 'Så följer ni upp AI i kundtjänsten varje månad',
      summary: 'En AI-assistent bekräftar ett besök innan tiden är bokad. På 15 minuter kan teamet öva på att hitta felet och bestämma vad ni ska följa upp.',
      sections: [
        ['En tekniker har fått uppdraget. Är tiden bokad?', 'Tänk er att ett serviceföretag precis har uppdaterat sitt bokningssystem. En kund undrar om hon behöver vara hemma på tisdag. AI-assistenten skriver ”Ditt besök är bekräftat”. Teknikerns namn syns i systemet, men fältet för besökstid är tomt. En medarbetare rättar utkastet innan svaret går iväg. Hur får chefen veta hur ofta teamet behöver göra samma rättelse?'],
        ['Jämför liknande ärenden från två månader', 'I det här räkneexemplet granskar vi 40 bokningsfrågor från varje månad. Välj liknande uppdrag och bedöm svaren på samma sätt. Kundtjänstchefen sammanställer rättelserna, IT granskar behörigheterna och den budgetansvariga tar fram kostnaderna.', [
          'Kvalitet. Förra månaden rättade personalen datum i 2 av 40 utkast. Den här månaden var det 8 av 40. Vilken status hade varje bokning när utkastet skrevs?',
          'Behörigheter. Assistenten har fått tillgång till en ny gruppkalender. Behöver den läsa hela kalendern för att besvara en fråga om ett enda besök?',
          'Kostnad. Verktyget kostade 12 euro för det första urvalet och 20 euro för det andra. Det motsvarar 0,30 respektive 0,50 euro per ärende före arbetstid. Undersök om fler försök per svar förklarar ökningen.'
        ]],
        ['En kvart med teamet som svarar kunderna', 'Ta fram tre fiktiva uppdrag. Lägg fem minuter på att markera vilka besök som är bekräftade, fem på att jämföra utkasten med kalendern och fem på att formulera ett svar när tiden saknas. Låt en ny kollega förklara vem som får bekräfta besöket. Övningen är ett sätt att följa NIST:s rekommendation att ta vara på användarnas erfarenheter när ett AI-system är i drift.'],
        ['När ska ni pausa och vad ska ni testa igen?', 'Om ett utkast bekräftar en tid som ingen har bokat, pausa automatiska bokningssvar och låt personalen svara manuellt. Om en annan kunds uppgifter visas, stoppa den berörda anslutningen och kontakta genast den incidentansvariga. Ändra en regel för att rätta bokningsfelet. Assistenten får bara ange datum från en bekräftad bokning. Låt IT upprepa de tre testerna innan kundtjänstchefen beslutar om en omstart.', [
          'Teknikern är utsedd men tiden saknas. Utkastet säger att teamet återkommer för att bekräfta tiden.',
          'Besöket är bokat. Datum och klockslag stämmer exakt med kalendern.',
          'Besöket är avbokat. Det framgår att teknikern inte kommer på den tidigare avtalade tiden.'
        ]],
        ['Dokumentera beslutet', 'Anteckna vad ni ändrade, resultatet av de tre testerna, vem som godkände nästa steg och när ni ska granska de följande 40 ärendena. Följ upp kvalitet och kostnad var för sig. Datumen kan vara rätt trots att kostnaden ligger kvar på den högre nivån. Använd månadsmötet för löpande förbättringar. Upprepa också berörda tester när system eller behörigheter ändras.']
      ],
      exercise: 'Välj ett återkommande fel. Be en kollega visa med påhittade uppgifter vad assistenten såg och vad som behövde rättas. För ett samtal med SundAI om månadsvis uppföljning räcker det med antalet fall och en kort beskrivning av arbetsflödet. Kunduppgifterna stannar hos er.'
    },
    da: {
      title: 'Så følger I op på AI i kundeservice hver måned',
      summary: 'En AI-assistent bekræfter et besøg, før tiden er aftalt. Brug en øvelse på 15 minutter til at følge op på fejl, adgang og udgifter.',
      sections: [
        ['En tekniker har fået opgaven. Er tiden aftalt?', 'Forestil jer et servicefirma, der lige har opdateret sit bookingsystem. En kunde spørger, om hun skal blive hjemme på tirsdag. AI-assistenten skriver ”Dit besøg er bekræftet”. Teknikerens navn står i systemet, men feltet med besøgstidspunktet er tomt. En medarbejder retter kladden, før svaret bliver sendt. Hvordan finder lederen ud af, hvor tit teamet må rette den samme fejl?'],
        ['Sammenlign ensartede sager fra to måneder', 'I dette regneeksempel ser vi på 40 henvendelser om besøg fra hver måned. Vælg lignende opgaver, og bedøm svarene efter de samme kriterier. Kundeservicelederen tæller rettelserne, IT gennemgår adgangsrettighederne, og den budgetansvarlige finder udgifterne frem.', [
          'Kvalitet. Sidste måned rettede medarbejderne datoer i 2 af 40 kladder. I denne måned var det 8 af 40. Tjek, hvilken status hver aftale havde, da assistenten skrev kladden.',
          'Adgang. Assistenten har fået adgang til endnu en teamkalender. Skal den kunne læse hele kalenderen for at besvare et spørgsmål om ét besøg?',
          'Udgifter. Værktøjet kostede 12 euro for den første stikprøve og 20 euro for den anden. Det svarer til henholdsvis 0,30 og 0,50 euro pr. henvendelse før arbejdstid. Undersøg, om flere forsøg pr. svar forklarer stigningen.'
        ]],
        ['En øvelse på 15 minutter med dem, der svarer kunderne', 'Brug tre fiktive opgaver. Afsæt fem minutter til at markere, hvilke besøg der er bekræftet, fem til at sammenligne kladderne med kalenderen og fem til at skrive et svar til en kunde, der venter på en tid. Bed en ny kollega forklare, hvem der må bekræfte besøget. Øvelsen er en måde at følge NIST’s anbefaling om at inddrage brugernes erfaringer, når et AI-system er i drift.'],
        ['Hvornår skal I holde pause og teste igen?', 'Hvis en kladde bekræfter en tid, der endnu ikke er aftalt, så stop de automatiske kladder for besøg, og lad teamet svare manuelt. Hvis en anden kundes oplysninger dukker op, så afbryd den berørte forbindelse, og kontakt straks den ansvarlige for hændelsen. Ret én regel for assistentens svar. Assistenten må kun angive en dato fra en bekræftet aftale. Lad IT gentage de tre test, før kundeservicelederen beslutter, om funktionen kan tages i brug igen.', [
          'Opgaven er fordelt, men der mangler en tid. Kladden fortæller, at teamet vender tilbage for at bekræfte tidspunktet.',
          'Besøget er aftalt. Dato og klokkeslæt svarer til kalenderen.',
          'Besøget er aflyst. Det fremgår tydeligt, at teknikeren ikke kommer på det oprindelige tidspunkt.'
        ]],
        ['Skriv beslutningen ned', 'Notér ændringen, de tre testresultater, hvem der godkendte næste skridt, og hvornår I vil gennemgå de næste 40 sager. Følg op på kvalitet og udgifter hver for sig. Datoerne kan være korrekte, selv om udgifterne stadig er høje. Brug den månedlige gennemgang til løbende forbedringer. Gentag også de relevante test, når systemet eller adgangen ændrer sig.']
      ],
      exercise: 'Vælg en fejl, der går igen. Bed en kollega vise med opdigtede oplysninger, hvad assistenten så, og hvad der skulle rettes. Til en samtale med SundAI om månedlig opfølgning er det nok at medbringe antallet af sager og en kort beskrivelse af arbejdsgangen. Kundeoplysningerne bliver hos jer.'
    }
  }
};
