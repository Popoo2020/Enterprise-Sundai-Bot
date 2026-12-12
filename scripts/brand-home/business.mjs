import { onboardingCostsId, projectPaths } from '../home-story.mjs';
import { backgroundDialog, backgroundUrl } from './founder-background.mjs';
import { resultsSection } from './results.mjs';
import { workflowExamples } from './workflow-examples.mjs';
import { accessReport, reportUrl } from './access-report.mjs';
import { providerCollaboration } from './provider-collaboration.mjs';
import { agentWorkflowLink } from './agent-workflows.mjs';
import { ericProfilePaths } from './eric-profile.mjs';
import { profileCopy } from './eric-profile-copy.mjs';
import { callUrl } from './call.mjs';

const serviceSlugs = ['secure-ai-automation','compliance-ai-governance','private-ai-agents-rag','cloud-security'];
const copy = {
  en: {
    category: "Secure by design · Economics &amp; GRC",
    title: ["Should you automate it at all?"],
    offer: "Before writing a line of code, we weigh real time saved against setup, upkeep, and compliance (ISO, GDPR, EU AI Act).",
    design: "If the long-term numbers and security don’t add up, we tell you not to build it.",
    savingsLink: "How one business cut onboarding and training costs by about 73%",
    background: "Projects & training",
    providerCall: "Plan an access test · 20 min free",
    team: "Our team", growth: "Founder-led · Multidisciplinary practice",
    name: 'Eric Ariel Rimón', role: 'Founder of SundAI',
    experience: "Over a decade building businesses and leading teams, combining hands-on cybersecurity, AI, and GRC (ISO, GDPR, EU AI Act) with a background in psychology and economics.",
    lead: "I design <strong>secure systems people can use</strong> and check that they <strong>make financial sense over time</strong>.",
    result: "My Microsoft Sentinel prototype passed <strong>48 automated tests</strong>.",
    demo: "See 7 access tests",
    servicesTitle: "Business services", planner: "Plan a workflow",
    services: [
      ["Secure AI automation", "Prepare a quote from an enquiry and send it to a colleague for approval.", "See the quote workflow"],
      ["AI governance", "Review a supplier’s access and document who approves it.", "Request a review"],
      ["Internal AI assistants", "Find the right procedure in documents the employee can read.", "Explore AI assistants"],
      ["Cloud security", "Limit AI to read-only access and check activity logs.", "Explore cloud security"]
    ],
    call: "Free 20-min call · No obligation",
    partner: "For IT providers"
  },
  he: {
    category: "בנייה מאובטחת · כלכלה ו-GRC",
    title: ["האם האוטומציה בכלל משתלמת לכם?"],
    offer: "לפני שכותבים שורת קוד, אנחנו מודדים זמן שנחסך מול עלות הקמה, תחזוקה וסיכוני אבטחה (ISO, GDPR, EU AI Act).",
    design: "אם המספרים והגנת המידע לא מסתדרים לטווח ארוך, אנחנו ממליצים לא לבנות.",
    savingsLink: "איך עסק אחד חסך כ־73% בעלויות הקליטה והחפיפה",
    background: "פרויקטים והכשרות",
    providerCall: "תכנון בדיקת הרשאות · 20 דקות חינם",
    team: "הצוות שלנו", growth: "משרד בוטיק לאוטומציה מאובטחת ולהדרכות AI",
    name: profileCopy.he.name, role: 'מייסד SundAI',
    experience: "כבר יותר מעשור אני מקים עסקים ומנהל צוותים. ב־SundAI אני מלווה אתכם אישית, מהפגישה עם ההנהלה ועד להדרכת הצוות שעובד עם המערכת.",
    lead: "נבדוק <strong>מי רשאי לראות כל מסמך</strong> ומי מאשר שליחה ללקוח. נתאים את הבדיקות לדרישות הרלוונטיות לכם לפי תקני <bdi>ISO</bdi>, ה־<bdi>GDPR</bdi> וה־<bdi>EU AI Act</bdi>.",
    result: "אב־הטיפוס שלי ב־<bdi>Microsoft Sentinel</bdi> עבר <strong>48 בדיקות אוטומטיות</strong>.",
    demo: "לשבע בדיקות ההרשאה",
    servicesTitle: "שירותים לארגונים", planner: "לתכנון תהליך עבודה (באנגלית)",
    services: [
      ["אוטומציה מאובטחת", "הכנת הצעת מחיר מפניית לקוח והעברתה לאישור לפני השליחה.", "לדוגמה של הצעת מחיר"],
      ["ממשל AI ובדיקת ספקים", "בדיקת הגישה שספק מבקש ותיעוד הגורם שמאשר אותה.", "להצעת מחיר לבדיקה"],
      ["עוזרי AI לידע ארגוני", "איתור הנוהל הנכון במסמכים שהעובד רשאי לקרוא.", "להיכרות עם עוזרי AI"],
      ["אבטחת ענן", "הגבלת הגישה של העוזר לקריאה בלבד ובדיקת יומן הפעולות.", "לשירותי אבטחת ענן"]
    ],
    call: "שיחת היכרות · 20 דקות חינם וללא התחייבות",
    partner: "לספקי IT"
  },
  sv: {
    category: "Inbyggd säkerhet · Ekonomi &amp; GRC",
    title: ["Lönar det sig ens att automatisera?"],
    offer: "Innan vi bygger något väger vi sparad tid mot kostnad, drift och regelverk (ISO, GDPR, EU AI Act).",
    design: "Om kalkylen och säkerheten inte håller på sikt säger vi ifrån.",
    savingsLink: "Så sänkte ett företag kostnaderna för introduktion och upplärning med cirka 73 %",
    background: "Projekt och utbildning",
    providerCall: "Planera ett behörighetstest · 20 min gratis",
    team: "Vårt team", growth: "Grundarledd · Tvärvetenskaplig expertis",
    name: 'Eric Ariel Rimón', role: 'Grundare av SundAI',
    experience: "Över ett decennium av att bygga företag och leda team, i kombination med praktisk erfarenhet av cybersäkerhet, AI, GRC (ISO, GDPR, EU AI Act) samt psykologi och ekonomi.",
    lead: "Jag bygger <strong>säkra system som är lätta att använda</strong> och som <strong>lönar sig på sikt</strong>.",
    result: "Min Microsoft Sentinel-prototyp klarade <strong>48 automatiserade tester</strong>.",
    demo: "Se 7 behörighetstester",
    servicesTitle: "Tjänster för företag", planner: "Planera ett arbetsflöde",
    services: [
      ["Säker AI-automatisering", "Skapa ett offertutkast från en förfrågan och låt en kollega godkänna det.", "Se hur offerten godkänns"],
      ["AI-styrning", "Granska leverantörens åtkomst och dokumentera vem som godkänner den.", "Begär offert på en granskning"],
      ["Interna AI-assistenter", "Hitta rätt rutin i dokument som medarbetaren får läsa.", "Utforska AI-assistenter"],
      ["Molnsäkerhet", "Ge AI enbart läsbehörighet och kontrollera aktivitetsloggarna.", "Läs om molnsäkerhet"]
    ],
    call: "Gratis samtal · 20 min utan förpliktelser",
    partner: "För it-leverantörer"
  },
  da: {
    category: "Indbygget sikkerhed · Økonomi &amp; GRC",
    title: ["Kan det overhovedet betale sig at automatisere?"],
    offer: "Før vi bygger noget, vejer vi sparet tid op mod opsætning, drift og compliance (ISO, GDPR, EU AI Act).",
    design: "Hvis økonomien og sikkerheden ikke holder på lang sigt, siger vi fra.",
    savingsLink: "Sådan sænkede en virksomhed udgifterne til introduktion og oplæring med ca. 73 %",
    background: "Projekter og kurser",
    providerCall: "Planlæg en adgangstest · 20 min. gratis",
    team: "Vores team", growth: "Stifterledet · Tværfaglig ekspertise",
    name: 'Eric Ariel Rimón', role: 'Stifter af SundAI',
    experience: "Over et årti med at opbygge virksomheder og lede teams, kombineret med praktisk erfaring i cybersikkerhed, AI, GRC (ISO, GDPR, EU AI Act) samt psykologi og økonomi.",
    lead: "Jeg bygger <strong>sikre system, der er lette at bruge</strong> og <strong>betaler sig på sigt</strong>.",
    result: "Min Microsoft Sentinel-prototype bestod <strong>48 automatiserede tests</strong>.",
    demo: "Se 7 adgangstest",
    servicesTitle: "Ydelser til virksomheder", planner: "Planlæg en arbejdsgang",
    services: [
      ["Sikker AI-automatisering", "Lav et tilbud ud fra en forespørgsel, og få det godkendt af en kollega.", "Se, hvordan tilbuddet godkendes"],
      ["AI-styring", "Gennemgå leverandørens adgang, og dokumentér, hvem der godkender den.", "Få et tilbud på en gennemgang"],
      ["Interne AI-assistenter", "Find den rette vejledning i dokumenter, som medarbejderen må læse.", "Udforsk AI-assistenter"],
      ["Cloudsikkerhed", "Giv kun AI læseadgang, og gennemgå aktivitetsloggene.", "Læs om cloudsikkerhed"]
    ],
    call: "Gratis og uforpligtende samtale · 20 min.",
    partner: "For it-leverandører"
  }
};

