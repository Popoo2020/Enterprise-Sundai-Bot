const copy = {
  en: {
    title: 'When do the savings cover the cost of AI?',
    intro: 'In this example, saving four minutes on each of 1,500 cases frees up 100 hours a month. Count only the hours you actually stop paying for, at €36 an hour.',
    hours: 'Paid hours you can cut each month',
    spend: 'Monthly cost of AI models and tools',
    assumptions: 'The calculation also includes €500 a month for support and operations, €400 for separate quality checks and a one-off setup cost of €6,000.',
    gross: 'Labour costs avoided per month',
    total: 'Monthly running costs',
    net: 'Monthly cash flow change',
    months: 'Months to recover setup costs',
    never: 'No payback',
    threshold: 'Paid hours needed to cover monthly costs',
    limit: 'Even cutting all 100 paid hours would leave a shortfall.',
    rounding: 'Hours and months are rounded up. The calculation assumes the same results each month.',
    reset: 'Reset example',
    question: 'Would you release this refund?',
    case: 'A supervisor approved a €900 refund for one order. Before payment, an AI assistant updates the bank details using a new email. The amount stays the same. Open a choice to see what happens.',
    options: [
      ['Pay the approved amount', 'The supervisor checked the original account. The same €900 could now go to someone else.'],
      ['Pause the refund and check the new account', 'Keep the payment on hold. Check the original order and verify the recipient independently, using contact details already on file. Ask the authorised reviewer to approve the exact payment again.'],
      ['Ask the sender to confirm by email', 'If someone else controls that inbox, they could confirm their own change. Use a separate, trusted channel to verify the request.']
    ]
  },
  he: {
    title: 'מתי החיסכון מכסה את עלות ה־AI?',
    intro: 'בדוגמה הזו מטפלים ב־1,500 פניות בחודש וחוסכים ארבע דקות בכל פנייה. מתוך 100 השעות שהתפנו, על כמה שעות באמת אפשר להפסיק לשלם? כל שעה כזו חוסכת 36 אירו.',
    hours: 'שעות בתשלום שאפשר לחסוך בחודש',
    spend: 'עלות חודשית של מודלים וכלי AI',
    assumptions: 'החישוב כולל גם 500 אירו בחודש לתפעול ולתמיכה, 400 אירו בחודש לבקרת איכות נפרדת ועלות הקמה חד־פעמית של 6,000 אירו.',
    gross: 'חיסכון חודשי בעלויות עבודה',
    total: 'עלות תפעול חודשית כוללת',
    net: 'שינוי בתזרים החודשי',
    months: 'חודשים עד להחזר עלות ההקמה',
    never: 'אין החזר',
    threshold: 'שעות בתשלום שצריך לחסוך כדי לכסות את ההוצאות החודשיות',
    limit: 'גם חיסכון של כל 100 השעות בתשלום לא יכסה את ההוצאות.',
    rounding: 'מספר השעות והחודשים מעוגל כלפי מעלה. החישוב מניח שהתוצאות יחזרו על עצמן בכל חודש.',
    reset: 'איפוס הדוגמה',
    question: 'האם לאשר את ההחזר?',
    case: 'מנהלת אישרה החזר של 900 אירו על הזמנה אחת. רגע לפני העברת הכסף, עוזר AI עדכן את פרטי חשבון הבנק לפי מייל שהגיע עכשיו. הסכום נשאר זהה. מה הייתם עושים? בחרו אפשרות כדי לראות מה עלול לקרות.',
    options: [
      ['להעביר את הסכום שאושר', 'המנהלת בדקה את החשבון המקורי. עכשיו אותם 900 אירו עלולים להגיע לאדם אחר.'],
      ['לעצור את ההעברה ולבדוק את החשבון החדש', 'משאירים את ההעברה בהמתנה. בודקים את ההזמנה המקורית ומוודאים מי יקבל את הכסף דרך פרטי קשר שכבר שמורים אצלכם. לאחר מכן מבקשים ממי שמוסמך לאשר את ההחזר לבדוק ולאשר מחדש את הסכום ואת פרטי התשלום.'],
      ['להשיב למייל ולבקש אישור מהשולח', 'אם מישהו השתלט על התיבה, הוא עלול לאשר בעצמו את השינוי שביקש. כדאי לאמת את הבקשה בערוץ אחר שאפשר לסמוך עליו.']
    ]
  },
  sv: {
    title: 'När täcker besparingen kostnaden för AI?',
    intro: 'I räkneexemplet sparar ni fyra minuter per ärende. Med 1 500 ärenden i månaden frigör ni 100 timmar. Hur många av dem slipper ni faktiskt betala för? Varje sådan timme sparar 36 euro.',
    hours: 'Betalda timmar ni kan spara per månad',
    spend: 'Månadskostnad för AI-modeller och verktyg',
    assumptions: 'Kalkylen räknar också med 500 euro i månaden för drift och support, 400 euro i månaden för separat kvalitetskontroll och en startkostnad på 6 000 euro.',
    gross: 'Minskade arbetskostnader per månad',
    total: 'Löpande kostnader per månad',
    net: 'Förändring i kassaflödet per månad',
    months: 'Återbetalningstid i månader',
    never: 'Ingen återbetalning',
    threshold: 'Betalda timmar ni behöver spara för att täcka månadskostnaden',
    limit: 'Även om ni sparar alla 100 betalda timmar går kalkylen med underskott.',
    rounding: 'Timmar och månader avrundas uppåt. Kalkylen bygger på att utfallet blir detsamma varje månad.',
    reset: 'Återställ exemplet',
    question: 'Skulle du godkänna återbetalningen?',
    case: 'En chef har godkänt en återbetalning på 900 euro för en beställning. Precis före utbetalningen ändrar en AI-assistent kontouppgifterna utifrån ett nytt mejl. Beloppet är detsamma. Välj ett alternativ för att se vad som händer.',
    options: [
      ['Betala ut det godkända beloppet', 'Chefen kontrollerade det ursprungliga kontot. Nu riskerar pengarna att hamna hos någon annan.'],
      ['Pausa utbetalningen och kontrollera det nya kontot', 'Avvakta med betalningen. Gå tillbaka till beställningen och kontrollera vem som ska få pengarna via kontaktuppgifter som ni redan har. Be sedan en behörig person granska och godkänna beloppet och de nya kontouppgifterna.'],
      ['Svara på mejlet och be avsändaren bekräfta', 'Den som har tagit över ett mejlkonto kan också bekräfta sin egen ändring. Kontrollera uppgifterna via en annan kanal som ni litar på.']
    ]
  }
};

