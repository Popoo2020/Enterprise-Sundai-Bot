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
    lead: "“Is weekend support included?” We check whether your AI can cite the right contract without revealing another client’s rates.",
    demo: "See a sample access report",
    services: [
      ['Secure AI automation', 'AI drafts a reply. An authorised colleague checks and sends it. We measure time and cost per enquiry, including review.', 'See the quote approval workflow'],
      ['AI governance and vendor reviews', 'A vendor wants access to your entire inbox. Get a written review of the risks, the access it needs and who should sign off.', 'Get a quote for a review'],
      ['AI assistants for internal documents', 'Could an assistant show someone a file they cannot open directly? We test with fictional client data and document the results.', 'Explore custom AI agents'],
      ['Cybersecurity and cloud', 'Your assistant needs to read orders. Can it delete them too? We restrict access to reading and check encryption and activity logs.', 'Explore cloud security']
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
    lead: "״האם התמיכה בסוף השבוע כלולה במחיר?״ נבדוק אם עוזר ה־AI שלכם מפנה לסעיף הנכון בחוזה בלי לחשוף תעריפים של לקוח אחר.",
    demo: "לדוח בדיקת הרשאות לדוגמה",
    services: [
      ['אוטומציה מאובטחת', 'ה־AI מכין טיוטת תשובה ללקוח. נציג מוסמך בודק ושולח אותה. נמדוד זמן ועלות לכל פנייה, כולל הבדיקה.', 'כך מכינים הצעת מחיר לאישור'],
      ['ממשל AI ובדיקת ספקים', 'ספק מבקש גישה לכל תיבת הדואר. תקבלו הערכת סיכונים בכתב והמלצה לאיזה מידע לתת גישה ומי צריך לאשר אותה.', 'לקבלת הצעת מחיר לבדיקה'],
      ['עוזרי AI לידע ארגוני', 'האם העוזר יכול להציג לעובד מסמך שאין לו הרשאה לפתוח? נבדוק זאת בעזרת נתוני דמה ונתעד את התוצאות.', 'לפיתוח סוכני AI מותאמים'],
      ['סייבר ואבטחת ענן', 'העוזר צריך לקרוא הזמנות. האם הוא יכול גם למחוק אותן? נגדיר גישה לקריאה בלבד ונבדוק את ההצפנה ואת תיעוד הפעולות.', 'לבדיקת אבטחת הענן']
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
    lead: "”Ingår support på helgerna?” Vi testar om er AI-assistent kan hänvisa till rätt avsnitt i avtalet utan att visa en annan kunds priser.",
    demo: "Se ett exempel på en testrapport",
    services: [
      ['Säker AI-automatisering', 'AI skriver ett svarsutkast. En behörig medarbetare granskar och skickar det. Vi mäter tid och kostnad per ärende, inklusive granskningen.', 'Så kan ni granska och godkänna offerter'],
      ['AI-styrning och leverantörer', 'En leverantör vill läsa hela inkorgen. Ni får en skriftlig riskbedömning och ett förslag på vilken åtkomst ni bör ge och vem som ska godkänna den.', 'Begär offert på en granskning'],
      ['AI för interna dokument', 'Kan AI visa en fil som du saknar behörighet att läsa? Vi testar med fiktiva kunduppgifter och dokumenterar resultatet.', 'Utforska anpassade AI-agenter'],
      ['Cybersäkerhet i molnet', 'Assistenten ska kunna läsa beställningar. Kan den också radera dem? Vi ger den bara läsbehörighet och granskar kryptering och loggar.', 'Läs om molnsäkerhet']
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
    lead: "”Er support i weekenden med i prisen?” Vi tester, om jeres AI-assistent kan henvise til det rigtige sted i aftalen uden at vise en anden kundes priser.",
    demo: "Se et eksempel på en testrapport",
    services: [
      ['Sikker AI-automatisering', 'AI skriver et udkast til et svar. En medarbejder med de rette rettigheder tjekker og sender det. Vi måler tid og pris pr. sag inklusive kontrol.', 'Se, hvordan I kan godkende tilbud'],
      ['AI-styring og leverandører', 'En leverandør vil læse hele indbakken. I får en skriftlig risikovurdering og et forslag til, hvilken adgang I bør give, og hvem der skal godkende den.', 'Få et tilbud på en vurdering'],
      ['AI til interne dokumenter', 'Kan AI vise dig en fil, du ikke har adgang til? Vi afprøver det med fiktive kundedata og dokumenterer resultatet.', 'Se skræddersyede AI-agenter'],
      ['Cybersikkerhed i skyen', 'Assistenten skal kunne læse ordrer. Kan den også slette dem? Vi giver den kun læseadgang og tjekker kryptering og adgangslogge.', 'Læs om sikkerhed i skyen']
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

function offerHeading(c, id, call) {
  return `<header class="biz-heading">
  <div class="biz-question">
    <p class="biz-category">${c.category}</p>
    <h2 id="${id}">${c.title.map(line => `<span>${line}</span>`).join(' ')}</h2>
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
    ${c.partner ? `<a class="biz-partner" href="#it-providers">${c.partner}</a>` : ''}
  </div>
</header>`;
}

export function businessSection(locale, base) {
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
        ${offerHeading(c, 'biz-title', callUrl(locale, 'organisations', 'service'))}
        ${workflowExamples(locale)}
        <div class="biz-grid">${cards.join('')}</div>
      </div>
    </section>
    ${providerCollaboration(locale, c, offerHeading)}
    ${accessReport(locale)}
  </div>`;
}
