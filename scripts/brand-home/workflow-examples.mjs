import { agentWorkflowLink } from './agent-workflows.mjs';
import { callUrl, quickCalls } from './call.mjs';
import { projectPaths } from '../home-story.mjs';

const github = 'https://github.com/Popoo2020/';
const portfolio = github + 'Popoo2020/tree/main/';
const examples = [
  ['onboarding', 'private-ai-agents-rag', null],
  ['enquiries', 'roi-check', github + 'Enterprise-Sundai-Bot/blob/main/site/functions/api/contact.js'],
  ['orders', 'shopify-first-order', portfolio + 'case-studies/shopify-launch-workflow'],
  ['briefings', 'roi-check', portfolio + 'case-studies/denmark-in-5-azure'],
  ['incidents', 'cloud-security', github + 'Sentinel-AI-AutoTriage'],
  ['access', 'cloud-security', github + 'Multi-Cloud-Identity-Governance/blob/main/examples/output/failed-removal/report.md'],
  ['approvals', 'private-ai-agents-rag', github + 'Secure-Agent-Control-Plane'],
  ['evidence-review', 'compliance-ai-governance', portfolio + 'ISO42001-AI-Governance-Evidence-Toolkit']
];

const copy = {
  en: {
    heading: "8 project examples",
    measure: "What we’d measure",
    source: "View project",
    language: "in English",
    groups: ["Operations and customer service", "IT, security and compliance"],
    discuss: "Discuss this task",
    items: {
      "onboarding": [
        "New employee onboarding",
        "At Ariel’s Pizza, I connected shifts and daily tasks to WhatsApp. New staff could ask the AI assistant how to do a job.",
        "In a warehouse, a new hire could ask how to check stock, follow the approved steps and flag a discrepancy for a supervisor.",
        "Missed tasks and calls to a supervisor per shift."
      ],
      "enquiries": [
        "Quote preparation and approval",
        "I built a form for SundAI that checks enquiries and forwards them by email.",
        "For a sales team, we could copy order details into the CRM, flag missing quantities and prepare a quote for approval.",
        "Minutes per approved quote. For example, four minutes saved after review on each of 120 quotes would free up eight hours a month."
      ],
      "orders": [
        "Shopify order margins",
        "In my Shopify demo, a €39 order contributes €5.52 towards fixed costs when acquiring the customer costs €8. At €15, the same order is €1.48 in the red before fixed costs.",
        "We could check your figures and test whether a repeated order notification creates a second supplier order.",
        "Contribution per order and duplicate supplier orders."
      ],
      "briefings": [
        "Daily team briefings",
        "For Denmark in 5, I built a workflow that brings sources together and sends the edition an editor approves.",
        "A service manager could turn shift notes into a morning briefing, check the sources and approve it before it goes to staff.",
        "Minutes spent preparing the update and corrections after sending."
      ],
      "incidents": [
        "Microsoft Sentinel incident review",
        "I built a Microsoft Sentinel prototype that summarises incidents and masks sensitive details. In an offline test, a simulated AI recommendation alone could not close the case.",
        "Your analysts could review the summary of a suspicious sign-in and pass the evidence to the next shift. We’d check the decision log before any rollout.",
        "Time to the first reviewed decision and cases reopened."
      ],
      "access": [
        "Access after a role change",
        "In my cloud access simulation, one failed removal stopped three new permissions from being granted.",
        "When someone moves from operations to finance, we could check old access across Microsoft Entra, AWS and Google Cloud before granting new rights.",
        "Old permissions still active after a transfer."
      ],
      "approvals": [
        "Approval rules for AI agents",
        "I built a prototype that checks an AI agent’s permissions and a test tool that flags suspicious instructions in documents.",
        "We could test whether a support agent can read the returns policy but must ask a manager before issuing a refund.",
        "Unauthorised actions allowed and legitimate requests blocked."
      ],
      "evidence-review": [
        "Security questionnaires",
        "I built an AI governance toolkit to document uses, owners and supplier reviews. A separate demo flags outdated cloud evidence.",
        "We could take one customer questionnaire, match answers to records and assign the missing evidence to named colleagues.",
        "Time to respond and questions still missing evidence."
      ],
    }
  },
  he: {
    heading: "8 דוגמאות מפרויקטים",
    measure: "מה נמדוד",
    source: "לפרויקט",
    language: "באנגלית",
    groups: ["תפעול ושירות לקוחות", "מערכות מידע, אבטחה וציות"],
    discuss: "לשיחה על המשימה",
    items: {
      "onboarding": [
        "קליטת עובדים חדשים",
        "במסעדה שלי, Ariel’s Pizza, חיברתי את סידור העבודה והמשימות היומיות ל־WhatsApp. עובדים חדשים יכלו לשאול את עוזר ה־AI איך לבצע משימה.",
        "במחסן, למשל, עובד חדש יוכל לשאול איך סופרים מלאי, לקבל את ההנחיות שאישרתם ולדווח לאחראי על פער בכמויות.",
        "מספר המשימות שהתפספסו והפניות לאחראי בכל משמרת."
      ],
      "enquiries": [
        "הכנת הצעות מחיר ואישורן",
        "בניתי טופס שבודק את פרטי הפנייה באתר ומעביר אותה למייל של העסק.",
        "אצלכם אפשר להעביר את פרטי ההזמנה מהמייל למערכת ניהול הלקוחות, לסמן כמויות חסרות ולהכין הצעת מחיר לאישור איש מכירות.",
        "זמן עבודה לכל הצעה שאושרה. לדוגמה, אם חוסכים ארבע דקות להצעה גם אחרי הבדיקה, ב־120 הצעות בחודש מתפנות שמונה שעות עבודה."
      ],
      "orders": [
        "רווחיות הזמנות ב־Shopify",
        "בהדגמת Shopify שבניתי, מהזמנה בסך 39 אירו נשארים 5.52 אירו כשגיוס לקוח עולה 8 אירו. כשהעלות עולה ל־15 אירו נוצר הפסד של 1.48 אירו. שני החישובים לפני הוצאות קבועות.",
        "אפשר לבדוק את המספרים שלכם ולוודא שהודעה כפולה על אותה הזמנה לא תיצור שתי הזמנות אצל הספק.",
        "הסכום שנותר מכל הזמנה ומספר ההזמנות הכפולות לספק."
      ],
      "briefings": [
        "תדריך יומי לצוות",
        "בפרויקט Denmark in 5 בניתי תהליך שמרכז מקורות ומפיץ את המהדורה שאושרה בעריכה.",
        "מנהל שירות יכול לרכז דיווחי משמרת לתדריך בוקר, לבדוק את המקורות ולאשר את הנוסח לפני ההפצה לצוות.",
        "זמן הכנת התדריך ומספר התיקונים אחרי ההפצה."
      ],
      "incidents": [
        "בדיקת אירועים ב־Microsoft Sentinel",
        "פיתחתי אב־טיפוס ל־Microsoft Sentinel שמסכם אירועים ומסתיר פרטים רגישים. בסימולציה, המלצת ה־AI לבדה לא הספיקה כדי לסגור אירוע.",
        "במקרה של כניסה חשודה לחשבון, צוות האבטחה יוכל לבדוק את התקציר ולהעביר את הממצאים למשמרת הבאה. לפני ההטמעה נבדוק גם איך ההחלטה תועדה.",
        "זמן עד להחלטה ראשונה שנבדקה ומספר האירועים שנפתחו מחדש."
      ],
      "access": [
        "עדכון הרשאות במעבר תפקיד",
        "בסימולציה שבניתי, כשל בהסרת הרשאה אחת עצר מתן שלוש הרשאות חדשות.",
        "כשעובד עובר מתפעול לכספים, אפשר לבדוק אילו הרשאות נשארו לו ב־Microsoft Entra, ב־AWS וב־Google Cloud לפני שנותנים לו גישה חדשה.",
        "מספר ההרשאות הישנות שנותרו פעילות אחרי המעבר."
      ],
      "approvals": [
        "אישור פעולות של סוכני AI",
        "בניתי אב־טיפוס לבדיקת הרשאות של סוכני AI וכלי בדיקה שמסמן הוראות חשודות בתוך מסמכים.",
        "אפשר לבדוק אם העוזר רשאי לקרוא את נוהל ההחזרות ואם הוא נעצר ומבקש אישור מנהל לפני ביצוע זיכוי.",
        "פעולות שאושרו ללא הרשאה ובקשות תקינות שנחסמו בטעות."
      ],
      "evidence-review": [
        "מענה לשאלוני אבטחה",
        "בניתי ערכה לתיעוד השימוש ב־AI, חלוקת האחריות ובדיקת ספקים. בהדגמה נוספת המערכת מזהה מסמכי בקרה בענן שכבר אינם עדכניים.",
        "אפשר להתאים לכל תשובה בשאלון מסמך תומך ולמנות אחראי להשלמת החוסרים.",
        "זמן הכנת המענה ומספר התשובות שעדיין חסר להן תיעוד."
      ],
    }
  },
  sv: {
    heading: "8 projektexempel",
    measure: "Det här kan vi mäta",
    source: "Se projektet",
    language: "på engelska",
    groups: ["Drift och kundservice", "It, säkerhet och regelefterlevnad"],
    discuss: "Prata om uppgiften",
    items: {
      "onboarding": [
        "Introduktion för nyanställda",
        "På min restaurang Ariel’s Pizza kopplade jag schemat och arbetsuppgifterna till WhatsApp. Nyanställda kunde fråga AI-assistenten om våra rutiner.",
        "På ett lager kan en nyanställd fråga hur inventeringen går till, följa era rutiner och rapportera avvikelser till arbetsledaren.",
        "Avbrott för arbetsledaren per pass och missade uppgifter."
      ],
      "enquiries": [
        "Offerter och godkännanden",
        "Jag byggde formuläret på SundAI:s webbplats. Det kontrollerar förfrågningar och skickar dem till rätt mottagare.",
        "Ni skulle kunna få förfrågan registrerad i ert CRM, se vilka uppgifter som saknas och själva godkänna offerten.",
        "Tid per godkänd offert. Om ni sparar fyra minuter per offert efter granskning frigör ni åtta timmar vid 120 offerter i månaden."
      ],
      "orders": [
        "Ordermarginaler i Shopify",
        "I min Shopify-demo ger en fiktiv vara för 39 € ett bidrag på 13,52 €. Kostar det 8 € att värva kunden återstår 5,52 €. Vid 15 € blir det −1,48 €, före fasta kostnader.",
        "Vi kan simulera dubbla ordermeddelanden tillsammans med leverantören.",
        "Täckningsbidrag per order och antal dubbelbeställningar."
      ],
      "briefings": [
        "Dagliga lägesrapporter",
        "För Denmark in 5 byggde jag ett flöde som samlar in källmaterial och skickar ut den utgåva som redaktören har godkänt.",
        "En arbetsledare kan samla skiftanteckningar i en morgonrapport, kontrollera källorna och godkänna utskicket.",
        "Tid för sammanställningen och antal rättelser efter utskick."
      ],
      "incidents": [
        "Incidenthantering i Microsoft Sentinel",
        "Jag byggde en prototyp för Microsoft Sentinel som sammanfattar incidenter och döljer känsliga uppgifter. I ett simulerat test räckte AI:s rekommendation inte för att avsluta ärendet.",
        "Vid en misstänkt inloggning kan en analytiker granska sammanfattningen och lämna över underlaget till nästa skift. Vi kontrollerar hur beslutet loggas innan ni börjar använda systemet.",
        "Tid till första beslut efter granskning och antal återöppnade ärenden."
      ],
      "access": [
        "Behörigheter vid rollbyte",
        "I min demo stoppades tre nya behörigheter när en gammal inte gick att ta bort.",
        "När någon byter roll eller slutar kan vi kontrollera tidigare behörigheter och godkännanden i Azure, AWS och Google Cloud.",
        "Antal behörigheter som felaktigt finns kvar."
      ],
      "approvals": [
        "Godkännanden för AI-agenter",
        "Jag byggde en prototyp som kontrollerar AI-agenters behörigheter och ett testverktyg som flaggar misstänkta instruktioner i dokument.",
        "Vi kan testa att assistenten får läsa returvillkoren men måste få en chefs godkännande för att betala tillbaka pengar.",
        "Otillåtna åtgärder som släpps igenom och giltiga förfrågningar som stoppas."
      ],
      "evidence-review": [
        "Svar på säkerhetsfrågor",
        "Jag tog fram mallar som dokumenterar hur AI används och vem som ansvarar. Min molndemo flaggar för inaktuella underlag.",
        "Vi skulle kunna gå igenom kundens frågeformulär och granska leverantörernas åtkomst till era system.",
        "Antal saknade underlag och arbetstid för att besvara frågorna."
      ],
    }
  },
  da: {
    heading: "8 eksempler fra projekter",
    measure: "Det kan vi måle",
    source: "Se projektet",
    language: "på engelsk",
    groups: ["Drift og kundeservice", "It, sikkerhed og compliance"],
    discuss: "Tal om opgaven",
    items: {
      "onboarding": [
        "Introduktion af nye medarbejdere",
        "På min restaurant Ariel’s Pizza koblede jeg vagtplanen og arbejdsopgaverne til WhatsApp. Nye medarbejdere kunne spørge AI-assistenten om vores rutiner.",
        "På et lager kan en ny medarbejder spørge, hvordan man tæller varer, følge jeres vejledning og melde afvigelser til den ansvarlige.",
        "Afbrydelser pr. vagt for vagtlederen og antal glemte opgaver."
      ],
      "enquiries": [
        "Udarbejdelse og godkendelse af tilbud",
        "Jeg byggede formularen på SundAI’s hjemmeside. Den tjekker henvendelser og sender dem til den rette modtager.",
        "I kunne få forespørgslen registreret i jeres CRM, se, hvilke oplysninger der mangler, og selv godkende tilbuddet.",
        "Tid pr. godkendt tilbud. Sparer I fire minutter pr. tilbud efter gennemgang, frigør I otte timer ved 120 tilbud om måneden."
      ],
      "orders": [
        "Avance på ordrer i Shopify",
        "I min Shopify-demo giver en fiktiv vare til 39 € et bidrag på 13,52 €. Koster det 8 € at skaffe kunden, er der 5,52 € tilbage. Ved 15 € bliver det −1,48 € før faste omkostninger.",
        "Vi kan simulere dobbelte ordrebeskeder sammen med leverandøren.",
        "Dækningsbidrag pr. ordre og antal dobbeltbestillinger."
      ],
      "briefings": [
        "Daglige statusrapporter",
        "Til Denmark in 5 byggede jeg et forløb, der samler kildemateriale og sender den udgave, som redaktøren har godkendt.",
        "En teamleder kan samle vagtnoter i en morgenbriefing, tjekke kilderne og godkende teksten før udsendelse.",
        "Tid til forberedelse og antal rettelser efter udsendelse."
      ],
      "incidents": [
        "Hændelser i Microsoft Sentinel",
        "Jeg byggede en prototype til Microsoft Sentinel, der opsummerer hændelser og skjuler følsomme oplysninger. I en simulering var en anbefaling fra AI ikke nok til at lukke sagen.",
        "Ved et mistænkeligt login kan en analytiker gennemgå resuméet og give oplysningerne videre til næste vagt. Inden I tager løsningen i brug, tjekker vi, hvordan beslutningen bliver logget.",
        "Tid til første beslutning efter gennemgang og antal genåbnede sager."
      ],
      "access": [
        "Adgang ved jobskifte",
        "I min demo blev tre nye adgangsrettigheder blokeret, da en gammel ikke kunne fjernes.",
        "Når nogen skifter rolle eller stopper, kan vi tjekke adgangsrettigheder og godkendelser i Azure, AWS og Google Cloud.",
        "Antal rettigheder, der skulle være fjernet."
      ],
      "approvals": [
        "Godkendelser for AI-agenter",
        "Jeg byggede en prototype, der tjekker AI-agenters rettigheder, og et testværktøj, der markerer mistænkelige instruktioner i dokumenter.",
        "Vi kan teste, om assistenten må læse returreglerne, men skal have en leders godkendelse for at udbetale penge.",
        "Handlinger uden tilladelse, der går igennem, og gyldige forespørgsler, der bliver afvist."
      ],
      "evidence-review": [
        "Svar på sikkerhedsspørgsmål",
        "Jeg lavede skabeloner til at dokumentere, hvordan I bruger AI, og hvem der har ansvaret. Min cloud-demo markerer forældet dokumentation.",
        "Vi kunne gennemgå kundens spørgeskema og tjekke, hvilke systemer jeres leverandører har adgang til.",
        "Manglende dokumentation og arbejdstid brugt på at svare."
      ],
    }
  },
};

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export function workflowExamples(locale, planner) {
  const base = locale === 'en' ? '/' : '/' + locale + '/';
  const agents = agentWorkflowLink(locale);
  const assistants = {en:'Internal AI assistants', he:'עוזרי AI לעובדים', sv:'Interna AI-assistenter', da:'Interne AI-assistenter'};
  const governance = {en:'Request a governance quote', he:'להצעת מחיר לליווי ובקרה', sv:'Begär offert på AI-styrning', da:'Få et tilbud på AI-styring'};
  const links = {
    enquiries: planner,
    'evidence-review': `<a href="${base}governance-quote/#request">${governance[locale]}</a>`,
    onboarding: `<a href="${base}services/private-ai-agents-rag/">${assistants[locale]}</a>`,
    approvals: `<a href="${agents.url}">${escape(agents.title)}</a>`
  };
  const c = copy[locale];
  const rows = examples.map(([key, topic, url]) => {
    const [title, built, use, metric] = c.items[key].map(escape);
    const quick = quickCalls[locale];
    const action = topic === 'roi-check' ? quick.topics[topic].label + ' · ' + quick.duration : c.discuss;
    const proofLang = url ? 'en' : locale;
    const label = c.source + (proofLang === locale ? '' : ' (' + c.language + ')');
    return `<details class="pc-course biz-case" id="example-${key}">
      <summary><strong>${title}</strong><i aria-hidden="true"></i></summary>
      <div class="pc-course-body">
        <p>${built}</p><p>${use}</p>
        <p class="biz-measure"><b>${c.measure}</b> ${metric}</p>
        <div class="biz-links">
          <a href="${callUrl(locale,topic,'example-'+key)}">${action}</a>
          <a href="${url || projectPaths[proofLang]}" hreflang="${proofLang}">${label}</a>
          ${links[key] || ''}
        </div>
      </div>
    </details>`;
  });
  return `<section id="evidence" aria-labelledby="examples-title">
    <div class="biz-examples" id="examples" role="region" aria-labelledby="examples-title">
      <details class="biz-library">
        <summary id="examples-title">${c.heading}<i aria-hidden="true"></i></summary>
        <div class="biz-groups">${c.groups.map((group, i) =>
          `<div class="biz-group"><h3>${group}</h3>${rows.slice(4*i,4*i+4).join('')}</div>`).join('')}
        </div>
      </details>
    </div>
  </section>`;
}
