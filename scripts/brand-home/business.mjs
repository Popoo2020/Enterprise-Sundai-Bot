import { backgroundDialog, backgroundUrl } from './founder-background.mjs';
import { workflowExamples } from './workflow-examples.mjs';
import { accessReport, reportUrl } from './access-report.mjs';
import { providerCollaboration } from './provider-collaboration.mjs';
import { agentWorkflowLink } from './agent-workflows.mjs';
import { callUrl } from './call.mjs';

const serviceSlugs = ['secure-ai-automation','compliance-ai-governance','private-ai-agents-rag','cloud-security'];
const copy = {
  en: {
    category: "AI automation · Secure by design · GRC",
    title: ["Is it worth automating?"],
    offer: "We pick one task that slows your team down, like preparing quotes. I recommend AI only if the time saved justifies the cost of setup, review, corrections and upkeep.",
    design: "I design the workflow around your products and goals. From day one, we define what AI can read, who approves a quote and what your industry rules require you to record.",
    background: "My background and tests",
    providerCall: "Plan an access test · 20 min free",
    name: 'Eric Ariel Rimón', role: 'Founder of SundAI',
    experience: "I’ve spent over a decade starting and growing businesses and leading teams. In Finland’s public sector, I coordinated onboarding and training for over 45 colleagues.",
    lead: "I build AI tools that search company documents. I test where they fail by giving them outdated prices, misleading instructions or a request for another client’s data.",
    demo: "See a privacy test",
    servicesTitle: "Business services", planner: "Plan a workflow",
    services: [
      ["Secure AI automation", "Prepare a quote from an enquiry and send it to a colleague for approval.", "See the quote workflow"],
      ["AI governance", "Review a supplier’s access and document who approves it.", "Request a review"],
      ["Internal AI assistants", "Find the right procedure in documents the employee can read.", "Explore AI assistants"],
      ["Cloud security", "Limit AI to read-only access and check activity logs.", "Explore cloud security"]
    ],
    call: "Discuss your workflow · 20 min free",
    partner: "For IT providers"
  },
  he: {
    category: "אוטומציית AI עם אבטחה משלב התכנון · GRC",
    title: ["איפה AI ישתלם לכם?"],
    offer: "נבחר משימה שגוזלת זמן, כמו הכנת הצעות מחיר. אמליץ על AI רק אם החיסכון מצדיק את עלויות ההקמה, הבדיקה, התיקונים והתחזוקה לאורך זמן.",
    design: "אני מתאים את התהליך למוצרים וליעדים שלכם. כבר בתכנון נגדיר אילו מסמכים ה־AI רשאי לקרוא, מי מאשר הצעה ומה צריך לתעד לפי הדרישות בענף שלכם.",
    background: "הניסיון והבדיקות שלי",
    providerCall: "תכנון בדיקת הרשאות · 20 דקות חינם",
    name: 'אריק אריאל רימון', role: 'מייסד SundAI',
    experience: "כבר יותר מעשור אני עוסק ביזמות, בפיתוח עסקי ובניהול צוותים. בשירות הציבורי בפינלנד ריכזתי קליטה והדרכה של יותר מ־45 עובדים.",
    lead: "אני בונה כלי AI שמחפשים תשובות במסמכי החברה, ואז מנסה להכשיל אותם בעזרת מחירון ישן, הוראה מטעה בתוך מסמך או בקשה למידע של לקוח אחר.",
    demo: "איך בודקים למי יש גישה",
    servicesTitle: "שירותים לארגונים", planner: "לתכנון תהליך עבודה (באנגלית)",
    services: [
      ["אוטומציה מאובטחת", "הכנת הצעת מחיר מפניית לקוח והעברתה לאישור לפני השליחה.", "לדוגמה של הצעת מחיר"],
      ["ממשל AI ובדיקת ספקים", "בדיקת הגישה שספק מבקש ותיעוד הגורם שמאשר אותה.", "להצעת מחיר לבדיקה"],
      ["עוזרי AI לידע ארגוני", "איתור הנוהל הנכון במסמכים שהעובד רשאי לקרוא.", "להיכרות עם עוזרי AI"],
      ["אבטחת ענן", "הגבלת הגישה של העוזר לקריאה בלבד ובדיקת יומן הפעולות.", "לשירותי אבטחת ענן"]
    ],
    call: "נבדוק מה כדאי לייעל · 20 דקות חינם",
    partner: "לספקי IT"
  },
  sv: {
    category: "AI-automatisering · Inbyggd säkerhet · GRC",
    title: ["När lönar sig AI?"],
    offer: "Vi väljer en uppgift som tar tid, till exempel att ta fram offerter. Jag rekommenderar AI bara om tidsvinsten motiverar kostnaden för att komma igång, granska, rätta och underhålla lösningen.",
    design: "Jag anpassar arbetssättet till era produkter och mål. Redan från början bestämmer vi vilka dokument AI får läsa, vem som godkänner offerten och vad ni behöver dokumentera enligt branschens regler.",
    background: "Min bakgrund och mina tester",
    providerCall: "Planera ett behörighetstest · 20 min gratis",
    name: 'Eric Ariel Rimón', role: 'Grundare av SundAI',
    experience: "Jag har över tio års erfarenhet av företagande, affärsutveckling och teamledning. I Finlands offentliga sektor samordnade jag introduktion och utbildning för över 45 medarbetare.",
    lead: "Jag bygger AI-verktyg som söker svar i företagets dokument. Sedan försöker jag få dem att göra fel med gamla prislistor, vilseledande instruktioner och frågor om andra kunders uppgifter.",
    demo: "Se ett behörighetstest",
    servicesTitle: "Tjänster för företag", planner: "Planera ett arbetsflöde",
    services: [
      ["Säker AI-automatisering", "Skapa ett offertutkast från en förfrågan och låt en kollega godkänna det.", "Se hur offerten godkänns"],
      ["AI-styrning", "Granska leverantörens åtkomst och dokumentera vem som godkänner den.", "Begär offert på en granskning"],
      ["Interna AI-assistenter", "Hitta rätt rutin i dokument som medarbetaren får läsa.", "Utforska AI-assistenter"],
      ["Molnsäkerhet", "Ge AI enbart läsbehörighet och kontrollera aktivitetsloggarna.", "Läs om molnsäkerhet"]
    ],
    call: "Boka ett gratis samtal · 20 min",
    partner: "För it-leverantörer"
  },
  da: {
    category: "AI-automatisering · Indbygget sikkerhed · GRC",
    title: ["Hvor kan AI betale sig?"],
    offer: "Vi vælger en opgave, der tager tid, for eksempel at lave tilbud. Jeg anbefaler kun AI, hvis tidsbesparelsen opvejer udgifterne til opsætning, kontrol, rettelser og vedligeholdelse.",
    design: "Jeg tilpasser løsningen til jeres produkter og mål. Fra starten aftaler vi, hvilke dokumenter AI må læse, hvem der godkender tilbuddet, og hvad I skal dokumentere efter reglerne i jeres branche.",
    background: "Min baggrund og mine test",
    providerCall: "Planlæg en adgangstest · 20 min. gratis",
    name: 'Eric Ariel Rimón', role: 'Stifter af SundAI',
    experience: "Jeg har arbejdet med iværksætteri, forretningsudvikling og teamledelse i over ti år. I den offentlige sektor i Finland koordinerede jeg introduktion og oplæring af over 45 medarbejdere.",
    lead: "Jeg bygger AI-værktøjer, der finder svar i virksomhedens dokumenter. Så prøver jeg at få dem til at fejle med gamle prislister, vildledende instruktioner og spørgsmål om andre kunders oplysninger.",
    demo: "Se en adgangstest",
    servicesTitle: "Ydelser til virksomheder", planner: "Planlæg en arbejdsgang",
    services: [
      ["Sikker AI-automatisering", "Lav et tilbud ud fra en forespørgsel, og få det godkendt af en kollega.", "Se, hvordan tilbuddet godkendes"],
      ["AI-styring", "Gennemgå leverandørens adgang, og dokumentér, hvem der godkender den.", "Få et tilbud på en gennemgang"],
      ["Interne AI-assistenter", "Find den rette vejledning i dokumenter, som medarbejderen må læse.", "Udforsk AI-assistenter"],
      ["Cloudsikkerhed", "Giv kun AI læseadgang, og gennemgå aktivitetsloggene.", "Læs om cloudsikkerhed"]
    ],
    call: "Book en gratis samtale · 20 min.",
    partner: "For it-leverandører"
  }
};

