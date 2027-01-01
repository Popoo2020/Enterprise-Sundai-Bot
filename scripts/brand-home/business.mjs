import { backgroundDialog, backgroundUrl } from './founder-background.mjs';
import { resultsSection } from './results.mjs';
import { workflowExamples } from './workflow-examples.mjs';
import { accessReport, reportUrl } from './access-report.mjs';
import { providerCollaboration } from './provider-collaboration.mjs';
import { sampleReport } from './sample-report.mjs';
import { ericProfilePaths } from './eric-profile.mjs';
import { profileCopy } from './eric-profile-copy.mjs';
import { callUrl, quickCalls } from './call.mjs';

const serviceSlugs = ['cloud-security', 'compliance-ai-governance', 'compliance-ai-governance'];
const copy = {
  en: {
    category: "Secure by design · Economics &amp; GRC",
    title: ["Should you automate it at all?"],
    offer: "Before writing a line of code, we weigh real time saved against setup, upkeep, and compliance (ISO, GDPR, EU AI Act).",
    design: "If the long-term numbers and security don’t add up, we tell you not to build it.",
    sprintLink: "Is a customer security questionnaire holding up your next deal? <bdi dir='ltr' lang='en'>NIS2 Supplier Evidence Sprint</bdi>",
    background: "Projects & training",
    providerCall: "Plan a pre-launch access review",
    team: "Our team", growth: "Work directly with the founder",
    name: 'Eric Ariel Rimón', role: 'Founder of SundAI',
    experience: "I’ve spent over a decade building businesses and leading teams. I look at each AI system as both a business owner and a cybersecurity specialist.",
    lead: "I check <strong>how much time your team saves and which data your AI can access</strong>. I tailor the review to relevant ISO standards, GDPR and the EU AI Act.",
    result: "My Microsoft Sentinel prototype passed <strong>48 automated tests</strong>.",
    demo: "See 7 access tests",
    automation: "Automate a task in your own tools",
    servicesTitle: "How can we help your business?", planner: "Plan a workflow",
    services: [
      ["AI security and cost review", "We check which data your AI can access, what each task costs and whether you save time once corrections are included.", "A report showing what to fix first"],
      ["Fixes and audit preparation", "We help your team adjust permissions, set rules for AI use and retest the changes. We document the agreed checks for your ISO audit.", "Test results and audit evidence"],
      ["Ongoing AI oversight", "Each month we review changes in access, recurring errors and avoidable costs. We check whether the fixes worked.", "A monthly report with next steps"]
    ],
    partner: "For IT providers"
  },
  he: {
    category: "בנייה מאובטחת · כלכלה ו-GRC",
    title: ["האם האוטומציה בכלל משתלמת לכם?"],
    offer: "לפני שכותבים שורת קוד, אנחנו מודדים זמן שנחסך מול עלות הקמה, תחזוקה וסיכוני אבטחה (ISO, GDPR, EU AI Act).",
    design: "אם המספרים והגנת המידע לא מסתדרים לטווח ארוך, אנחנו ממליצים לא לבנות.",
    sprintLink: "שאלון אבטחה של לקוח מעכב את העסקה הבאה שלכם? <bdi dir='ltr' lang='en'>NIS2 Supplier Evidence Sprint</bdi>",
    background: "פרויקטים והכשרות",
    providerCall: "לבדיקת הרשאות לפני השקה",
    team: "הצוות שלנו", growth: "משרד בוטיק לאבטחת AI ובקרת עלויות",
    name: profileCopy.he.name, role: 'מייסד SundAI',
    experience: "כבר יותר מעשור אני מקים עסקים ומנהל צוותים. היום אני בוחן כל מערכת <bdi>AI</bdi> גם כמנהל עסק וגם כאיש אבטחת מידע.",
    lead: "אני בודק <strong>כמה זמן הצוות שלכם חוסך ולאיזה מידע יש למערכת גישה</strong>. את הבדיקות אני מתאים לדרישות הרלוונטיות לכם לפי תקני <bdi>ISO</bdi>, ה־<bdi>GDPR</bdi> וה־<bdi>EU AI Act</bdi>.",
    result: "אב־הטיפוס שלי ב־<bdi>Microsoft Sentinel</bdi> עבר <strong>48 בדיקות אוטומטיות</strong>.",
    demo: "לשבע בדיקות ההרשאה",
    automation: "לאוטומציה בכלים שכבר יש לכם",
    servicesTitle: "איך אנחנו עוזרים לעסק שלכם?", planner: "לתכנון תהליך עבודה (באנגלית)",
    services: [
      ["בדיקת אבטחה וכדאיות", "נבדוק לאיזה מידע ה־AI שלכם יכול לגשת, כמה עולה כל משימה והאם הצוות חוסך זמן גם אחרי תיקונים.", "דוח עם המלצות לפי סדר עדיפויות"],
      ["תיקון ליקויים והכנה למבדק", "נעזור לצוות לתקן הרשאות, נגדיר כללי שימוש ונבדוק שהתיקונים עובדים. נכין תיעוד למבדק ISO לפי ההיקף שסיכמנו.", "תוצאות בדיקה ותיעוד מסודר"],
      ["ניהול AI ובקרה שוטפת", "נבדוק מדי חודש שינויים בהרשאות, טעויות חוזרות והוצאות מיותרות. נבחן גם את תוצאות התיקונים.", "תמונת מצב חודשית והמלצות להמשך"]
    ],
    partner: "לספקי IT"
  },
  sv: {
    category: "Inbyggd säkerhet · Ekonomi &amp; GRC",
    title: ["Lönar det sig ens att automatisera?"],
    offer: "Innan vi bygger något väger vi sparad tid mot kostnad, drift och regelverk (ISO, GDPR, EU AI Act).",
    design: "Om kalkylen och säkerheten inte håller på sikt säger vi ifrån.",
    sprintLink: "Försenar kundens säkerhetsformulär er nästa affär? <bdi dir='ltr' lang='en'>NIS2 Supplier Evidence Sprint</bdi>",
    background: "Projekt och utbildning",
    providerCall: "Planera en behörighetskontroll",
    team: "Vårt team", growth: "Direktkontakt med grundaren",
    name: 'Eric Ariel Rimón', role: 'Grundare av SundAI',
    experience: "Jag har byggt företag och lett team i över tio år. Jag granskar varje AI-system både som företagare och som specialist på cybersäkerhet.",
    lead: "Jag undersöker <strong>hur mycket tid ni sparar och vilka uppgifter er AI kan läsa</strong>. Jag anpassar granskningen efter relevanta ISO-standarder, GDPR och EU AI Act.",
    result: "Min Microsoft Sentinel-prototyp klarade <strong>48 automatiserade tester</strong>.",
    demo: "Se 7 behörighetstester",
    automation: "Automatisera i era egna verktyg",
    servicesTitle: "Hur kan vi hjälpa ert företag?", planner: "Planera ett arbetsflöde",
    services: [
      ["Säkerhet och lönsamhet", "Vi granskar vilka data er AI kan läsa, vad varje ärende kostar och om ni sparar tid även när ni räknar in rättelser.", "En rapport med prioriterade åtgärder"],
      ["Åtgärder inför revision", "Vi hjälper er att justera behörigheter, sätta regler för AI och testa igen. Vi dokumenterar de kontroller vi enats om inför ISO-revisionen.", "Testresultat och revisionsunderlag"],
      ["Löpande AI-styrning", "Varje månad granskar vi ändrade behörigheter, återkommande fel och onödiga kostnader. Vi följer upp om åtgärderna fungerat.", "En månadsrapport med nästa steg"]
    ],
    partner: "För it-leverantörer"
  },
  da: {
    category: "Indbygget sikkerhed · Økonomi &amp; GRC",
    title: ["Kan det overhovedet betale sig at automatisere?"],
    offer: "Før vi bygger noget, vejer vi sparet tid op mod opsætning, drift og compliance (ISO, GDPR, EU AI Act).",
    design: "Hvis økonomien og sikkerheden ikke holder på lang sigt, siger vi fra.",
    sprintLink: "Forsinker kundens spørgsmål om it-sikkerhed jeres næste aftale? <bdi dir='ltr' lang='en'>NIS2 Supplier Evidence Sprint</bdi>",
    background: "Projekter og kurser",
    providerCall: "Planlæg en adgangskontrol",
    team: "Vores team", growth: "Direkte kontakt med stifteren",
    name: 'Eric Ariel Rimón', role: 'Stifter af SundAI',
    experience: "Jeg har startet virksomheder og ledet teams i over ti år. Jeg ser på hvert AI-system både som virksomhedsejer og som specialist i cybersikkerhed.",
    lead: "Jeg undersøger, <strong>hvor meget tid I sparer, og hvilke data jeres AI kan læse</strong>. Jeg tilpasser gennemgangen til relevante ISO-standarder, GDPR og EU AI Act.",
    result: "Min Microsoft Sentinel-prototype bestod <strong>48 automatiserede tests</strong>.",
    demo: "Se 7 adgangstest",
    automation: "Automatisér i jeres egne værktøjer",
    servicesTitle: "Hvordan kan vi hjælpe jeres virksomhed?", planner: "Planlæg en arbejdsgang",
    services: [
      ["Sikkerhed og økonomi", "Vi tjekker, hvilke data jeres AI kan læse, hvad hver opgave koster, og om I sparer tid, når I tæller rettelser med.", "En rapport med prioriterede tiltag"],
      ["Rettelser før audit", "Vi hjælper jer med at justere adgange, aftale regler for AI og teste igen. Vi dokumenterer de aftalte kontroller til jeres ISO-audit.", "Testresultater og dokumentation"],
      ["Løbende AI-styring", "Hver måned gennemgår vi ændrede adgangsrettigheder, gentagne fejl og unødige udgifter. Vi undersøger, om rettelserne har virket.", "En månedsrapport med næste skridt"]
    ],
    partner: "For it-leverandører"
  }
};

