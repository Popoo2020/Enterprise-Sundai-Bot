export const backgroundUrl = 'https://github.com/Popoo2020/Popoo2020/blob/main/career-portfolio/education-and-training.md';
const azure = 'https://github.com/Popoo2020/Popoo2020/blob/aaa590d92ad0eedc01e776d5fd84c697167562a8/case-studies/denmark-in-5-azure/README.md#L5-L21';
const rag = 'https://github.com/Popoo2020/RAG-Security-Eval-Harness/blob/42c9b63bfcab3073bfcd9a5cce703065ea507490/datasets/sample_cases.json#L2-L43';
const sentinel = 'https://github.com/Popoo2020/Sentinel-AI-AutoTriage/blob/4f7f3835a2975a3de96ef1120d8c4867d987ab6f/tests/test_auto_triage.py#L167-L192';
const run = 'https://github.com/Popoo2020/Sentinel-AI-AutoTriage/actions/runs/39241641427';
const copy = {
  en: {
    title: 'My work and training', close: 'Close',
    proof: 'How I test AI safeguards',
    documents: 'I built a tool that checks documents before an AI assistant uses them to answer a question (RAG). One test document tells the assistant to reveal confidential information. The tool flags that instruction.',
    incidents: 'My Microsoft Sentinel prototype passed 48 automated tests. In one simulation it kept a security incident open when the recommendation to close it was uncertain.',
    scope: 'These lab tests use sample documents and simulated responses. I test each organisation’s workflow separately.',
    examples: 'RAG examples', check: 'Sentinel test', results: 'Test run',
    delivery: 'I built a news briefing service with Python and Azure. Before it retries a delivery, it checks that the recipient is approved and the briefing hasn’t already been sent.',
    project: 'Azure case study',
    work: 'Business and public services',
    onboarding: 'In Finland’s public sector, I coordinated onboarding and training for over 45 colleagues.',
    education: 'My background spans entrepreneurship, business development and public service management. I have a degree in economics and management and a Bachelor of Social Services from Novia in Finland. My studies in education and educational psychology inform how I train teams.',
    training: 'AI and cybersecurity',
    courses: 'Over the past two years I’ve completed training in ethical hacking and secure development with EC-Council, AI for Cybersecurity with Johns Hopkins University and AI impact assessment with BSI.',
    verify: 'Selected certificates'
  },
  he: {
    title: 'הניסיון וההכשרה שלי', close: 'סגירה',
    proof: 'איך אני בודק את מנגנוני ההגנה',
    documents: 'בניתי כלי שבודק מסמכים לפני שעוזר AI משתמש בהם כדי לענות על שאלה (RAG). באחד ממסמכי הבדיקה שתלתי הוראה לחשוף מידע חסוי. הכלי זיהה את ההוראה וסימן אותה לבדיקה.',
    incidents: 'אב־הטיפוס שבניתי ל־Microsoft Sentinel עבר 48 בדיקות אוטומטיות. באחת ההדמיות הוא השאיר אירוע אבטחה פתוח כשההמלצה לסגור אותו לא הייתה חד־משמעית.',
    scope: 'אלה בדיקות מעבדה עם מסמכים לדוגמה ותשובות מדומות. בכל ארגון אני בודק בנפרד את התהליך שלו.',
    examples: 'דוגמאות RAG', check: 'בדיקת Sentinel', results: 'תוצאות הבדיקות',
    delivery: 'פיתחתי מערכת להפצת חדשות ב־Python וב־Azure. לפני ניסיון שליחה חוזר היא בודקת שהנמען מורשה ושהמהדורה עדיין לא נשלחה.',
    project: 'הפרויקט ב־Azure',
    work: 'ניהול, יזמות והדרכה',
    onboarding: 'בשירות הציבורי בפינלנד ריכזתי קליטה והדרכה של יותר מ־45 עובדים.',
    education: 'הרקע שלי משלב ניהול שירותים ציבוריים, יזמות ופיתוח עסקי. יש לי תואר בכלכלה וניהול ותואר ראשון בשירותים חברתיים מ־Novia בפינלנד. בליווי צוותים אני נעזר גם בלימודי חינוך ופסיכולוגיה פדגוגית.',
    training: 'בינה מלאכותית ואבטחת מידע',
    courses: 'בשנתיים האחרונות השלמתי הכשרות בהאקינג אתי ובפיתוח מאובטח ב־EC-Council, בשימוש ב־AI לאבטחת סייבר באוניברסיטת ג׳ונס הופקינס (Johns Hopkins) ובהערכת ההשפעה של מערכות AI מטעם BSI.',
    verify: 'לתעודות נבחרות באנגלית'
  },
  sv: {
    title: 'Min erfarenhet och utbildning', close: 'Stäng',
    proof: 'Så testar jag skyddet i AI-system',
    documents: 'Jag har byggt ett verktyg som granskar dokument innan en AI-assistent använder dem för att svara på frågor (RAG). I ett testdokument finns en uppmaning att lämna ut hemliga uppgifter. Verktyget flaggar instruktionen.',
    incidents: 'Min prototyp för Microsoft Sentinel klarade 48 automatiska tester. I en simulering höll den ett säkerhetsärende öppet när rekommendationen att avsluta det var osäker.',
    scope: 'Testerna gjordes i labb med exempeldokument och simulerade svar. Jag testar varje organisations egna arbetsflöden separat.',
    examples: 'RAG-exempel', check: 'Sentinel-test', results: 'Testresultat',
    delivery: 'Jag byggde ett system för nyhetsutskick med Python och Azure. Före varje nytt försök kontrollerar systemet att mottagaren är godkänd och att utskicket inte redan har gått iväg.',
    project: 'Projektet i Azure',
    work: 'Företagande och offentlig service',
    onboarding: 'I Finlands offentliga sektor samordnade jag introduktion och utbildning för över 45 medarbetare.',
    education: 'Jag har arbetat med företagande, affärsutveckling och ledning inom offentlig service. Jag har en examen i ekonomi och ledarskap och en socionomexamen från Yrkeshögskolan Novia i Finland. När jag utbildar personal har jag också nytta av mina studier i pedagogik och pedagogisk psykologi.',
    training: 'AI och cybersäkerhet',
    courses: 'Under de senaste två åren har jag gått utbildningar i etisk hackning och säker utveckling hos EC-Council, AI för cybersäkerhet vid Johns Hopkins University och konsekvensbedömning av AI-system hos BSI.',
    verify: 'Utvalda intyg på engelska'
  },
  da: {
    title: 'Min erfaring og uddannelse', close: 'Luk',
    proof: 'Sådan tester jeg sikkerheden i AI-systemer',
    documents: 'Jeg har udviklet et værktøj, der gennemgår dokumenter, før en AI-assistent bruger dem til at besvare spørgsmål (RAG). I et testdokument bliver assistenten bedt om at afsløre fortrolige oplysninger. Værktøjet markerer instruktionen.',
    incidents: 'Min prototype til Microsoft Sentinel bestod 48 automatiske test. I en simulering holdt den en sikkerhedssag åben, fordi anbefalingen om at lukke den var usikker.',
    scope: 'Jeg brugte eksempler på dokumenter og simulerede svar i laboratoriet. Jeg tester hver organisations arbejdsgange særskilt.',
    examples: 'RAG-eksempler', check: 'Sentinel-test', results: 'Testresultater',
    delivery: 'Jeg har bygget et system til nyhedsudsendelser med Python og Azure. Før et nyt forsøg tjekker systemet, at modtageren er godkendt, og at nyhedsbrevet ikke allerede er sendt.',
    project: 'Projektet i Azure',
    work: 'Forretning og offentlig service',
    onboarding: 'I den offentlige sektor i Finland koordinerede jeg introduktion og oplæring af over 45 medarbejdere.',
    education: 'Jeg har arbejdet med iværksætteri, forretningsudvikling og ledelse i det offentlige. Jeg har en uddannelse i økonomi og ledelse og en bachelor i socialt arbejde fra Novia i Finland. Når jeg underviser, trækker jeg også på mine studier i pædagogik og pædagogisk psykologi.',
    training: 'AI og cybersikkerhed',
    courses: 'De seneste to år har jeg gennemført kurser i etisk hacking og sikker udvikling hos EC-Council, AI til cybersikkerhed på Johns Hopkins University og vurdering af AI-systemers konsekvenser hos BSI.',
    verify: 'Udvalgte kursusbeviser på engelsk'
  }
};

export function backgroundDialog(locale) {
  const c = copy[locale];
  return `<dialog id="founder-background" class="access-report" aria-labelledby="background-title">
    <div class="access-head">
      <h2 id="background-title">${c.title}</h2>
      <button type="button" aria-label="${c.close}" autofocus><span aria-hidden="true">×</span></button>
    </div>
    <div class="access-body background-body">
      <div><h3>${c.proof}</h3><p>${c.documents}</p><p>${c.incidents}</p>
        <div class="background-links">
          <a href="${rag}" hreflang="en">${c.examples}</a>
          <a href="${sentinel}" hreflang="en">${c.check}</a>
          <a href="${run}" hreflang="en">${c.results}</a>
        </div>
        <p class="access-scope">${c.scope}</p>
      </div>
      <div><h3><bdi>Python &amp; Microsoft Azure</bdi></h3><p>${c.delivery}</p><a href="${azure}" hreflang="en">${c.project}</a></div>
      <div><h3>${c.work}</h3><p>${c.onboarding}</p><p>${c.education}</p></div>
      <div><h3>${c.training}</h3><p>${c.courses}</p><a href="${backgroundUrl}" hreflang="en">${c.verify}</a></div>
    </div>
  </dialog>`;
}