const icons = {
  'compliance-ai-governance': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 3.5 5.8v6.1c0 5.2 3.6 8.4 8.5 10.1 4.9-1.7 8.5-4.9 8.5-10.1V5.8L12 2Zm-4 10 2.7 2.7 5.7-6"/></svg>',
  'cloud-security': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h18v13H3zM8 21h8M10 18v3m4-3v3M6 8h2m2 0h2M7 14l3-3 3 2 3-3 2 2"/></svg>',
  'secure-ai-automation': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h6v6H3zM15 15h6v6h-6zM10 6h5a3 3 0 0 1 3 3v4m-3-3 3 3 3-3M14 18H9a3 3 0 0 1-3-3v-4"/></svg>',
  'private-ai-agents-rag': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h14a2 2 0 0 1 2 2v8H9l-6 4V4Zm5 4h6m-6 3h4m1 7h4l4 3V9"/></svg>'
};

function offerHeading(c, call) {
  return `<header class="biz-heading">
  <div class="biz-question">
    <p class="biz-category">${c.category}</p>
    <h2 id="biz-title">${c.title.map(line => `<span>${line}</span>`).join(' ')}</h2>
    <p class="biz-offer">${c.offer}</p>
    <p class="biz-offer">${c.design}</p>
  </div>
  <div class="biz-founder">
    <img src="/assets/brand-home/eric-ariel-rimon-300.webp"
      srcset="/assets/brand-home/eric-ariel-rimon-300.webp 300w, /assets/brand-home/eric-ariel-rimon-540.webp 540w"
      sizes="(max-width: 520px) 96px, (max-width: 800px) 128px, 156px"
      width="300" height="375" loading="lazy" decoding="async" alt="${c.name}">
    <div class="biz-identity">
      <h3>${c.name}</h3>
      <p class="biz-role">${c.role}</p>
      <p class="biz-experience">${c.experience}</p>
    </div>
    <p class="biz-lead">${c.lead}</p>
    <div class="biz-proof-links">
      <a class="biz-background" href="${backgroundUrl}" aria-haspopup="dialog" aria-controls="founder-background">${c.background}</a>
      <a class="biz-demo" href="${reportUrl}" aria-haspopup="dialog" aria-controls="access-report">${c.demo}</a>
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
        ${offerHeading(c, callUrl(locale, 'organisations', 'service'))}
        <div class="biz-services-head">
          <h2 id="services-title">${c.servicesTitle}</h2>
          <a href="https://sundaibot.com/${plannerPath}/secure-ai-automation/#planner" hreflang="${plannerLang}">${c.planner}</a>
        </div>
        <div class="biz-grid" role="group" aria-labelledby="services-title">${cards.join('')}</div>
        ${workflowExamples(locale)}
      </div>
    </section>
    ${providerCollaboration(locale, c, providerArt)}
    ${accessReport(locale)}
    ${backgroundDialog(locale)}
  </div>`;
}
