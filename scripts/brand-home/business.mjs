import { workflowExamples } from './workflow-examples.mjs';
import { accessReport, reportUrl } from './access-report.mjs';
import { providerCollaboration } from './provider-collaboration.mjs';
import { agentWorkflowLink } from './agent-workflows.mjs';
import { callUrl } from './call.mjs';

const serviceSlugs = ['secure-ai-automation','compliance-ai-governance','private-ai-agents-rag','cloud-security'];
const copy = {
  en: {
    category: 'Governance, risk and compliance (GRC)',
    title: ["Answer clients faster.", "Keep their data separate."],
    offer: "I help IT and service teams test one AI workflow before launch. You get a report showing what passed, what failed and what to fix first.",
    name: 'Eric Ariel Rimón', role: 'Founder of SundAI',
    experience: "I build and test AI access controls. I’ve spent over a decade leading businesses and teams, including a team of 45+ in Finland’s public sector.",
    lead: "For a weekend support request, I test whether AI can cite the right contract without revealing another client’s rates.",
    demo: "See a sample access report",
    servicesTitle: "Business services", planner: "Plan a workflow",
    services: [
      ["Secure AI automation", "Prepare a quote from an enquiry and send it to a colleague for approval.", "See the quote workflow"],
      ["AI governance", "Review a supplier’s access and document who approves it.", "Request a review"],
      ["Internal AI assistants", "Find the right procedure in documents the employee can read.", "Explore AI assistants"],
      ["Cloud security", "Limit AI to read-only access and check activity logs.", "Explore cloud security"]
    ],
    call: "Plan an AI access test · Free 20-min call",
    partner: "For IT providers"
  },
  he: {
    category: 'ממשל, ניהול סיכונים וציות (GRC)',
    title: ["עונים ללקוחות מהר יותר.", "מפרידים בין נתוני הלקוחות."],
    offer: "אני בודק עם צוותי שירות ו־IT תהליך עבודה אחד לפני השקת עוזר ה־AI. תקבלו דוח שמראה מה עבד, מה נכשל ומה כדאי לתקן קודם.",
    name: 'אריק אריאל רימון', role: 'מייסד SundAI',
    experience: "אני מפתח ובודק מנגנוני הרשאות למערכות AI. יש לי יותר מעשור של ניסיון עסקי, כולל ניהול צוות של יותר מ־45 עובדים בשירות הציבורי בפינלנד.",
    lead: "כשלקוח שואל על תמיכה בסוף השבוע, אני בודק אם העוזר מפנה לסעיף הנכון בחוזה בלי לחשוף תעריפים של לקוח אחר.",
    demo: "לדוח בדיקת הרשאות לדוגמה",
    servicesTitle: "שירותים לארגונים", planner: "לתכנון תהליך עבודה (באנגלית)",
    services: [
      ["אוטומציה מאובטחת", "הכנת הצעת מחיר מפניית לקוח והעברתה לאישור לפני השליחה.", "לדוגמה של הצעת מחיר"],
      ["ממשל AI ובדיקת ספקים", "בדיקת הגישה שספק מבקש ותיעוד הגורם שמאשר אותה.", "להצעת מחיר לבדיקה"],
      ["עוזרי AI לידע ארגוני", "איתור הנוהל הנכון במסמכים שהעובד רשאי לקרוא.", "להיכרות עם עוזרי AI"],
      ["אבטחת ענן", "הגבלת הגישה של העוזר לקריאה בלבד ובדיקת יומן הפעולות.", "לשירותי אבטחת ענן"]
    ],
    call: "שיחת תכנון לבדיקת הרשאות · 20 דקות חינם",
    partner: "לספקי IT"
  },
  sv: {
    category: 'Styrning, riskhantering och regelefterlevnad (GRC)',
    title: ["Svara kunderna snabbare.", "Håll kunddata åtskilda."],
    offer: "Jag testar ett AI-flöde med ert it- eller serviceteam före lansering. Rapporten visar vad som fungerade, vad som brast och vad ni bör åtgärda först.",
    name: 'Eric Ariel Rimón', role: 'Grundare av SundAI',
    experience: "Jag utvecklar och testar behörighetskontroller för AI. Jag har över tio års erfarenhet av företagande och har lett en enhet med fler än 45 medarbetare i Finlands offentliga sektor.",
    lead: "När en kund frågar om helgsupport testar jag om AI hänvisar till rätt avsnitt i avtalet utan att visa en annan kunds priser.",
    demo: "Se ett exempel på en testrapport",
    servicesTitle: "Tjänster för företag", planner: "Planera ett arbetsflöde",
    services: [
      ["Säker AI-automatisering", "Skapa ett offertutkast från en förfrågan och låt en kollega godkänna det.", "Se hur offerten godkänns"],
      ["AI-styrning", "Granska leverantörens åtkomst och dokumentera vem som godkänner den.", "Begär offert på en granskning"],
      ["Interna AI-assistenter", "Hitta rätt rutin i dokument som medarbetaren får läsa.", "Utforska AI-assistenter"],
      ["Molnsäkerhet", "Ge AI enbart läsbehörighet och kontrollera aktivitetsloggarna.", "Läs om molnsäkerhet"]
    ],
    call: "Planera ett behörighetstest · Gratis samtal (20 min)",
    partner: "För it-leverantörer"
  },
  da: {
    category: 'Styring, risikohåndtering og compliance (GRC)',
    title: ["Svar kunderne hurtigere.", "Hold kundedata adskilt."],
    offer: "Jeg tester én arbejdsgang med AI sammen med jeres it- eller serviceteam før lancering. Rapporten viser, hvad der virkede, hvad der gik galt, og hvad I bør rette først.",
    name: 'Eric Ariel Rimón', role: 'Stifter af SundAI',
    experience: "Jeg udvikler og tester adgangskontrol til AI. Jeg har over ti års erfaring med at lede virksomheder og har ledet et team på over 45 medarbejdere i den offentlige sektor i Finland.",
    lead: "Når en kunde spørger om weekendsupport, tester jeg, om AI henviser til det rette afsnit i aftalen uden at vise en anden kundes priser.",
    demo: "Se et eksempel på en testrapport",
    servicesTitle: "Ydelser til virksomheder", planner: "Planlæg en arbejdsgang",
    services: [
      ["Sikker AI-automatisering", "Lav et tilbud ud fra en forespørgsel, og få det godkendt af en kollega.", "Se, hvordan tilbuddet godkendes"],
      ["AI-styring", "Gennemgå leverandørens adgang, og dokumentér, hvem der godkender den.", "Få et tilbud på en gennemgang"],
      ["Interne AI-assistenter", "Find den rette vejledning i dokumenter, som medarbejderen må læse.", "Udforsk AI-assistenter"],
      ["Cloudsikkerhed", "Giv kun AI læseadgang, og gennemgå aktivitetsloggene.", "Læs om cloudsikkerhed"]
    ],
    call: "Planlæg en adgangstest · Gratis samtale (20 min.)",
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
    <a class="biz-demo" href="${reportUrl}" aria-haspopup="dialog" aria-controls="access-report">${c.demo}&nbsp;<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 13 13 3M4 3h9v9"/></svg></a>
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
  </div>`;
}
