const copy = {
  en: {
    context: 'At the front desk',
    title: 'Who hands over the key after midnight?',
    gap: 'The guests gave their landing time. Reception still needs the date of their first night to check who’s on duty.',
    risk: 'A risky reply',
    promise: '“Of course! Someone will be at reception with your key.”',
    review: 'Review SundAI’s draft',
    draft: 'For your approval',
    reply: '“What’s the check-in date on your booking? We’ll find out how you can collect your key after midnight.”',
    approve: 'Approve draft',
    hold: 'Put on hold',
    approved: 'Draft approved',
    next: 'You approved a request for the date. Late check-in still needs confirmation.',
    held: 'Draft on hold',
    pending: 'Reception can look up the booking and check the night shift before replying.',
    reset: 'Try again',
    note: 'Demo only. No messages are sent or bookings changed.'
  },
  he: {
    context: 'בדלפק הקבלה',
    title: 'מי ימסור את המפתח אחרי חצות?',
    gap: 'האורחים ציינו מתי ינחתו. כדי לבדוק מי במשמרת הלילה, צוות הקבלה צריך לדעת לאיזה תאריך הוזמן החדר.',
    risk: 'תשובה שמבטיחה יותר מדי',
    promise: '״בטח! מישהו יחכה לכם בקבלה עם המפתח.״',
    review: 'לבדיקת הטיוטה של <bdi dir="ltr">SundAI</bdi>',
    draft: 'טיוטה לאישורכם',
    reply: '״מה תאריך ההגעה שמופיע בהזמנה שלכם? נברר איך תוכלו לקבל את המפתח אחרי חצות.״',
    approve: 'אישור הטיוטה',
    hold: 'להמתין',
    approved: 'הטיוטה אושרה',
    next: 'אישרתם בקשה לתאריך ההגעה. צוות הקבלה עדיין צריך לאשר הגעה אחרי חצות.',
    held: 'הטיוטה בהמתנה',
    pending: 'צוות הקבלה יכול לאתר את ההזמנה ולבדוק מי במשמרת הלילה לפני שיענה לאורחים.',
    reset: 'לנסות שוב',
    note: 'הדגמה בלבד. אין שליחת הודעות או שינוי בהזמנות.'
  },
  sv: {
    context: 'I receptionen',
    title: 'Vem lämnar ut nyckeln efter midnatt?',
    gap: 'Gästerna har angett när flyget landar. Receptionen behöver veta vilken natt det gäller för att se vem som jobbar då.',
    risk: 'Ett svar som lovar för mycket',
    promise: '”Självklart! Vi väntar på er i receptionen med nyckeln.”',
    review: 'Granska SundAI:s förslag',
    draft: 'Svarsförslag för godkännande',
    reply: '”Vilket incheckningsdatum står det på er bokning? Vi tar reda på hur ni kan hämta nyckeln efter midnatt.”',
    approve: 'Godkänn förslaget',
    hold: 'Avvakta',
    approved: 'Svarsförslaget är godkänt',
    next: 'Ni har godkänt frågan om datumet. Receptionen behöver fortfarande bekräfta sen incheckning.',
    held: 'Svaret får vänta',
    pending: 'Receptionen kan leta upp bokningen och se vem som har nattpasset innan ni svarar.',
    reset: 'Prova igen',
    note: 'Bara en demo. Inga meddelanden skickas och inga bokningar ändras.'
  },
  da: {
    context: 'I receptionen',
    title: 'Hvem udleverer nøglen efter midnat?',
    gap: 'Gæsterne har oplyst, hvornår flyet lander. Receptionen skal kende datoen for den første overnatning for at se, hvem der er på vagt.',
    risk: 'Et svar, der lover for meget',
    promise: '“Selvfølgelig! Vi venter på jer i receptionen med nøglen.”',
    review: 'Tjek SundAI’s forslag',
    draft: 'Svarforslag til godkendelse',
    reply: '“Hvilken ankomstdato står der på jeres booking? Vi undersøger, hvordan I kan få nøglen efter midnat.”',
    approve: 'Godkend forslaget',
    hold: 'Afvent',
    approved: 'Svarforslaget er godkendt',
    next: 'I har godkendt spørgsmålet om datoen. Receptionen skal stadig bekræfte sen indtjekning.',
    held: 'Svaret er sat på pause',
    pending: 'Receptionen kan finde bookingen og tjekke, hvem der har nattevagten, inden I svarer.',
    reset: 'Prøv igen',
    note: 'Kun en demo. Ingen beskeder sendes, og ingen bookinger ændres.'
  }
};

const paths = {
  key: 'M14 13a5.5 5.5 0 1 0-3-3l-8 8v3h4v-3h3v-1l4-4ZM17 7h.1',
  risk: 'M11 4a1.15 1.15 0 0 1 2 0l8.5 15a1.15 1.15 0 0 1-1 1.7h-17a1.15 1.15 0 0 1-1-1.7ZM12 9v5m0 3h.01',
  review: 'M15 4H4v16h16V9M10 14l1-4 9-9 3 3-9 9-4 1Z',
  approved: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM7.5 12l3 3 6-6',
  held: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM10 9v6m4-6v6',
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  reset: 'M3 5v6h6M3 11a9 9 0 1 1 2 7'
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;

export function renderArrivalDemo(lang) {
  const t = copy[lang];
  const button = (action, glyph) => `<button type="button" data-arrival-action="${action}" class="${action === 'hold' ? 'arrival-hold' : 'sk-primary'}" hidden><span>${t[action]}</span>${glyph ? icon(glyph) : ''}</button>`;
  // With scripting off, show the two replies in reading order.
  const panel = (state, label, message, hidden = false) => `
    <div data-arrival-panel="${state}"${hidden ? ' hidden' : ''} role="group" aria-labelledby="arrival-${state}" aria-describedby="arrival-${state}-text" tabindex="-1">
        <h3 id="arrival-${state}">${icon(state)}${label}</h3>
        <p id="arrival-${state}-text">${message}</p>
    </div>`;
  return `<section class="sk-band" id="arrival-demo" aria-labelledby="arrival-title">
    <div class="sk-wrap sk-section sk-halves">
      <div>
        <small class="arrival-context">${icon('key')}${t.context}</small>
        <h2 id="arrival-title">${t.title}</h2>
        <p>${t.gap}</p>
      </div>
      <div class="arrival-card">
        <div class="arrival-states">
          ${panel('risk', t.risk, t.promise)}
          ${panel('review', t.draft, t.reply)}
          ${panel('approved', t.approved, t.next, true)}
          ${panel('held', t.held, t.pending, true)}
        </div>
        <div class="arrival-actions" hidden>
          ${button('review', 'arrow')}${button('approve')}${button('hold')}${button('reset', 'reset')}
        </div>
        <small class="arrival-note">${t.note}</small>
      </div>
    </div>
  </section>`;
}