const icons = {
  'compliance-ai-governance': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 3.5 5.8v6.1c0 5.2 3.6 8.4 8.5 10.1 4.9-1.7 8.5-4.9 8.5-10.1V5.8L12 2Zm-4 10 2.7 2.7 5.7-6"/></svg>',
  'cloud-security': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h18v13H3zM8 21h8M10 18v3m4-3v3M6 8h2m2 0h2M7 14l3-3 3 2 3-3 2 2"/></svg>',
  'secure-ai-automation': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h6v6H3zM15 15h6v6h-6zM10 6h5a3 3 0 0 1 3 3v4m-3-3 3 3 3-3M14 18H9a3 3 0 0 1-3-3v-4"/></svg>',
  'private-ai-agents-rag': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h14a2 2 0 0 1 2 2v8H9l-6 4V4Zm5 4h6m-6 3h4m1 7h4l4 3V9"/></svg>'
};

function offerHeading(c, call, locale) {
  return `<header class="biz-heading">
  <div class="biz-question">
    <p class="biz-category">${c.category}</p>
    <h2 id="biz-title">${c.title.map(line => `<span>${line}</span>`).join(' ')}</h2>
    <p class="biz-offer">${c.offer}</p>
    <p class="biz-offer">${c.design}</p>
    <a href="${projectPaths[locale]}#${onboardingCostsId}">${c.savingsLink}</a>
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
    <a class="fr-action" href="${call}">${c.call}</a>
    <a class="biz-partner" href="#it-providers">${c.partner}</a>
  </div>
</header>`;
}