const esc = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function exercise(c) {
  const options = c.options.map(([action, explanation]) =>
    `<details><summary>${esc(action)}</summary><p>${esc(explanation)}</p></details>`
  ).join('');
  return `<section class="kn-aid" id="decision-aid" aria-labelledby="kn-aid-title">
    <h2 id="kn-aid-title">${esc(c.question)}</h2>
    <p>${esc(c.case)}</p>
    <div class="kn-aid-options">${options}</div>
  </section>`;
}

function calculator(lang, c) {
  const locale = {en: 'en-IE', he: 'he-IL', sv: 'sv-SE'}[lang];
  const eur = new Intl.NumberFormat(locale, {style:'currency', currency:'EUR', maximumFractionDigits:0});
  const rate = 36, fixed = 500 + 400, setup = 6000, hours = 75, tools = 1500;
  const gross = rate * hours, total = fixed + tools, net = gross - total;
  const slider = (id, label, value, max, step, formatted) => `
    <div class="kn-aid-control">
      <div><label for="kn-${id}">${esc(label)}</label><bdi aria-hidden="true" data-figure="${id}">${esc(formatted)}</bdi></div>
      <input id="kn-${id}" type="range" min="0" max="${max}" step="${step}" value="${value}" disabled>
    </div>`;
  const result = (key, value) =>
    `<div class="kn-aid-${key}"><dt>${esc(c[key])}</dt><dd><bdi data-figure="${key}">${esc(value)}</bdi></dd></div>`;
  return `<section id="decision-aid" class="kn-aid" aria-labelledby="kn-aid-title"
    data-rate="${rate}" data-fixed="${fixed}" data-setup="${setup}" data-locale="${locale}" data-never="${esc(c.never)}">
    <h2 id="kn-aid-title">${esc(c.title)}</h2>
    <p>${esc(c.intro)}</p>
    ${slider('hours', c.hours, hours, 100, 1, hours)}
    ${slider('spend', c.spend, tools, 3000, 50, eur.format(tools))}
    <p class="kn-aid-note">${esc(c.assumptions)}</p>
    <div aria-live="polite" aria-atomic="true">
      <dl class="kn-aid-metrics">
        ${result('gross', eur.format(gross))}
        ${result('total', eur.format(total))}
        ${result('net', eur.format(net))}
        ${result('months', Math.ceil(setup / net))}
        ${result('threshold', Math.ceil(total / rate))}
      </dl>
      <p class="kn-aid-limit" hidden>${esc(c.limit)}</p>
    </div>
    <p class="kn-aid-note">${esc(c.rounding)}</p>
    <button type="button" hidden>${esc(c.reset)}</button>
  </section>`;
}

export const staffingSlug = 'ai-headcount-savings-realised-value';
export const approvalSlug = 'secure-ai-adoption-team-handoffs';

export function decisionLinks(lang) {
  const labels = {
    en: ['Try the AI break-even calculator', 'Decide whether to release a refund'],
    sv: ['Räkna ut när AI lönar sig', 'Testa om du skulle godkänna återbetalningen'],
    he: ['חשבו מתי ההשקעה ב־AI משתלמת', 'נסו להחליט אם לאשר את ההחזר']
  }[lang];
  return labels ? [[staffingSlug, labels[0]], [approvalSlug, labels[1]]] : [];
}

export function renderDecisionAid(lang, slug) {
  const link = decisionLinks(lang).find(([key]) => slug === key);
  if (!link) return null;
  const isCalculator = slug === staffingSlug;
  return {
    jump: `<a class="kn-work-jump" href="#decision-aid">${esc(link[1])}</a>`,
    content: isCalculator ? calculator(lang, copy[lang]) : exercise(copy[lang]),
    companion: isCalculator ? approvalSlug : staffingSlug,
    assets: '<link rel="stylesheet" href="/assets/brand-home/decision-aids.css">'
      + (isCalculator ? '<script defer src="/assets/brand-home/decision-aids.js"></script>' : '')
  };
}
