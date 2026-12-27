// No user input or form data is ever copied to a third-party URL.
const messages = {
  en: ['Hi SundAI, could you show me how to automate one task in the tools we already use?', 'Hi SundAI, could we discuss referrals or delivery under our own brand?'],
  he: ['שלום, אפשר לראות איך להפוך משימה אחת לאוטומטית בכלים שכבר יש לנו?', 'שלום, אשמח לשמוע על הפניית לקוחות או עבודה תחת המותג שלנו.'],
  da: ['Hej SundAI, kan I vise, hvordan vi kan automatisere en opgave i de værktøjer, vi allerede bruger?', 'Hej SundAI, kan vi tale om kundehenvisninger eller levering under vores eget navn?'],
  sv: ['Hej SundAI, kan ni visa hur vi kan automatisera en uppgift i de verktyg vi redan använder?', 'Hej SundAI, kan vi prata om kundhänvisningar eller leverans under vårt eget varumärke?']
};
export const whatsappLink = (lang, partner = false) =>
  'https://wa.me/4581907480?text=' + encodeURIComponent(messages[lang][partner ? 1 : 0]);
export const bookingUrl = 'https://calendar.app.google/xznGYXm2d3ERDgmB7';