export function businessSection(locale, base, providerArt) {
  const plannerLang = locale === 'he' ? 'en' : locale;
  const plannerPath = {en:'tools/project-brief', sv:'sv/tjanster', da:'da/ydelser'}[plannerLang];
  const c = copy[locale];
  const cards = c.services.map(([name, example, result], i) => {
    const slug = serviceSlugs[i];
    const url = `${base}services/${slug}/`;
    const icon = `<span class="pc-service-icon" aria-hidden="true">${icons[slug]}</span>`;
    if (slug === 'secure-ai-automation') {
      return `<article class="pc-service biz-agent-card">${icon}<h3><a class="biz-agent-primary" href="${url}">${name}</a></h3><p>${example}</p><a class="biz-result biz-agent-detail" href="#example-enquiries">${result}</a></article>`;
    }
    const detailUrl = slug === 'private-ai-agents-rag' ? agentWorkflowLink(locale).url
      : slug === 'compliance-ai-governance' ? `${base}governance-quote/#request` : null;
    if (detailUrl) {
      return `<article class="pc-service biz-agent-card">${icon}<h3><a class="biz-agent-primary" href="${url}">${name}</a></h3><p>${example}</p><a class="biz-result biz-agent-detail" href="${detailUrl}">${result}</a></article>`;
    }
    return `<a class="pc-service" href="${url}">${icon}<h3>${name}</h3><p>${example}</p><strong class="biz-result">${result}</strong></a>`;
  });
  return `<div class="pc-sections pc-business">
    <section class="pc-catalogue" id="organisations" aria-labelledby="biz-title">
      <div class="pc-wrap">
        ${offerHeading(c, callUrl(locale, 'organisations', 'service'), locale)}
        <div class="biz-services-head">
          <h2 id="services-title">${c.servicesTitle}</h2>
          <a href="https://sundaibot.com/${plannerPath}/secure-ai-automation/#planner" hreflang="${plannerLang}">${c.planner}</a>
        </div>
        <div class="biz-grid" role="group" aria-labelledby="services-title">${cards.join('')}</div>
        ${workflowExamples(locale)}
        ${resultsSection(locale)}
      </div>
    </section>
    ${providerCollaboration(locale, c, providerArt)}
    ${accessReport(locale)}
    ${backgroundDialog(locale)}
  </div>`;
}