const icons = {
  'compliance-ai-governance': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 3.5 5.8v6.1c0 5.2 3.6 8.4 8.5 10.1 4.9-1.7 8.5-4.9 8.5-10.1V5.8L12 2Zm-4 10 2.7 2.7 5.7-6"/></svg>',
  'cloud-security': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h18v13H3zM8 21h8M10 18v3m4-3v3M6 8h2m2 0h2M7 14l3-3 3 2 3-3 2 2"/></svg>',
  'secure-ai-automation': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h6v6H3zM15 15h6v6h-6zM10 6h5a3 3 0 0 1 3 3v4m-3-3 3 3 3-3M14 18H9a3 3 0 0 1-3-3v-4"/></svg>',
};

function offerHeading(c, locale, base) {
  const quick = quickCalls[locale];
  return `<header class="biz-heading">
  <div class="biz-question">
    <p class="biz-category">${c.category}</p>
    <h2 id="biz-title">${c.title.map(line => `<span>${line}</span>`).join(' ')}</h2>
    <p class="biz-offer">${c.offer}</p>
    <p class="biz-offer">${c.design}</p>
    <a href="${base}evidence-sprint/" hreflang="${locale}">${c.sprintLink}</a>
  </div>
  <div class="biz-team" id="our-team" role="group" aria-labelledby="team-title">
    <div class="biz-team-intro">
      <h2 id="team-title">${c.team}</h2>
      <p>${c.growth}</p>
    </div>
    <div class="biz-founder">
      <img src="/assets/brand-home/eric-ariel-rimon-300.webp"
        srcset="/assets/brand-home/eric-ariel-rimon-300.webp 300w, /assets/brand-home/eric-ariel-rimon-540.webp 540w"
        sizes="(max-width: 520px) 96px, (max-width: 800px) 128px, 156px"
        width="300" height="375" loading="lazy" decoding="async" alt="${c.name}, ${c.role}">
      <div class="biz-identity">
        <h3>${c.name}</h3>
        <p class="biz-role">${c.role}</p>
        <p class="biz-experience">${c.experience}</p>
      </div>
      <p class="biz-lead">${c.lead}</p>
      <p class="biz-result-line">${c.result}</p>
      <div class="biz-proof-links">
        <a href="${ericProfilePaths[locale]}">${profileCopy[locale].aboutLabel}</a>
        <a class="biz-background" href="${backgroundUrl}" aria-haspopup="dialog" aria-controls="founder-background">${c.background}</a>
        <a class="biz-demo" href="${reportUrl}" aria-haspopup="dialog" aria-controls="access-report">${c.demo}</a>
      </div>
    </div>
  </div>
  <div class="biz-actions">
    <a class="fr-action" href="${callUrl(locale, 'roi-check', 'service')}">${quick.topics['roi-check'].label} · ${quick.duration}</a>
    <a class="biz-partner" href="#it-providers">${c.partner}</a>
  </div>
</header>`;
}

