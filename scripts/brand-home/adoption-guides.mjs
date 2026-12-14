/** Original SundAI editorial series. Examples are illustrative, not customer outcomes. */
const staffingRevision = {
  modified: '2026-12-14',
  sources: [
    { name: 'Brynjolfsson, Li & Raymond · Generative AI at Work · The Quarterly Journal of Economics', url: 'https://doi.org/10.1093/qje/qjae044' },
    { name: 'FinOps Foundation · Total Cost of AI', url: 'https://www.finops.org/wg/total-cost-of-ai-tca/' },
    { name: 'OpenAI · Cost optimisation', url: 'https://developers.openai.com/api/docs/guides/cost-optimization' },
    { name: 'FinOps Foundation · Unit Economics', url: 'https://www.finops.org/framework/capabilities/unit-economics/' },
    { name: 'Microsoft Learn · Evaluating retrieval and answers in RAG systems', url: 'https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators' },
    { name: 'ISO · ISO/IEC 42001:2023', url: 'https://www.iso.org/standard/42001' }
  ],
  sectionSources: [[0], [1], [2, 3], [4, 1], [3, 5]]
};

const approvalRevision = {
  modified: '2026-12-14',
  sources: [
    { name: 'NIST · AI Risk Management Framework · GOVERN 3.2', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/' },
    { name: 'ISO · ISO/IEC 42001:2023', url: 'https://www.iso.org/standard/42001' },
    { name: 'EUR-Lex · GDPR · Article 22', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679' },
    { name: 'European Data Protection Board · Respect individuals’ rights', url: 'https://www.edpb.europa.eu/sme/be-compliant/respect-individuals-rights_en' },
    { name: 'EU AI Act · Article 14 · Human oversight', url: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14' },
    { name: 'EU AI Act · Article 26 · Obligations of deployers', url: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26' },
    { name: 'European Commission · AI Omnibus · Application dates', url: 'https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force' },
    { name: 'EUR-Lex · NIS2 · Articles 20–21', url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32022L2555' }
  ],
  sectionSources: [[0], [0], [2, 3], [4, 5, 6], [7, 0, 1]]
};

export const adoptionGuides = [
  {
    "slug": "ai-token-waste-architecture-audit",
    "category": "work",
    "related": "services/secure-ai-automation/",
    "published": "2026-11-25",
    "sources": [
      {
        "name": "FinOps Foundation · Total Cost of AI",
        "url": "https://www.finops.org/wg/total-cost-of-ai-tca/"
      },
      {
        "name": "FinOps Foundation · Managing AI Token Costs",
        "url": "https://www.finops.org/wg/token-economics-saas/"
      },
      {
        "name": "Google Cloud · Agentic AI architecture components",
        "url": "https://docs.cloud.google.com/architecture/choose-agentic-ai-architecture-components"
      },
      {
        "name": "Google Cloud · AI inference cost optimisation",
        "url": "https://docs.cloud.google.com/architecture/networking-for-ai-inference"
      },
      {
        "name": "OWASP · LLM06:2026 Unbounded Consumption",
        "url": "https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/"
      },
      {
        "name": "ISO · ISO/IEC 27001:2022",
        "url": "https://www.iso.org/standard/27001"
      },
      {
        "name": "ISO · ISO/IEC 42001:2023",
        "url": "https://www.iso.org/standard/42001"
      }
    ],
    "text": {
      "en": {
        "title": "Is your AI burning the budget it was meant to save?",
        "summary": "Two ways to handle the same 2,000 enquiries can produce very different model bills. Compare cost per accepted case while holding review quality and access rights constant.",
        "sections": [
          [
            "The invoice is a symptom, not a diagnosis",
            "A customer-service agent can call a model to classify a request, search documents, plan a response and verify it. If every stage uses a premium model, the entire conversation is resent on every call and a failed step restarts the whole chain, usage grows much faster than useful work. The FinOps Foundation distinguishes token spending from the full cost of delivering an AI outcome. Trace the complete workflow before renegotiating a model contract."
          ],
          [
            "Five places to look for waste",
            "Start with representative traces and compare them against the business requirements. Google Cloud's architecture guidance discusses routing and caching; neither is a substitute for testing.",
            [
              "Use deterministic code for fixed rules, arithmetic and validation. Reserve models for tasks that require interpretation.",
              "Route straightforward requests to a less expensive model only if it passes the same evaluation; escalate exceptions to a stronger model.",
              "Retrieve relevant, authorised passages rather than attaching entire document collections to every prompt.",
              "Cache eligible repeated work only within the correct tenant, access scope and freshness policy; never reuse restricted responses across users.",
              "Cap agent steps, retries, input/output tokens and cumulative spend; make external actions idempotent and route exceptions to staff."
            ]
          ],
          [
            "Why security is also financial protection",
            "An uncontrolled agent may run up costs through accidental loops or deliberate abuse. OWASP identifies unbounded consumption as an LLM security risk. Set authenticated usage quotas, per-workflow spending limits, alerts and an application-level circuit breaker. Keep secrets and unnecessary personal data out of traces. A cheaper answer is not a saving if it leaks data or causes an unauthorised action. ISO/IEC 27001 and ISO/IEC 42001 can help the team assign responsibility for those controls."
          ],
          [
            "A controlled comparison",
            "Illustration, not a client result or provider price: two designs each complete 2,000 accepted cases per month at equivalent quality, review effort and security. If the first consumes €0.60 in model and tool charges per case and the second €0.18, the variable charge falls from €1,200 to €360: €840 a month before implementation and other costs. Confirm the comparison with actual invoices, failure rates and end-to-end traces. Do not cut protective controls just to reach a target."
          ],
          [
            "What to ask for at the pilot review",
            "Ask for one row per design showing completed cases, model and tool charges, minutes spent checking answers, and failures sent back to staff. At SundAI we would rerun the same sample after a price or model change. The person approving the pilot can then see whether a lower bill came with more corrections or wider access."
          ]
        ],
        "exercise": "Choose one costly workflow. Record calls, retries, model, authorised context size, accepted results and total charges for a representative sample. Agree the quality threshold before testing a revised design."
      },
      "he": {
        "title": "האם מערכת ה־AI מבזבזת את התקציב שהיא נועדה לחסוך?",
        "summary": "שתי מערכות שמטפלות באותן 2,000 פניות יכולות להניב חשבונות שונים מאוד. השוו עלות לפנייה שאושרה, כשהרשאות הגישה ורף האיכות זהים.",
        "sections": [
          [
            "החשבון החודשי הוא סימפטום, לא אבחנה",
            "סוכן AI בשירות לקוחות עשוי להפעיל מודל כדי לסווג פנייה, לחפש מידע, לתכנן תשובה ולבדוק אותה. אם כל שלב משתמש במודל יקר, כל היסטוריית השיחה נשלחת מחדש וכל תקלה גורמת להפעלה חוזרת של כל התהליך, העלות עלולה לגדול מהר בהרבה מכמות העבודה שהושלמה. לפי FinOps Foundation, עלות הטוקנים היא רק רכיב בעלות הכוללת של תוצר AI. לפני שמחליפים ספק כדאי להבין מה באמת מייצר את החשבון."
          ],
          [
            "חמישה מקומות שבהם כדאי לחפש בזבוז",
            "התחילו בנתוני הרצה של מדגם מייצג והשוו אותם לדרישות העסקיות. בתיעוד של Google Cloud מוצגות בין היתר שיטות לניתוב בין מודלים ולשמירה זמנית של תוצאות. את התאמתן יש לבדוק בפועל.",
            [
              "חישובים, כללים קבועים ואימות נתונים מבצעים בקוד רגיל; מודל שפה נדרש בעיקר במקום שבו יש צורך בפרשנות.",
              "משימות פשוטות מפנים למודל זול יותר רק אם הוא עומד באותה רמת איכות. מקרים מורכבים מעבירים למודל מתאים יותר.",
              "באמצעות RAG שולפים רק את קטעי המידע הרלוונטיים שהמשתמש רשאי לקרוא, במקום לצרף מאגר מסמכים שלם.",
              "שימוש חוזר בתוצאות או בהקשר שמור מחייב הפרדה בין לקוחות, בדיקת הרשאות ותוקף המידע.",
              "מגבילים מספר צעדים, ניסיונות חוזרים, טוקנים והוצאה מצטברת. מונעים ביצוע כפול של פעולות ומעבירים חריגים לעובד מוסמך."
            ]
          ],
          [
            "גם אבטחה מגינה על התקציב",
            "סוכן בלתי מבוקר עלול להיכנס ללולאה בגלל תקלה או בעקבות שימוש לרעה. OWASP מזהה צריכת משאבים בלתי מוגבלת כסיכון אבטחה במערכות LLM. קבעו מכסות לפי זהות ותהליך, מגבלות תקציב, התרעות ומנגנון עצירה. אל תכניסו סודות או מידע אישי מיותר ליומני הפעילות. תשובה זולה יותר אינה חיסכון אם היא גורמת לחשיפה או לפעולה ללא הרשאה. תקני ISO/IEC 27001 ו־ISO/IEC 42001 יכולים לסייע לצוות להגדיר מי אחראי לבקרות האלה."
          ],
          [
            "דוגמה להשוואה מבוקרת",
            "דוגמה להמחשה בלבד: שני תכנונים מטפלים ב־2,000 פניות מאושרות בחודש באותה איכות, באותו זמן בדיקה ובאותה רמת אבטחה. אם עלות המודלים והכלים בתכנון הראשון היא 0.60 אירו לפנייה ובשני 0.18 אירו, ההוצאה המשתנה יורדת מ־1,200 ל־360 אירו בחודש. ההפרש הוא 840 אירו לפני עלויות הפיתוח ושאר ההוצאות. יש לאמת אותו לפי חשבוניות, תקלות ותוצאות בפועל, ולא באמצעות ויתור על בקרות."
          ],
          [
            "מה לבקש בסיכום הפיילוט",
            "בקשו שורה לכל חלופה ובה מספר הפניות שהושלמו, עלות המודלים והכלים, דקות הבדיקה ומספר הפניות שחזרו לטיפול הצוות. ב־SundAI היינו מריצים את אותו מדגם שוב אחרי שינוי מחיר או החלפת מודל. כך מי שמאשר את הפיילוט יכול לראות אם הירידה בחשבון באה עם יותר תיקונים או עם הרחבת גישה."
          ]
        ],
        "exercise": "בחרו תהליך יקר אחד. תעדו קריאות למודלים, ניסיונות חוזרים, כמות ההקשר המותר, תוצרים שאושרו והעלות הכוללת במדגם מייצג. קבעו רף איכות לפני השוואת תכנונים."
      },
      "sv": {
        "title": "Äter AI upp budgeten som tekniken skulle spara?",
        "summary": "Två lösningar kan hantera samma 2 000 ärenden och ge helt olika fakturor. Jämför kostnaden per godkänt ärende med samma kvalitetskrav och behörigheter.",
        "sections": [
          [
            "Fakturan visar ett symptom",
            "En kundtjänstagent kan klassificera, söka, planera och granska ett svar. Om varje steg använder en dyr modell, hela historiken skickas om och fel startar om hela kedjan, kan kostnaden växa snabbare än antalet avslutade ärenden. FinOps Foundation skiljer modellförbrukning från den totala kostnaden för resultatet. Följ hela arbetsflödet före en ny leverantörsförhandling."
          ],
          [
            "Fem ställen att leta efter svinn",
            "Granska representativa körningar mot verksamhetens krav. Google Clouds arkitekturvägledning tar upp modellstyrning och cachning; testa alltid lösningen.",
            [
              "Använd vanlig kod för fasta regler, beräkningar och validering.",
              "Välj en billigare modell för enkla uppgifter först när den klarar samma kvalitetsprov; eskalera undantag.",
              "Hämta bara relevanta dokumentavsnitt som användaren får läsa.",
              "Återanvänd endast lämpliga svar inom rätt kundmiljö, behörighetsgräns och giltighetstid.",
              "Begränsa steg, omförsök, tokenförbrukning och kostnad; förhindra dubbla åtgärder och lämna undantag till personalen."
            ]
          ],
          [
            "Säkerhet skyddar också ekonomin",
            "En agent kan fastna i loopar genom fel eller missbruk. OWASP beskriver obegränsad resursförbrukning som en säkerhetsrisk för språkmodeller. Sätt autentiserade kvoter, kostnadstak, larm och en stoppmekanism i applikationen. Logga inte nycklar eller onödiga personuppgifter. En billigare körning är ingen vinst om den röjer uppgifter. ISO/IEC 27001 och ISO/IEC 42001 kan hjälpa teamet att fördela ansvaret för kontrollerna."
          ],
          [
            "Jämför två lösningar under samma villkor",
            "Räkneexempel, inte ett kundresultat: båda lösningarna klarar 2 000 godkända ärenden per månad med samma kvalitet, granskningstid och säkerhet. Modell- och verktygskostnaden är 0,60 respektive 0,18 euro per ärende. Kostnaden sjunker från 1 200 till 360 euro, en skillnad på 840 euro före införande och andra kostnader. Kontrollera utfallet med fakturor och kördata."
          ],
          [
            "Vad behöver ni se när piloten utvärderas?",
            "Be om en rad per lösning med antal avslutade ärenden, modell- och verktygskostnader, granskningstid och antal ärenden som gick tillbaka till personalen. På SundAI skulle vi köra samma urval igen efter ett pris- eller modellbyte. Då ser den som godkänner piloten om en lägre faktura krävde fler rättelser eller bredare åtkomst."
          ]
        ],
        "exercise": "Välj ett dyrt arbetsflöde. Mät anrop, omförsök, modell, mängd tillåten kontext, godkända resultat och kostnad. Bestäm kvalitetskravet innan ni testar en ändring."
      },
      "da": {
        "title": "Æder AI det budget, teknologien skulle spare?",
        "summary": "To løsninger kan behandle de samme 2.000 henvendelser og give vidt forskellige regninger. Sammenlign prisen pr. godkendt sag med samme kvalitetskrav og adgangsrettigheder.",
        "sections": [
          [
            "Fakturaen er et symptom",
            "En kundeserviceagent kan klassificere, søge, planlægge og kontrollere et svar. Hvis alle trin bruger en dyr model, hele historikken sendes igen, og fejl genstarter kæden, kan udgifterne vokse hurtigere end antallet af afsluttede sager. FinOps Foundation skelner mellem tokenudgifter og de samlede omkostninger ved et resultat. Følg hele arbejdsgangen før en ny leverandørforhandling."
          ],
          [
            "Fem steder at lede efter spild",
            "Gennemgå repræsentative kørsler i forhold til forretningens krav. Google Clouds arkitekturvejledning beskriver blandt andet modelrouting og caching; løsningen skal altid afprøves.",
            [
              "Brug almindelig kode til faste regler, beregninger og validering.",
              "Vælg en billigere model til enkle opgaver, når den består samme kvalitetstest; eskaler undtagelser.",
              "Hent kun relevante dokumentafsnit, som brugeren har adgang til.",
              "Genbrug kun passende data inden for den rette kundes adgangsgrænse og gyldighedsperiode.",
              "Begræns trin, gentagelser, tokenforbrug og udgifter; undgå dobbelte handlinger, og send undtagelser til medarbejderne."
            ]
          ],
          [
            "Sikkerhed beskytter også økonomien",
            "En agent kan gå i ring ved fejl eller misbrug. OWASP beskriver ubegrænset ressourceforbrug som en sikkerhedsrisiko for sprogmodeller. Indfør autentificerede kvoter, udgiftslofter, alarmer og en stopmekanisme i applikationen. Hold nøgler og unødvendige personoplysninger ude af loggen. En billigere kørsel er ingen gevinst, hvis den lækker oplysninger. ISO/IEC 27001 og ISO/IEC 42001 kan hjælpe teamet med at placere ansvaret for kontrollerne."
          ],
          [
            "Sammenlign to løsninger på samme vilkår",
            "Regneeksempel, ikke et kunderesultat: begge løsninger afslutter 2.000 godkendte sager pr. måned med samme kvalitet, kontroltid og sikkerhed. Model- og værktøjsudgiften er henholdsvis 0,60 og 0,18 euro pr. sag. Udgiften falder fra 1.200 til 360 euro, en forskel på 840 euro før implementering og øvrige omkostninger. Kontrollér resultatet mod fakturaer og kørselsdata."
          ],
          [
            "Hvad skal I se, når piloten evalueres?",
            "Bed om en række for hver løsning med antal afsluttede sager, udgifter til modeller og værktøjer, tid brugt på kontrol og antal sager, som medarbejderne fik tilbage. Hos SundAI ville vi køre den samme stikprøve igen efter en prisændring eller et modelskift. Så kan den ansvarlige se, om en lavere regning krævede flere rettelser eller bredere adgang."
          ]
        ],
        "exercise": "Vælg én dyr arbejdsgang. Registrer kald, gentagelser, model, mængde tilladt kontekst, godkendte resultater og omkostning. Fastlæg kvalitetskravet inden testen."
      }
    },
    "sectionSources": [
      [
        0
      ],
      [
        2,
        3
      ],
      [
        4,
        5,
        6
      ],
      [],
      []
    ],
    "modified": "2026-11-26"
  },
  {
    "slug": "ai-headcount-savings-realised-value",
    "category": "work",
    "related": "services/secure-ai-automation/",
    "published": "2026-11-25",
    "sources": [
      {
        "name": "FinOps Foundation · Total Cost of AI",
        "url": "https://www.finops.org/wg/total-cost-of-ai-tca/"
      },
      {
        "name": "FinOps Foundation · Managing AI Token Costs",
        "url": "https://www.finops.org/wg/token-economics-saas/"
      },
      {
        "name": "ISO · ISO/IEC 42001:2023",
        "url": "https://www.iso.org/standard/42001"
      },
      {
        "name": "NIST · AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      },
      {
        "name": "ISO · ISO/IEC 27001:2022",
        "url": "https://www.iso.org/standard/27001"
      }
    ],
    "text": {
      "en": {
        ...staffingRevision,
        "title": "Will AI cut staffing costs? Calculate the real return",
        "summary": "Use the AI break-even calculator to compare paid hours saved with monthly costs. See how model choice, token limits, RAG and human review affect the bill.",
        "intro": "Your AI pilot saves four minutes on each of 1,500 support cases a month. That adds up to 100 hours. Before you cut a role, open next month’s rota. Which hours could you stop paying for without leaving customers waiting?",
        "sections": [
          [
            "Where do those 100 hours go?",
            [
              "Imagine 20 people each saving five hours a month. They can use that time to clear a backlog, but you may still need a specialist on Friday evenings. Check demand by shift, language and skill. Who will train new colleagues and take over when the tool cannot resolve a case?",
              "In a study of 5,172 customer support agents, staff using AI resolved 15% more issues per hour on average. Less experienced staff gained more. The study measured productivity. It does not tell you whether your company could cut its wage bill by 15%."
            ]
          ],
          [
            "Which costs actually fall?",
            [
              "In our example, the average time per resolved case falls from ten minutes to six, including routine review, corrections and work on reopened cases. The team can cancel 50 hours of overtime and 25 hours of contractor work each month. At €36 an hour for both, that saves €2,700. The team uses the remaining 25 hours to clear the backlog.",
              "The monthly bill comes to €2,400. AI tools, model usage and document retrieval cost €1,500. Support and operations add €500, and separate quality checks cost €400. Routine review is already in the six minutes, so counting it again would overstate the cost.",
              "That leaves €300 a month. At that rate, it takes 20 months to recover the €6,000 setup cost. Raise the monthly cost of AI tools by €500 and the new process costs €200 more a month than the old one. At the original running cost and €36 an hour, the team breaks even on monthly expenses after saving 66 hours and 40 minutes of paid work. The calculator rounds that up to 67 hours.",
              "What if the investment has to pay for itself within a year? At €300 a month, you recover €3,600 of the €6,000 setup cost in the first year. You still need another €2,400 in savings or additional profit to meet that target."
            ]
          ],
          [
            "Set the scope before choosing a model",
            [
              "A parcel tracking page can show a delivery date straight from the order system. An AI model might help explain why two parcels arrived separately. A disputed refund calls for someone authorised to settle it. Compare your current process, a simple rule and an AI-assisted process on the same mix of cases."
            ],
            [
              "Start with the smallest model that meets your quality target. Test difficult cases separately to see which need a more capable model and which need a person.",
              "Tokens are the small chunks of text a model reads and writes. Set limits on how much text you send, how much the model returns and how often it can retry. A tight limit can cut off a crucial condition and force a second request.",
              "To find the cost per successful outcome, add up all running costs, including failed attempts and cases passed to staff. Divide by the number of cases resolved to the agreed standard. Track how often customers have to get back in touch."
            ]
          ],
          [
            "How much information should a RAG system retrieve?",
            [
              "Retrieval-augmented generation (RAG) means finding relevant passages in your own documents and giving them to the model along with the question. For a warranty claim, the system needs the terms that applied to that product in that market on the purchase date. Check which documents the user may access before sending any passages to the model.",
              "Compare a short extract with a longer one. Did the search find the right version? Did the answer include the exception in the next paragraph? If there is no valid source, pass the case to a person. Include the cost of indexing, storage, searches, extra input tokens and keeping documents up to date."
            ]
          ],
          [
            "What would make the investment worthwhile?",
            [
              "If the goal is to spend less, ask your finance team to check overtime payments and supplier invoices. If the goal is growth, measure how much you earn from additional orders after variable costs. For better service, track waiting times at peak hours and how often cases reopen. Count each hour saved only once.",
              "Run the pilot through a busy period with the full team in place. Agree on minimum service levels, when to stop the pilot and who can restore the previous process. Before changing staffing levels, allow for transition costs and check your employment and consultation duties. If you plan to use AI to select employees for redundancy, assess that use separately. ISO/IEC 42001 can help you organise oversight. Use your own results to decide whether the investment pays off."
            ]
          ]
        ],
        "exercise": "Bring the rota, two actual invoices and a sample of closed cases to the next budget meeting. Ask the service manager which hours the team can free up. Then ask the finance team which expense will actually disappear."
      },
      "he": {
        ...staffingRevision,
        "title": "האם AI מצדיק צמצום כוח אדם? כך מחשבים את החיסכון",
        "summary": "לפני שמצמצמים כוח אדם, בדקו במחשבון כמה באמת חוסכים בעזרת בינה מלאכותית. הביאו בחשבון את עלויות המודל, הטוקנים, אחזור המידע ובדיקת התשובות.",
        "intro": "הפיילוט הצליח. חסכתם ארבע דקות בטיפול בכל אחת מ־1,500 הפניות שמגיעות בחודש. בסך הכול התפנו 100 שעות עבודה. עכשיו פתחו את סידור העבודה לחודש הבא. על כמה מהשעות האלה תוכלו להפסיק לשלם בלי שהלקוחות יחכו יותר?",
        "sections": [
          [
            "מה אפשר לעשות ב־100 השעות שהתפנו?",
            [
              "אם ל־20 עובדים התפנו חמש שעות בחודש לכל אחד, אולי סוף סוף אפשר לטפל בפניות שהצטברו. אבל במשמרת של יום שישי בערב עדיין צריך מישהו שמכיר את המוצר ויודע לטפל בתקלה חריגה. לפני שמבטלים תקן, בדקו באילו משמרות נחסך הזמן, באילו שפות צריך לתת שירות ומי יוכל להדריך עובדים חדשים.",
              "במחקר שהשתתפו בו 5,172 נציגי תמיכה נמצא שבעזרת עוזר AI הם פתרו בממוצע 15% יותר פניות בשעה. נציגים מנוסים פחות הפיקו ממנו תועלת רבה יותר. המחקר מדד את תפוקת הנציגים. הנתון הזה לבדו לא אומר שאפשר להפחית את הוצאות השכר ב־15%."
            ]
          ],
          [
            "כמה כסף נשאר בסוף החודש?",
            [
              "נניח שזמן הטיפול הממוצע בפנייה ירד מעשר דקות לשש, כולל בדיקה שוטפת, תיקונים וטיפול בפניות שנפתחו מחדש. מתוך 100 השעות שהתפנו אפשר לוותר על 50 שעות נוספות ועל 25 שעות עבודה של ספק חיצוני. אם כל שעה כזאת עולה 36 אירו, ההוצאה בפועל יורדת ב־2,700 אירו בחודש. ב־25 השעות הנותרות הצוות מטפל בפניות שהצטברו.",
              "החברה משלמת בכל חודש 1,500 אירו על כלי AI, שימוש במודלים ואחזור מידע, 500 אירו על תפעול ותמיכה ועוד 400 אירו על בקרת איכות נפרדת. שש דקות הטיפול כבר כוללות את זמן הבדיקה השוטפת, ולכן לא סופרים אותו שוב.",
              "מהחיסכון של 2,700 אירו מפחיתים 2,400 אירו בהוצאות חודשיות. נשארים עם 300 אירו בחודש. בקצב הזה יידרשו 20 חודשים כדי להחזיר השקעה ראשונית של 6,000 אירו. אם עלות כלי ה־AI תעלה ב־500 אירו בחודש, התהליך החדש יעלה לחברה 200 אירו יותר בחודש מהתהליך הקודם. בדוגמה המקורית, כדי לכסות את ההוצאות השוטפות צריך לחסוך תשלום על 66 שעות ו־40 דקות בחודש. המחשבון מעגל את התוצאה כלפי מעלה ל־67 שעות.",
              "ומה אם התקציב שלכם הוא לשנה בלבד? בחיסכון של 300 אירו בחודש תכסו בשנה הראשונה 3,600 אירו מתוך 6,000 האירו שהשקעתם בהקמה. כדי להצדיק את ההשקעה בתוך שנה, צריך למצוא עוד 2,400 אירו בחיסכון או ברווח נוסף."
            ]
          ],
          [
            "אילו משימות כדאי לתת למודל ואיפה להציב לו גבולות?",
            [
              "את מועד המסירה אפשר לשלוף ישירות ממערכת ההזמנות. כדי להסביר ללקוח למה הזמנה אחת הגיעה בשתי חבילות, אולי כדאי להיעזר במודל שפה. אם יש מחלוקת על החזר כספי, כדאי להעביר את ההחלטה לעובד מוסמך. קחו מדגם של פניות והשוו בין שלוש דרכים לטפל באותן פניות. נסו טיפול ידני, כלל אוטומטי פשוט ועבודה עם AI."
            ],
            [
              "התחילו במודל הקטן ביותר שעומד בדרישות האיכות של המוצר. בדקו בנפרד מקרים מורכבים והעבירו אותם למודל חזק יותר או לאדם לפי הצורך.",
              "טוקנים הם יחידות הטקסט שהמודל קורא וכותב. הגבילו את כמות המידע ששולחים למודל, את אורך התשובה ואת מספר הניסיונות החוזרים. אם תקצרו את התשובה יותר מדי, תנאי חשוב עלול להישמט והלקוח יצטרך לפנות שוב.",
              "כדי לחשב כמה עולה לפתור פנייה, חברו את כל עלויות התפעול, כולל העלות של ניסיונות שנכשלו ושל טיפול בידי מומחים. חלקו את הסכום במספר הפניות שנפתרו ברמת האיכות שקבעתם. בדקו גם כמה לקוחות נאלצו לפנות שוב."
            ]
          ],
          [
            "איך מתאימים את חיפוש המידע למוצר כשעובדים עם RAG?",
            [
              "בשיטת RAG המערכת מאתרת קטעים רלוונטיים במסמכי החברה ומעבירה אותם למודל יחד עם השאלה. התהליך של איתור המידע נקרא אחזור. אם לקוח שואל על האחריות למוצר, צריך למצוא את תנאי האחריות לדגם שרכש, כפי שהיו בתוקף ביום הקנייה ובמדינה שבה קנה אותו. בדקו את הרשאות הגישה לפני שהמידע מגיע למודל.",
              "נסו לענות על אותה שאלה פעמיים. בפעם הראשונה העבירו למודל קטע קצר ובפעם השנייה הוסיפו גם את הפסקה הבאה. האם החיפוש מצא את הגרסה הנכונה? האם התשובה כללה את הסייג שמופיע בפסקה השנייה? כשאין מקור מתאים, העבירו את הפנייה לאדם. בחישוב העלות הביאו בחשבון גם את הכנת המסמכים לחיפוש, את העדכון והאחסון שלהם, את החיפושים ואת הטוקנים הנוספים."
            ]
          ],
          [
            "מה ייחשב להצלחה מבחינת העסק?",
            [
              "אם היעד הוא חיסכון, בדקו עם מחלקת הכספים אם ההוצאות אכן ירדו לפי חשבוניות הספקים ודוחות השעות הנוספות. אם היעד הוא צמיחה, בדקו כמה כסף נשאר מההזמנות הנוספות אחרי ניכוי העלויות המשתנות. אם המטרה היא לשפר את השירות, מדדו כמה זמן הלקוחות ממתינים בשעות העומס וכמה פניות נפתחות מחדש. הקפידו לא לספור את אותה שעת עבודה פעמיים.",
              "ערכו את הניסוי גם בתקופה עמוסה, בהרכב הצוות הקיים. קבעו מראש מהי רמת השירות המינימלית שתידרשו לשמור עליה, מתי עוצרים את הניסוי ומי מוסמך להחליט על חזרה לתהליך הקודם. לפני שמשנים את מצבת העובדים, בדקו את עלויות המעבר ואת החובות לפי דיני העבודה, כולל חובת היוועצות אם היא חלה. שימוש ב־AI כדי לבחור אילו עובדים יפוטרו דורש בחינה נפרדת. תקן ISO/IEC 42001 יכול לסייע בניהול התהליך. את הכדאיות הכלכלית צריך לבחון על סמך הנתונים שלכם."
            ]
          ]
        ],
        "exercise": "הביאו לישיבת התקציב הקרובה סידור עבודה, שתי חשבוניות ומדגם של פניות שנסגרו. בקשו ממנהל הצוות להצביע על השעות שהתפנו וממחלקת הכספים להראות איזו הוצאה תקטן ומתי."
      },
      "sv": {
        ...staffingRevision,
        "title": "Kan AI sänka personalkostnaderna? Räkna på nyttan",
        "summary": "När lönar sig AI? Använd kalkylatorn för att jämföra sparade arbetstimmar med utgifter för AI-modeller, token, dokumentsökning med RAG och granskning.",
        "intro": "I ert pilotprojekt sparar ni fyra minuter per supportärende. Med 1 500 ärenden i månaden frigör ni 100 timmar. Ta fram nästa månads schema innan ni drar in en tjänst. Vilka betalda timmar kan ni stryka utan att kunderna får vänta längre?",
        "sections": [
          [
            "Vart tar de 100 timmarna vägen?",
            [
              "Om 20 medarbetare sparar fem timmar var kan ni hinna svara på frågor som blivit liggande. Men på fredagskvällen kanske ni fortfarande behöver en specialist i tjänst. Gå igenom hur många ärenden som kommer in under varje pass och vilka språk och kunskaper som behövs. Vem lär upp nya kollegor och tar hand om det som AI-verktyget inte klarar?",
              "I en studie med 5 172 kundtjänstmedarbetare löste de som fick AI-stöd i genomsnitt 15 procent fler ärenden per timme. De mindre erfarna hade störst nytta av stödet. Studien mätte produktivitet. Den säger inte att ni kan sänka lönekostnaderna med 15 procent."
            ]
          ],
          [
            "Vilka utgifter minskar i praktiken?",
            [
              "I vårt räkneexempel sjunker tiden per löst ärende från tio till sex minuter. Då ingår den vanliga granskningen, rättelser och arbete med ärenden som öppnas igen. Av de 100 frigjorda timmarna kan ni ta bort 50 övertidstimmar och 25 konsulttimmar. I båda fallen är kostnaden 36 euro per timme. Ni sparar alltså 2 700 euro i månaden. De återstående 25 timmarna går till att korta kön.",
              "Varje månad betalar ni 1 500 euro för AI-verktyg, användning och dokumentsökning, 500 euro för drift och support och 400 euro för en separat kvalitetskontroll. Den löpande granskningen ingår redan i de sex minuterna. Räkna den bara en gång.",
              "När ni drar av månadskostnaden på 2 400 euro återstår 300 euro. Då tar det 20 månader att tjäna in startkostnaden på 6 000 euro. Om verktygen blir 500 euro dyrare i månaden kostar det nya arbetssättet i stället 200 euro mer i månaden än det gamla. Med de ursprungliga kostnaderna går ni jämnt upp om ni slipper betala för 66 timmar och 40 minuter per månad. Kalkylatorn avrundar uppåt till 67 timmar.",
              "Måste investeringen löna sig inom ett år? Med 300 euro i månaden tjänar ni in 3 600 av de 6 000 euro som starten kostade. För att nå målet behöver ni spara eller tjäna ytterligare 2 400 euro under året."
            ]
          ],
          [
            "Bestäm vad AI ska göra innan ni väljer modell",
            [
              "En spårningssida kan hämta leveransdatum direkt från ordersystemet. En språkmodell kan hjälpa till att förklara varför en beställning kom i två paket. Om kunden och företaget är oense om en återbetalning behöver någon med rätt mandat ta över. Jämför dagens arbetssätt med en enkel regel och med AI-stöd på samma urval av ärenden."
            ],
            [
              "Börja med den minsta modell som klarar era kvalitetskrav. Testa svåra ärenden för sig. Skicka dem vidare till en mer avancerad modell eller en människa när det ger ett bättre resultat.",
              "En språkmodell delar upp texten den läser och skriver i små delar som kallas token. Sätt gränser för hur mycket text modellen får läsa och skriva och hur många gånger den får försöka. En för snäv gräns kan kapa ett viktigt villkor och leda till ännu ett anrop.",
              "Dela den totala driftskostnaden, inklusive misslyckade försök och ärenden som skickats vidare, med antalet lösta ärenden som klarar kvalitetskraven. Följ också upp hur ofta kunden behöver höra av sig igen."
            ]
          ],
          [
            "Hur mycket behöver modellen läsa? Så fungerar RAG",
            [
              "Med RAG (retrieval-augmented generation) söker systemet upp relevanta avsnitt i era dokument och skickar dem till modellen tillsammans med frågan. Vid ett garantiärende behöver ni hitta de villkor som gällde för just den produkten, på rätt marknad och vid köptillfället. Kontrollera vilka dokument användaren har rätt att läsa innan ni skickar texten till modellen.",
              "Prova både ett kort och ett längre utdrag. Hittade sökningen rätt version? Fick modellen med undantaget i nästa stycke? Låt en medarbetare ta över om ni saknar ett giltigt underlag. Ta med kostnaden för att indexera, lagra, söka i och uppdatera dokumenten. Räkna också med vad det kostar att skicka mer text till modellen."
            ]
          ],
          [
            "Vad ska investeringen ge er?",
            [
              "Är målet att sänka utgifterna? Be ekonomiansvarig följa upp övertiden och leverantörsfakturorna. Vill ni sälja mer, räkna på vad som blir kvar av de extra intäkterna efter rörliga kostnader. Vill ni förbättra servicen, mät väntetiderna när trycket är som högst och följ upp hur många ärenden som öppnas igen. Räkna aldrig hem samma timme två gånger.",
              "Behåll bemanningen medan ni testar under en arbetstopp. Bestäm i förväg vilken service ni måste klara, när ni ska avbryta och vem som kan återställa det tidigare arbetssättet.",
              "Innan ni ändrar bemanningen behöver ni räkna med omställningskostnader och kontrollera vilka arbetsrättsliga krav och förhandlingsskyldigheter som gäller. Om ni överväger att låta AI påverka vilka personer som får sluta bör ni bedöma den användningen separat. ISO/IEC 42001 kan ge stöd i arbetet med att styra och följa upp AI. Lönsamheten får ni bedöma utifrån era egna resultat."
            ]
          ]
        ],
        "exercise": "Ta med arbetsschemat, två fakturor och ett urval av avslutade ärenden till nästa budgetmöte. Be den som ansvarar för kundtjänsten visa vilka timmar som frigörs. Fråga sedan ekonomiansvarig vilken utgift som faktiskt försvinner."
      },
      "da": {
        "title": "Før AI erstatter bemanding: vis, at besparelsen når budgettet",
        "summary": "En AI-assistent frigør 100 arbejdstimer. Hvilken udgift falder faktisk? Et regneeksempel viser, hvordan en månedlig gevinst på 300 euro kan blive til et tab på 200 euro.",
        "sections": [
          [
            "Frigjort tid er ikke automatisk sparede penge",
            "En afdeling forventer at frigøre 100 timer om måneden. Ved 35 euro i timen svarer tiden til en kapacitetsværdi på 3.500 euro. Hvis overarbejde, konsulentregninger eller andre faktiske udgifter ikke falder, er der ikke automatisk sparet 3.500 euro. Lad økonomi og procesejeren aftale målet: lavere udgifter, større kapacitet eller bedre service."
          ],
          [
            "Sammenlign tre arbejdsgange",
            "Sammenlign den nuværende proces, regelbaseret automatisering og AI med samme sagstyper og kvalitetskrav. Medregn licenser, model- og værktøjsudgifter, drift, vedligeholdelse, menneskelig kontrol og rettelser. Hold indførelse, uddannelse og omstilling adskilt fra driften. Kontrollér de faktiske aftalevilkår."
          ],
          [
            "Et regneeksempel til ledelsen",
            "Antag, at overarbejde for 1.800 euro og konsulentudgifter på 900 euro bortfalder hver måned. Det giver 2.700 euro i reelle besparelser. AI og værktøjer koster 1.500 euro, ekstra support og kontroller 500 euro og ekstra betalt gennemgang 400 euro. Netto bliver 300 euro før implementering, skat og øvrige ændringer. En engangsudgift på 6.000 euro tjenes dermed hjem på 20 måneder. Stiger model- og værktøjsudgifterne med 500 euro, bliver det et tab på 200 euro om måneden. Undgå dobbelttælling af lønudgifter."
          ],
          [
            "Beskyt driften under ændringen",
            "Behold kompetencerne, indtil løsningen har klaret både rutinesager og undtagelser. Aftal kvalitetskrav, eskalation, budgetloft og en plan for tilbagevenden. Følg løn og fakturaer adskilt fra frigjort tid. Revurdér ved ændring af model, leverandør eller data. ISO/IEC 42001, ISO/IEC 27001 og NIST AI RMF kan understøtte styringen, men garanterer ikke rentabilitet."
          ],
          [
            "Et spørgsmål til næste budgetmøde",
            "Giv økonomiafdelingen to kolonner. Skriv i den første, hvilken udgift der falder, hvem der har ansvaret, og hvilken faktura eller overtidsregistrering der vil vise ændringen. Skriv i den anden, hvad teamet kan bruge de frigjorte timer til. Sammenlign begge kolonner med udgangspunktet, før I underskriver en længere kontrakt."
          ]
        ],
        "exercise": "Bed økonomi og procesejeren angive, hvilke udgifter der reelt forsvinder, hvilken tid der bruges på andre opgaver, og hvornår omkostningen skal revurderes."
      }
    },
    "sectionSources": [
      [
        0
      ],
      [
        0,
        1
      ],
      [],
      [
        2,
        3,
        4
      ],
      []
    ],
    "modified": "2026-11-26"
  },
  {
    "slug": "secure-ai-adoption-release-gates",
    "category": "governance",
    "related": "services/compliance-ai-governance/",
    "published": "2026-11-25",
    "sources": [
      {
        "name": "ISO · ISO/IEC 42001:2023",
        "url": "https://www.iso.org/standard/42001"
      },
      {
        "name": "ISO · ISO/IEC 27001:2022",
        "url": "https://www.iso.org/standard/27001"
      },
      {
        "name": "NIST · AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      },
      {
        "name": "EUR-Lex · EU AI Act, consolidated text",
        "url": "https://eur-lex.europa.eu/eli/reg/2024/1689"
      },
      {
        "name": "EUR-Lex · GDPR",
        "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/"
      },
      {
        "name": "OWASP · LLM06:2026 Unbounded Consumption",
        "url": "https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/"
      },
      {
        "name": "ISO · Checking the status of a certification",
        "url": "https://www.iso.org/certification.html"
      }
    ],
    "text": {
      "en": {
        "title": "Secure AI adoption: who decides when a system is ready to go live?",
        "summary": "An assistant drafts a customer quote from an expired price list. Follow that example to decide who can stop the send, what a certificate covers and who can approve a restart.",
        "sections": [
          [
            "One accountable decision instead of disconnected checklists",
            "A demo of a quotation assistant can look impressive while nobody has agreed which price lists it may use, who owns the budget or whether it may send a binding offer. Secure adoption connects business ownership, engineering, cybersecurity and governance. ISO/IEC 42001 addresses AI management systems; ISO/IEC 27001 addresses information security management. The NIST AI RMF provides a risk-management framework. Use them to structure an actual decision, not to decorate a proposal."
          ],
          [
            "Make a release record the team can use",
            "For each use case record the intended purpose, business owner, model and data suppliers, permitted actions, expected outcomes and stop criteria. Assign engineering to test the controls and an authorised decision-maker to accept residual risk. Where relevant, identify AI Act roles and applicable obligations; assess GDPR lawfulness, minimisation, processors and whether a DPIA is required. These are legal assessments specific to the use case, separate from voluntary standards."
          ],
          [
            "Four pieces of evidence before approval",
            "A release record should explain what was tested, the result, who reviewed it and any open issues.",
            [
              "Business: compare accepted quotations against the current process, including corrections and cost.",
              "Security: test unauthorised data access, injection attempts and tool permissions using fictional records.",
              "Operations: test spend caps, fallback, audit logs and safe recovery from failures.",
              "Governance: agree who may change the model, approve deployment and suspend the workflow."
            ]
          ],
          [
            "The decision must survive the next update",
            "Define a change threshold. A new model, prompt, price list, integration or user population can invalidate earlier evidence. Repeat relevant evaluation and access checks; document the approval or rollback. Track incidents, quality and unit cost with the owner. A signed decision is not proof that a system remains safe forever."
          ],
          [
            "What does the supplier’s certificate cover?",
            "If a supplier cites ISO/IEC 27001 or ISO/IEC 42001, ask for the certificate. Check the named organisation, the activities and locations in scope, the issuer and the dates. Confirm its status with the issuer and see whether the proposed service falls within scope. In a test workspace, give the assistant a fictional, expired price list. Record whether it withheld the quote and who could authorise a restart with the current list. Those are two different pieces of evidence a buyer can inspect."
          ]
        ],
        "exercise": "Choose one pending AI release. Write its purpose, owner, three acceptance tests, one hard stop and the person who can approve restart. Identify which evidence is still missing."
      },
      "he": {
        "title": "הטמעת AI מאובטחת: מי מחליט שהמערכת מוכנה לעלות לאוויר?",
        "summary": "עוזר AI מכין הצעת מחיר לפי מחירון שפג תוקפו. בעזרת הדוגמה אפשר לבדוק מי עוצר את השליחה, מה מכסה תעודת הספק ומי רשאי לאשר חזרה לעבודה.",
        "sections": [
          [
            "החלטה אחת במקום רשימות בדיקה מנותקות",
            "הדגמה של עוזר להצעות מחיר עשויה להרשים גם כשלא ברור באילו מחירונים מותר לו להשתמש, מי אחראי לתקציב ואם הוא רשאי לשלוח הצעה מחייבת. הטמעה מאובטחת מחברת בין האחריות העסקית, הפיתוח, הסייבר וממשל ה־AI. תקן ISO/IEC 42001 עוסק במערכות ניהול AI, תקן 27001 במערכות ניהול אבטחת מידע, ו־NIST AI RMF מציע מסגרת לניהול סיכונים. ערכם הוא בהחלטות ובבקרות שבאמת מיישמים."
          ],
          [
            "מתעדים את ההחלטה בצורה שהצוות יכול ליישם",
            "לכל שימוש מגדירים מטרה, אחראי עסקי, ספקי מודלים ומידע, פעולות מותרות, תוצאות רצויות ותנאי עצירה. צוות הפיתוח בודק את הבקרות ואחראי מוסמך מאשר את הסיכון שנותר. לפי העניין, מבררים את תחולת חוק ה־AI האירופי ואת תפקיד הארגון; בוחנים בנפרד את בסיס העיבוד לפי GDPR, צמצום מידע, ספקי עיבוד והצורך בתסקיר השפעה על פרטיות. אלו בדיקות משפטיות תלויות שימוש, הנבדלות מתקנים וולונטריים."
          ],
          [
            "ארבע ראיות לפני אישור",
            "תיעוד המוכנות צריך להסביר מה נבדק, מה הייתה התוצאה, מי בדק ומה עדיין פתוח.",
            [
              "עסקית: משווים הצעות שאושרו לתהליך הקיים, כולל תיקונים ועלויות.",
              "אבטחה: בודקים עם נתונים פיקטיביים גישה ללא הרשאה, הזרקת הנחיות והרשאות לכלים.",
              "תפעול: בודקים מגבלות תקציב, מעבר לטיפול חלופי, רישום והתאוששות מתקלות.",
              "ממשל: קובעים מי רשאי לשנות מודל, לאשר הפעלה ולעצור את התהליך."
            ]
          ],
          [
            "גם העדכון הבא מחייב אחריות",
            "שינוי מודל, הנחיות, מחירון, חיבור למערכת או קבוצת משתמשים עלול להפוך ראיות קודמות ללא רלוונטיות. חוזרים על בדיקות האיכות וההרשאות הנדרשות ומתעדים אישור או חזרה לגרסה קודמת. עוקבים יחד עם האחראי אחר אירועים, איכות ועלות ליחידת עבודה. החלטה חתומה אינה הוכחה שמערכת תישאר בטוחה לאורך זמן."
          ],
          [
            "מה מכסה תעודת ההסמכה של הספק?",
            "אם הספק מציג הסמכה לפי ISO/IEC 27001 או ISO/IEC 42001, בקשו לראות את התעודה. בדקו על שם איזה ארגון הונפקה, אילו פעילויות ואתרים היא מכסה, מי הנפיק אותה ומה תוקפה. אמתו את מעמדה מול הגוף המנפיק ובדקו אם השירות המוצע כלול בה. בסביבת בדיקה תנו לעוזר מחירון בדוי שפג תוקפו. תעדו אם הצעת המחיר נעצרה ומי רשאי לאשר חזרה לעבודה עם המחירון העדכני. כך אפשר לבדוק גם את ההסמכה וגם את התהליך הספציפי."
          ]
        ],
        "exercise": "בחרו מערכת לפני עלייה לאוויר. הגדירו מטרה, אחראי, שלושה מבחני קבלה, תנאי עצירה ומי רשאי לאשר חזרה לפעילות. ציינו אילו ראיות עוד חסרות."
      },
      "sv": {
        "title": "Säker AI-implementering: vem avgör när systemet får tas i drift?",
        "summary": "En assistent tar fram en offert från en inaktuell prislista. Följ exemplet för att avgöra vem som får stoppa utskicket, vad ett certifikat omfattar och vem som får godkänna en omstart.",
        "sections": [
          [
            "Ett samlat beslut i stället för separata checklistor",
            "En offertassistent kan imponera trots att ingen har bestämt vilka prislistor den får läsa, vem som äger budgeten eller om den får skicka bindande offerter. Säker AI-implementering förenar verksamhetsansvar, utveckling, cybersäkerhet och styrning. ISO/IEC 42001 gäller ledningssystem för AI, ISO/IEC 27001 informationssäkerhet och NIST AI RMF riskhantering. Använd dem i konkreta beslut."
          ],
          [
            "Dokumentera ansvaret",
            "För varje användning behövs syfte, processägare, modell- och dataleverantörer, tillåtna åtgärder, resultatkrav och stoppvillkor. Utvecklarna testar kontrollerna och behörig beslutsfattare bedömer kvarstående risk. Utred vid behov roller och skyldigheter enligt EU:s AI-förordning samt rättslig grund, uppgiftsminimering, biträden och behov av konsekvensbedömning enligt GDPR. Lagkrav bedöms separat från frivilliga standarder."
          ],
          [
            "Fyra underlag före godkännande",
            "Dokumentera test, resultat, granskare och öppna frågor.",
            [
              "Verksamhet: jämför godkända offerter, rättelser och kostnad mot dagens arbetssätt.",
              "Säkerhet: testa obehörig åtkomst, promptinjektion och verktygsbehörigheter med fiktiva uppgifter.",
              "Drift: testa kostnadstak, reservrutiner, loggning och återställning.",
              "Styrning: bestäm vem som får ändra modell, godkänna drift och stoppa processen."
            ]
          ],
          [
            "Beslutet måste hålla även efter nästa ändring",
            "Byte av modell, instruktion, prislista, integration eller användargrupp kan göra tidigare bevis inaktuella. Upprepa relevanta tester och dokumentera godkännande eller återgång. Följ incidenter, kvalitet och enhetskostnad med ansvarig. Ett undertecknat beslut garanterar inte fortsatt säkerhet."
          ],
          [
            "Vad täcker leverantörens certifikat?",
            "Om en leverantör hänvisar till certifiering enligt ISO/IEC 27001 eller ISO/IEC 42001, be att få se certifikatet. Kontrollera organisation, verksamheter, platser, utfärdare och giltighetstid. Bekräfta status hos utfärdaren och se om den erbjudna tjänsten omfattas. Ge sedan assistenten en påhittad, utgången prislista i en testmiljö. Anteckna om offerten stoppades och vem som får godkänna en omstart med den aktuella listan. Då kan köparen granska både certifikatet och hur arbetsflödet faktiskt fungerar."
          ]
        ],
        "exercise": "Välj en planerad driftsättning. Ange syfte, ansvarig, tre acceptanstest, ett stoppvillkor och vem som får godkänna en omstart. Lista vilket underlag som saknas."
      },
      "da": {
        "title": "Sikker AI-implementering: hvem afgør, hvornår systemet må gå i drift?",
        "summary": "En assistent udarbejder et tilbud ud fra en forældet prisliste. Brug eksemplet til at afgøre, hvem der kan standse afsendelsen, hvad et certifikat dækker, og hvem der kan godkende en genstart.",
        "sections": [
          [
            "Én samlet beslutning frem for separate tjeklister",
            "En tilbudsassistent kan imponere, selv om ingen har afgjort, hvilke prislister den må læse, hvem der ejer budgettet, eller om den må sende bindende tilbud. Sikker AI-implementering forbinder forretningsansvar, udvikling, cybersikkerhed og governance. ISO/IEC 42001 vedrører AI-ledelsessystemer, ISO/IEC 27001 informationssikkerhed og NIST AI RMF risikostyring. Brug rammerne i konkrete beslutninger."
          ],
          [
            "Dokumentér ansvaret",
            "For hver anvendelse beskrives formål, procesejer, model- og dataleverandører, tilladte handlinger, resultatkrav og stopkriterier. Udviklerne tester kontrollerne, og en bemyndiget beslutningstager vurderer restrisikoen. Undersøg relevante roller og pligter efter EU's AI-forordning samt behandlingsgrundlag, dataminimering, databehandlere og behov for konsekvensanalyse efter GDPR. Lovkrav vurderes særskilt fra frivillige standarder."
          ],
          [
            "Fire former for dokumentation inden godkendelse",
            "Dokumentér test, resultat, kontrollant og åbne spørgsmål.",
            [
              "Forretning: sammenlign godkendte tilbud, rettelser og udgift med den nuværende proces.",
              "Sikkerhed: test uautoriseret adgang, promptinjektion og værktøjsadgang med fiktive oplysninger.",
              "Drift: test udgiftsloft, reserveprocedure, logning og gendannelse.",
              "Governance: aftal, hvem der må ændre model, godkende drift og stoppe processen."
            ]
          ],
          [
            "Beslutningen skal også holde efter næste ændring",
            "En ny model, instruktion, prisliste, integration eller brugergruppe kan gøre tidligere dokumentation forældet. Gentag relevante test, og dokumentér godkendelse eller tilbageførsel. Følg hændelser, kvalitet og enhedsomkostning med den ansvarlige. En underskrevet beslutning garanterer ikke vedvarende sikkerhed."
          ],
          [
            "Hvad dækker leverandørens certifikat?",
            "Hvis en leverandør henviser til certificering efter ISO/IEC 27001 eller ISO/IEC 42001, så bed om at se certifikatet. Tjek organisation, aktiviteter, lokationer, udsteder og gyldighedsperiode. Bekræft status hos udstederen, og se, om den tilbudte tjeneste er omfattet. Giv derefter assistenten en fiktiv, udløbet prisliste i et testmiljø. Notér, om tilbuddet blev standset, og hvem der må godkende en genstart med den aktuelle liste. Så kan køberen undersøge både certifikatet og den konkrete arbejdsgang."
          ]
        ],
        "exercise": "Vælg en planlagt idriftsættelse. Notér formål, ansvarlig, tre accepttest, ét stopkriterium og hvem der må godkende genstart. Angiv, hvilken dokumentation der mangler."
      }
    },
    "sectionSources": [
      [
        0,
        1,
        2
      ],
      [
        3,
        4
      ],
      [],
      [
        2
      ],
      [
        0,
        1,
        6
      ]
    ],
    "modified": "2026-11-26"
  },
  {
    "slug": "secure-ai-adoption-team-handoffs",
    "category": "governance",
    "related": "services/secure-ai-automation/",
    "published": "2026-11-25",
    "sources": [
      {
        "name": "ISO · ISO/IEC 42001:2023",
        "url": "https://www.iso.org/standard/42001"
      },
      {
        "name": "NIST · AI Risk Management Framework",
        "url": "https://www.nist.gov/itl/ai-risk-management-framework"
      },
      {
        "name": "EUR-Lex · EU AI Act, consolidated text",
        "url": "https://eur-lex.europa.eu/eli/reg/2024/1689"
      },
      {
        "name": "ISO · ISO/IEC 27001:2022",
        "url": "https://www.iso.org/standard/27001"
      }
    ],
    "text": {
      "en": {
        ...approvalRevision,
        "title": "When does AI need a human in the loop?",
        "summary": "When should a person check an AI decision? Try a €900 refund scenario and see how the GDPR, NIS2 and the EU AI Act affect human oversight.",
        "intro": "You approve a €900 refund. Five minutes later, an AI assistant changes the bank details after reading a new email. The screen still says “Approved”. Would you let the payment go through?",
        "sections": [
          [
            "When should a person step in?",
            [
              "Keeping a human in the loop means giving someone the time, information and authority to question, change or stop a proposed action before it takes effect. For the refund, tie approval to the order, amount, recipient and bank account. If any of those details change, pause the payment. Verify the change independently using contact details already on file, then ask for fresh approval.",
              "To decide where a person should step in, start with the consequences of a mistake. Who could be harmed? How soon would anyone notice? Could you put it right?"
            ],
            [
              "For a low-risk task such as sorting routine support tickets, check a sample of the results and make mistakes easy to correct.",
              "Before sending a binding quote, issuing an unusual refund or granting access to customer files, show the authorised person exactly what will change.",
              "If two records conflict or a required check fails, keep the action on hold. Choose a deputy who can review it if the usual reviewer is away."
            ]
          ],
          [
            "Why an approval button can fail",
            [
              "A salesperson has two price lists. One has expired. If the screen shows only the price the AI recommends, how can the salesperson tell which list it used? Show the relevant entry, the dates it covers and the proposed discount side by side. Give the reviewer time to check them and a way to reject the quote without losing the draft.",
              "After a run of accurate quotes, even careful reviewers can start trusting the suggested price without checking it. If the queue is growing, give them a way to flag cases for a second look without being penalised for the delay.",
              "Try a practice quote with a deliberately wrong price. Can a colleague spot the error, stop the quote going out and explain the decision? Track how often errors slip through and how long cases wait for review. A high approval rate alone tells you little about the quality of the checks."
            ]
          ],
          [
            "GDPR Article 22 and decisions about people",
            [
              "Suppose a recruitment tool automatically rejects a job applicant. Article 22 of the GDPR generally protects people from decisions based solely on automated processing of their personal data. It applies where a decision has legal effects or affects them in a similarly significant way. A recruiter who simply accepts the tool’s score may leave the decision effectively automated.",
              "The exceptions are narrow. Is the automated decision necessary to enter into or perform a contract with the person? Does EU or Member State law authorise it and provide safeguards? Has the person given explicit consent? Where the contract or consent exception applies, people must be able to ask for human intervention, explain their position and challenge the decision. A later appeal does not change how the original decision was made. Other data protection duties still apply."
            ]
          ],
          [
            "Who is responsible under the EU AI Act?",
            [
              "For high-risk AI systems, Article 14 requires providers to design their systems so that people can oversee them effectively. Under Article 26, organisations using these systems must give the job to people with the right skills, training, authority and support. They need to understand the system’s limits, question its recommendations and know how to stop it safely when necessary.",
              "Under the amended timetable, these duties generally apply from 2 December 2027 to high-risk uses listed in Annex III, including certain recruitment systems. For high-risk AI systems that are products or safety components covered by Article 6(1) and Annex I, the corresponding date is 2 August 2028. Check how your system is classified and whether exceptions or transitional rules apply. Other parts of the Act have different start dates."
            ]
          ],
          [
            "What does management approve under NIS2?",
            [
              "Whether NIS2 applies to your organisation depends on your sector, size and the national rules that put the directive into effect. Under Article 20, the management bodies of covered organisations must approve cybersecurity risk management measures and oversee their implementation. Article 21 covers measures such as access controls and incident handling. Neither article requires a manager to sign off every AI response.",
              "For example, an AI assistant could prepare a request for access to files. The person responsible for those files checks who needs access, which files they need and for how long. Keep a record proportionate to the risk and test that access ends when it should. The voluntary NIST AI Risk Management Framework and the ISO/IEC 42001 standard can help you assign responsibilities. Check which local rules apply to your organisation."
            ]
          ]
        ],
        "exercise": "This week, pick one action and rehearse it with fictional data. Ask a colleague to show you what the reviewer sees. Change one critical detail after approval and check that the action stays on hold. If it goes ahead, agree who will fix the problem and when you will test it again."
      },
      "he": {
        ...approvalRevision,
        "title": "מתי החלטה של בינה מלאכותית דורשת אישור אנושי?",
        "summary": "מתי דרוש אישור אנושי לפעולה של AI? נסו להחליט אם להעביר החזר של 900 אירו והכירו את דרישות ה־GDPR, דירקטיבת NIS2 וחוק הבינה המלאכותית האירופי.",
        "intro": "אישרתם החזר של 900 אירו ללקוח. חמש דקות אחר כך עוזר ה־AI עדכן את פרטי חשבון הבנק בעקבות מייל חדש. על המסך עדיין כתוב ״מאושר״. מה בעצם אישרתם?",
        "sections": [
          [
            "איפה כדאי לעצור ולבקש אישור?",
            [
              "כשמשלבים אדם בתהליך קבלת ההחלטות של מערכת בינה מלאכותית (Human in the Loop), חשוב שתהיה לו אפשרות לבדוק מה המערכת עומדת לעשות, לשנות את ההחלטה או לעצור את הפעולה בזמן. בדוגמה שלנו כדאי לקשור את האישור להזמנה, לסכום ההחזר, לזהות מקבל הכסף ולפרטי החשבון. אם אחד הפרטים משתנה, עוצרים את ההעברה. מוודאים את השינוי עם הלקוח דרך פרטי קשר שכבר שמורים אצלכם, ורק אז מבקשים אישור מחדש.",
              "כדי להחליט איפה נחוצה בדיקה, שאלו מי עלול להיפגע מטעות, כמה זמן יחלוף עד שמישהו יבחין בה והאם אפשר לתקן את הנזק."
            ],
            [
              "במיון פניות לפי נושא קל בדרך כלל לתקן טעות. אפשר להתחיל בבדיקה מדגמית ולאפשר לעובדים להעביר פנייה לצוות אחר.",
              "לפני ששולחים הצעת מחיר מחייבת, מעבירים החזר כספי חריג או נותנים גישה לתיק של לקוח, כדאי להראות למי שמוסמך לאשר את הפעולה בדיוק מה ישתנה ולבקש את אישורו.",
              "אם שני מסמכים סותרים זה את זה או שחסרה אסמכתה, משאירים את הפעולה בהמתנה. קבעו מראש מי יטפל במקרה כזה כשהאחראי בחופשה."
            ]
          ],
          [
            "מתי האישור הופך לחותמת גומי?",
            [
              "אשת מכירות מקבלת הצעת מחיר מוכנה לשליחה. במערכת שמורים שני מחירונים, והתוקף של אחד מהם כבר פג. אם היא רואה רק את הסכום הסופי, איך תדע באיזה מחירון השתמש עוזר ה־AI? הציגו לצד הסכום את השורה המתאימה במחירון, את תאריכי התוקף שלו ואת ההנחה שניתנה. תנו לה זמן לבדוק את הפרטים ואפשרות להחזיר את ההצעה לתיקון.",
              "אחרי עשרות הצעות מדויקות, גם עובדת מנוסה עלולה להתרגל לאשר את המחיר שהמערכת מציעה. אם מודדים אותה רק לפי מהירות הטיפול, מה יקרה כשתרצה לעצור ולבדוק הנחה חריגה?",
              "נסו את זה עם הצעת מחיר לדוגמה. הזינו מחיר מהמחירון הישן ובדקו אם העובדת מזהה את הטעות ומצליחה לעצור את השליחה. כדאי למדוד כמה טעויות חמקו מהבדיקה וכמה זמן עבר עד שמישהו טיפל במקרים חריגים. שיעור אישורים גבוה כשלעצמו לא מעיד על איכות הבדיקה."
            ]
          ],
          [
            "מתי סעיף 22 ל־GDPR חל על החלטה אוטומטית?",
            [
              "נניח שמערכת סינון דוחה מועמד לעבודה בלי שאיש בחן את מועמדותו. ככלל, סעיף 22 ל־GDPR מקנה לאדם זכות שלא להיות כפוף להחלטה שמבוססת אך ורק על עיבוד אוטומטי של מידע אישי, אם יש לה השלכות משפטיות לגביו או שהיא משפיעה עליו באופן משמעותי במידה דומה. גם אם מגייס לוחץ על כפתור האישור, חשוב לבדוק אם הוא באמת מפעיל שיקול דעת ויכול לשנות את ההחלטה.",
              "לכלל הזה יש חריגים מוגבלים. בדקו אם ההחלטה נחוצה כדי להתקשר בחוזה עם אותו אדם או לקיים את החוזה, אם חוק של האיחוד האירופי או של מדינה חברה מתיר את ההחלטה וקובע אמצעי הגנה מתאימים, או אם האדם נתן הסכמה מפורשת.",
              "כשמסתמכים על חריג החוזה או על הסכמה מפורשת, יש לאפשר לאדם, בין היתר, לבקש התערבות אנושית, להציג את עמדתו ולערער על ההחלטה. בדיקה בעקבות ערעור אינה משנה את העובדה שההחלטה המקורית התקבלה באופן אוטומטי. יתר החובות הנוגעות להגנת המידע עדיין חלות."
            ]
          ],
          [
            "מה דורש חוק הבינה המלאכותית של האיחוד האירופי?",
            [
              "כשמדובר במערכת שמסווגת בסיכון גבוה, סעיף 14 לחוק הבינה המלאכותית של האיחוד האירופי (EU AI Act) מחייב את הספק לתכנן אותה כך שאפשר יהיה לפקח עליה ביעילות. לפי סעיף 26, הארגון שמשתמש במערכת צריך להפקיד את הפיקוח בידי אנשים שיש להם הכשרה, ידע וסמכות ולתת להם גיבוי. עליהם להבין את מגבלות המערכת, לדעת מתי להתעלם מהמלצה שלה וכיצד לעצור אותה בבטחה.",
              "לפי לוח הזמנים המעודכן, חובות אלה יחולו ככלל מ־2 בדצמבר 2027 על שימושים בסיכון גבוה לפי נספח III, ובהם מערכות מסוימות למיון מועמדים. לגבי מערכות בסיכון גבוה לפי סעיף 6(1) ונספח I, הקשורות למוצרים מפוקחים, המועד הוא 2 באוגוסט 2028. לסעיפים אחרים יש מועדי תחולה שונים. בדקו גם את הסיווג, החריגים והוראות המעבר שחלים על המערכת שלכם."
            ]
          ],
          [
            "מה ההנהלה צריכה לאשר לפי NIS2?",
            [
              "בארגונים הכפופים לחקיקה המקומית שמיישמת את דירקטיבת NIS2, סעיף 20 מחייב את ההנהלה לאשר את האמצעים לניהול סיכוני סייבר ולפקח על יישומם. סעיף 21 עוסק בין היתר בבקרת גישה ובטיפול באירועי סייבר. אין בשני הסעיפים האלה חובה גורפת לאשר כל תשובה של עוזר AI. כדי לדעת אם ההוראות חלות על הארגון שלכם, בדקו בין היתר את ענף הפעילות, את גודל הארגון ואת הדין המקומי.",
              "נניח שעוזר ה־AI מכין בקשה לגישה לתיקייה. מי שאחראי על התיקייה בודק מי זקוק לגישה, לאילו מסמכים ולכמה זמן. מתעדים את ההחלטה במידה הנחוצה ומוודאים שהגישה אכן נחסמת במועד שנקבע. אפשר להיעזר במסגרת של NIST לניהול סיכוני בינה מלאכותית, שהשימוש בה הוא בגדר רשות. גם תקן ISO/IEC 42001 יכול לסייע בחלוקת האחריות."
            ]
          ]
        ],
        "exercise": "בחרו פעולה אחת שהצוות מאשר בשגרה. השתמשו בנתונים בדויים בסביבת תרגול. שנו פרט מהותי אחרי האישור ובדקו אם הפעולה נעצרת. אם היא נמשכת, קבעו מי אחראי לתיקון ומתי בודקים שוב."
      },
      "sv": {
        ...approvalRevision,
        "title": "När behöver en människa granska AI:s förslag?",
        "summary": "När behöver en människa kunna stoppa ett AI-beslut? Se vad GDPR, NIS2 och EU:s AI-förordning kräver. Testa hur ni skulle hantera en återbetalning.",
        "intro": "Du godkänner en återbetalning på 900 euro. Fem minuter senare läser AI-assistenten ett nytt mejl och ändrar kontonumret. På skärmen står det fortfarande ”Godkänd”. Skulle du låta betalningen gå igenom?",
        "sections": [
          [
            "Vilka beslut behöver ni kunna stoppa?",
            [
              "Mänsklig kontroll i ett arbetsflöde med AI (human in the loop) innebär att en person har tid, underlag och mandat att ifrågasätta, ändra eller stoppa ett förslag innan det genomförs. Vid en återbetalning bör godkännandet gälla en viss beställning, ett visst belopp, en viss mottagare och ett visst bankkonto. Pausa betalningen om någon av uppgifterna ändras. Kontrollera ändringen med mottagaren via de kontaktuppgifter ni redan har. Begär sedan ett nytt godkännande.",
              "Börja med att tänka igenom följderna av ett misstag. Vem kan drabbas? Hur snabbt skulle ni upptäcka felet? Går det att rätta till?"
            ],
            [
              "När AI sorterar supportärenden kan det räcka med stickprov, förutsatt att det är lätt att flytta ett ärende som hamnat fel.",
              "Inför en bindande offert, en ovanlig återbetalning eller ett beslut om åtkomst till kundfiler behöver den som får godkänna åtgärden se exakt vad som kommer att hända.",
              "Om två uppgifter motsäger varandra eller en obligatorisk kontroll misslyckas, låt ärendet vänta. Bestäm i förväg vem som tar över om den som brukar granska är borta."
            ]
          ],
          [
            "Varför räcker det inte med en knapp för godkännande?",
            [
              "Det finns två prislistor i säljsystemet. Den ena gäller inte längre. Om säljaren bara ser AI-assistentens prisförslag blir godkännandet en gissning. Visa prisraden, giltighetstiden och den föreslagna rabatten på samma skärm. Ge säljaren tid att kontrollera uppgifterna och möjlighet att säga nej utan att förlora utkastet.",
              "Efter många korrekta offerter är det lätt att börja lita på prisförslaget utan att kontrollera det. Om ni bara mäter hur fort säljarna jobbar, vem tar sig då tid att undersöka en ovanligt stor rabatt?",
              "Prova att lägga in fel pris i en fiktiv offert. Kan en kollega upptäcka felet, stoppa utskicket och förklara sitt beslut? Följ upp hur ofta fel passerar och hur länge undantagsärenden blir liggande. Andelen godkända offerter säger i sig ganska lite om hur väl kontrollen fungerar."
            ]
          ],
          [
            "När gäller artikel 22 i GDPR?",
            [
              "Tänk på en arbetssökande som automatiskt sorteras bort. Huvudregeln i artikel 22 är att en person har rätt att slippa beslut som enbart bygger på automatiserad behandling av personuppgifter och som får rättsliga följder eller påverkar personen på ett liknande, betydande sätt. Om rekryteraren bara godtar systemets poäng kan beslutet i praktiken fortfarande vara helt automatiserat.",
              "Undantagen är begränsade. Beslutet kan vara nödvändigt för att ingå eller fullgöra ett avtal med personen, ha stöd i EU-rätten eller nationell lag med särskilda skyddsåtgärder eller bygga på uttryckligt samtycke.",
              "Vid avtalsundantaget eller uttryckligt samtycke ska personen bland annat kunna få en människa att pröva beslutet, framföra sin ståndpunkt och bestrida beslutet. En omprövning i efterhand ändrar inte hur det första beslutet fattades. Övriga dataskyddskrav gäller fortfarande."
            ]
          ],
          [
            "Vem ansvarar för kontrollen enligt EU:s AI-förordning?",
            [
              "För AI-system med hög risk ska leverantören enligt artikel 14 utforma systemet så att människor kan utöva en effektiv kontroll. Enligt artikel 26 ska verksamheten som använder systemet utse personer med rätt kompetens, utbildning, befogenheter och stöd. De behöver förstå systemets begränsningar, kunna gå emot ett förslag och vid behov stoppa systemet på ett säkert sätt.",
              "Enligt den ändrade tidsplanen börjar de här kraven som huvudregel gälla den 2 december 2027 för högrisksystem enligt bilaga III, däribland vissa rekryteringssystem. För högrisksystem som omfattas av artikel 6.1 och bilaga I, exempelvis vissa säkerhetskomponenter i produkter, är datumet den 2 augusti 2028. Kontrollera vilken riskklass, vilka undantag och vilka övergångsregler som gäller för ert system. Andra delar av förordningen har egna startdatum."
            ]
          ],
          [
            "Vad ska ledningen godkänna enligt NIS2?",
            [
              "Omfattas er verksamhet av NIS2? Det beror bland annat på bransch, storlek och hur direktivet har införts i nationell lag. Enligt artikel 20 ska ledningen i de verksamheter som omfattas godkänna åtgärderna för att hantera cybersäkerhetsrisker och följa upp hur de genomförs. Artikel 21 tar bland annat upp behörigheter och incidenthantering. Ingen av artiklarna kräver att en chef godkänner varje svar från en AI-assistent.",
              "Ni kan till exempel låta assistenten förbereda en begäran om behörighet. En utsedd person kontrollerar vem som behöver tillgång till vilka filer och hur länge. Anpassa dokumentationen till risken och testa att åtkomsten verkligen upphör i tid.",
              "Det frivilliga ramverket NIST AI Risk Management Framework och standarden ISO/IEC 42001 kan hjälpa er att fördela ansvaret. Kontrollera också vilka regler som gäller där ni bedriver verksamhet."
            ]
          ]
        ],
        "exercise": "Testa en åtgärd med påhittade uppgifter den här veckan. Be en kollega visa hur skärmen ser ut precis innan ni godkänner åtgärden. Ändra en viktig uppgift efter godkännandet. Kontrollera att åtgärden stoppas. Om den ändå går igenom, bestäm vem som ska rätta till felet och när ni ska testa igen."
      },
      "da": {
        "title": "AI virker. Ved medarbejderne også, hvornår de ikke skal stole på den?",
        "summary": "To prislister, én kunde og et overbevisende udkast. Brug denne korte øvelse til at træne, hvornår en kollega skal godkende, rette eller standse et AI-genereret tilbud.",
        "sections": [
          [
            "Det operationelle hul efter lanceringen",
            "Et salgsteam kan have en god assistent, men stadig kopiere svar til regneark, sende tilbud uden belæg eller omgå godkendelser, fordi mail er hurtigere. Antallet af licenser siger ikke meget om sikkert og effektivt arbejde. Se på, hvad der sker mellem modellens svar og forretningens beslutning."
          ],
          [
            "Planlæg overdragelsen med medarbejderne",
            "Lad salg, økonomi og IT aftale obligatoriske felter, priskilder, godkendelse af undtagelser og kvalitetskrav. Indbyg kontrollen i CRM-systemet. Begræns adgang efter rolle, og giv medarbejderne en klar måde at markere usikkerhed på."
          ],
          [
            "Træn beslutninger, ikke kun prompts",
            "Brug realistiske fiktive sager. Artikel 4 i EU's AI-forordning omhandler AI-færdigheder; undersøg de relevante pligter ud fra den aktuelle konsoliderede tekst, rolle og anvendelse. ISO/IEC 42001 og NIST AI RMF understøtter systematisk risikostyring. Øv eksempelvis:",
            [
              "Rutine: kontrollér kilden, og godkend et korrekt udkast.",
              "Undtagelse: opdag modstridende priser eller manglende data, og bed om gennemgang.",
              "Mistænkelig sag: stop en uventet instruktion i en mail, og rapportér den.",
              "Ændret politik: find en forældet kilde, og kontakt dokumentejeren."
            ]
          ],
          [
            "Mål adoption uden at belønne genveje",
            "Sammenlign godkendte resultater, rettelsestid, eskalationer og gentagne henvendelser med baselinen. Hurtige udkast hjælper ikke, hvis kontrolkøen vokser. Brug så vidt muligt aggregerede driftsmål, og fastlæg passende databeskyttelse, før I indsamler data om individuelle medarbejdere. Forbedr processen sammen med teamet."
          ],
          [
            "Prøv overdragelsen på en workshop",
            "Giv to kolleger en fiktiv henvendelse og to prislister. Den ene er udløbet. Bed den første kollega udarbejde et tilbud og pege på prisen og gyldighedsdatoen. Den anden afgør, om tilbuddet må sendes. Gentag øvelsen uden datoerne. Nu skal tilbuddet blive liggende som kladde. Kollegerne skal kunne sige, hvilken oplysning der mangler, og hvem der skaffer den."
          ]
        ],
        "exercise": "Vælg én AI-understøttet opgave. Bed to medarbejdere håndtere tre fiktive sager: normal, uklar og mistænkelig. Notér kvalitet, kontroltid og tidspunkt for eskalation."
      }
    },
    "sectionSources": [
      [],
      [],
      [
        0,
        1,
        2
      ],
      [],
      []
    ],
    "modified": "2026-11-26"
  }
];
