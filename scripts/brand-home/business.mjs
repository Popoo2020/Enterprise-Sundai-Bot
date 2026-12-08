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
    offer: "A customer asks about pricing. AI finds the agreed rate in a contract your team can access. A colleague checks the draft before sending it.",
    design: "In 20 minutes, we’ll decide what to test, who needs access and what to record. We’ll plan how to check that the time saved justifies setup, review and upkeep costs.",
    background: "Projects & training",
    providerCall: "Plan an access test · 20 min free",
    team: "Our team", growth: "We plan to start hiring soon.",
    name: 'Eric Ariel Rimón', role: 'Founder of SundAI',
    experience: "I’ve spent over a decade building businesses and leading teams.",
    lead: "I use <strong>Python</strong> and <strong>Microsoft Azure</strong> to automate workflows. I test what happens when someone asks for another client’s data.",
    result: "My Microsoft Sentinel prototype passed <strong>48 automated tests</strong>.",
    demo: "See 7 access tests",
    servicesTitle: "Business services", planner: "Plan a workflow",
    services: [
      ["Secure AI automation", "Prepare a quote from an enquiry and send it to a colleague for approval.", "See the quote workflow"],
      ["AI governance", "Review a supplier’s access and document who approves it.", "Request a review"],
      ["Internal AI assistants", "Find the right procedure in documents the employee can read.", "Explore AI assistants"],
      ["Cloud security", "Limit AI to read-only access and check activity logs.", "Explore cloud security"]
    ],
    call: "Plan your first test · 20 min free",
    partner: "For IT providers"
  },
  he: {
    category: "אוטומציית AI עם אבטחה משלב התכנון · GRC",
    title: ["איפה AI ישתלם לכם?"],
    offer: "לקוח שואל מה המחיר שסוכם. ה־AI מאתר את הסכום בחוזה שהנציג מורשה לקרוא ומכין תשובה. הנציג בודק ושולח.",
    design: "בשיחה של 20 דקות נבחר מה לבדוק, למי לתת גישה ומה לתעד. נגדיר איך למדוד אם החיסכון בזמן מצדיק את עלויות ההקמה, הבקרה והתחזוקה.",
    background: "פרויקטים והכשרות",
    providerCall: "תכנון בדיקת הרשאות · 20 דקות חינם",
    team: "הצוות שלנו", growth: "בקרוב נתחיל לגייס.",
    name: 'אריק אריאל רימון', role: 'מייסד SundAI',
    experience: "כבר יותר מעשור אני מקים ומפתח עסקים ומנהל צוותים.",
    lead: "אני מפתח מערכות AI באמצעות <strong>Python</strong> ו־<strong><bdi>Microsoft Azure</bdi></strong> ובודק מה קורה כשמישהו מבקש מידע על לקוח אחר.",
    result: "אב־הטיפוס שבניתי ל־<bdi>Microsoft Sentinel</bdi> עבר <strong>48 בדיקות אוטומטיות</strong>.",
    demo: "לשבע בדיקות ההרשאה",
    servicesTitle: "שירותים לארגונים", planner: "לתכנון תהליך עבודה (באנגלית)",
    services: [
      ["אוטומציה מאובטחת", "הכנת הצעת מחיר מפניית לקוח והעברתה לאישור לפני השליחה.", "לדוגמה של הצעת מחיר"],
      ["ממשל AI ובדיקת ספקים", "בדיקת הגישה שספק מבקש ותיעוד הגורם שמאשר אותה.", "להצעת מחיר לבדיקה"],
      ["עוזרי AI לידע ארגוני", "איתור הנוהל הנכון במסמכים שהעובד רשאי לקרוא.", "להיכרות עם עוזרי AI"],
      ["אבטחת ענן", "הגבלת הגישה של העוזר לקריאה בלבד ובדיקת יומן הפעולות.", "לשירותי אבטחת ענן"]
    ],
    call: "לתכנון בדיקה ראשונה · 20 דקות חינם",
    partner: "לספקי IT"
  },
  sv: {
    category: "AI-automatisering · Inbyggd säkerhet · GRC",
    title: ["När lönar sig AI?"],
    offer: "En kund frågar om priset. AI hämtar det avtalade priset från ett avtal som medarbetaren får läsa. Medarbetaren granskar svaret och skickar det.",
    design: "På 20 minuter väljer vi vad vi ska testa, vem som behöver åtkomst och vad ni ska dokumentera. Vi bestämmer hur ni kan väga tidsvinsten mot kostnaden för att införa, granska och underhålla lösningen.",
    background: "Projekt och utbildning",
    providerCall: "Planera ett behörighetstest · 20 min gratis",
    team: "Vårt team", growth: "Vi planerar att bli fler inom kort.",
    name: 'Eric Ariel Rimón', role: 'Grundare av SundAI',
    experience: "I över tio år har jag startat och utvecklat företag och lett team.",
    lead: "Jag bygger AI-flöden med <strong>Python</strong> och <strong>Microsoft Azure</strong>. Jag testar vad som händer när någon ber om en annan kunds uppgifter.",
    result: "Min prototyp för Microsoft Sentinel klarade <strong>48 automatiska tester</strong>.",
    demo: "Se 7 behörighetstester",
    servicesTitle: "Tjänster för företag", planner: "Planera ett arbetsflöde",
    services: [
      ["Säker AI-automatisering", "Skapa ett offertutkast från en förfrågan och låt en kollega godkänna det.", "Se hur offerten godkänns"],
      ["AI-styrning", "Granska leverantörens åtkomst och dokumentera vem som godkänner den.", "Begär offert på en granskning"],
      ["Interna AI-assistenter", "Hitta rätt rutin i dokument som medarbetaren får läsa.", "Utforska AI-assistenter"],
      ["Molnsäkerhet", "Ge AI enbart läsbehörighet och kontrollera aktivitetsloggarna.", "Läs om molnsäkerhet"]
    ],
    call: "Planera ett första test · 20 min gratis",
    partner: "För it-leverantörer"
  },
  da: {
    category: "AI-automatisering · Indbygget sikkerhed · GRC",
    title: ["Hvor kan AI betale sig?"],
    offer: "En kunde spørger om prisen. AI finder den aftalte pris i en kontrakt, som medarbejderen har adgang til. Medarbejderen tjekker svaret og sender det.",
    design: "På 20 minutter vælger vi, hvad vi vil teste, hvem der skal have adgang, og hvad I skal dokumentere. Vi aftaler, hvordan I kan veje tidsgevinsten op mod udgifter til opsætning, kontrol og vedligeholdelse.",
    background: "Projekter og kurser",
    providerCall: "Planlæg en adgangstest · 20 min. gratis",
    team: "Vores team", growth: "Vi regner med at udvide teamet snart.",
    name: 'Eric Ariel Rimón', role: 'Stifter af SundAI',
    experience: "I over ti år har jeg startet og udviklet virksomheder og ledet teams.",
    lead: "Jeg bygger AI-løsninger med <strong>Python</strong> og <strong>Microsoft Azure</strong>. Jeg tester, hvad der sker, når nogen beder om en anden kundes oplysninger.",
    result: "Min prototype til Microsoft Sentinel bestod <strong>48 automatiske test</strong>.",
    demo: "Se 7 adgangstest",
    servicesTitle: "Ydelser til virksomheder", planner: "Planlæg en arbejdsgang",
    services: [
      ["Sikker AI-automatisering", "Lav et tilbud ud fra en forespørgsel, og få det godkendt af en kollega.", "Se, hvordan tilbuddet godkendes"],
      ["AI-styring", "Gennemgå leverandørens adgang, og dokumentér, hvem der godkender den.", "Få et tilbud på en gennemgang"],
      ["Interne AI-assistenter", "Find den rette vejledning i dokumenter, som medarbejderen må læse.", "Udforsk AI-assistenter"],
      ["Cloudsikkerhed", "Giv kun AI læseadgang, og gennemgå aktivitetsloggene.", "Læs om cloudsikkerhed"]
    ],
    call: "Planlæg første test · 20 min. gratis",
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
  <div class="biz-team" id="our-team" role="group" aria-labelledby="team-title">
    <div class="biz-team-intro">
      <h2 id="team-title">${c.team}</h2>
      <p>${c.growth}</p>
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
      <p class="biz-result-line">${c.result}</p>
      <div class="biz-proof-links">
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