export function businessSection(locale, base, providerArt) {
  const plannerLang = locale === 'he' ? 'en' : locale;
  const plannerPath = {en:'tools/project-brief', sv:'sv/tjanster', da:'da/ydelser'}[plannerLang];
  const c = copy[locale];
  const planner = `<a href="https://sundaibot.com/${plannerPath}/secure-ai-automation/#planner" hreflang="${plannerLang}">${c.planner}</a>`;
  const cards = c.services.map(([name, example, result], i) => {
    const slug = serviceSlugs[i];
    const monthly = i === 2;
    const url = `${base}services/${slug}/${monthly ? '#monthly-review' : ''}`;
    const icon = icons[monthly ? 'secure-ai-automation' : slug];
    return `<a class="pc-service"${monthly ? ' id="monthly-oversight"' : ''} href="${url}">
      <span class="pc-service-icon" aria-hidden="true">${icon}</span>
      <h3>${name}</h3><p>${example}</p><strong class="biz-result">${result}</strong>
    </a>`;
  });
  return `<div class="pc-sections pc-business">
    <section class="pc-catalogue" id="organisations" aria-labelledby="services-title">
      <div class="pc-wrap">
        <div class="biz-services-head">
          <h2 id="services-title">${c.servicesTitle}</h2>
          <a href="${base}services/secure-ai-automation/">${c.automation}</a>
        </div>
        <div class="biz-grid" role="group" aria-labelledby="services-title">${cards.join('')}</div>
        ${sampleReport(locale)}
        ${offerHeading(c, locale, base)}
        ${workflowExamples(locale, planner)}
        ${resultsSection(locale, base)}
      </div>
    </section>
    ${providerCollaboration(locale, c, providerArt)}
    ${accessReport(locale)}
    ${backgroundDialog(locale)}
  </div>`;
}
