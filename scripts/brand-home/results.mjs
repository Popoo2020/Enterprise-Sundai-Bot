import { projectPaths } from '../home-story.mjs';

const copy = {
  en: {
    title: 'Real-world results',
    business: {
      tag: 'Business automation · Operational ROI',
      heading: 'the owner measured a ~73% reduction in onboarding and training costs',
      body: 'We built an automated workflow that unified procedures, task tracking, quality checks, and inventory control. The result: far fewer repetitive questions to management, lower inventory costs through smarter supplier sourcing, faster staff onboarding and refreshers, and noticeably better customer service. This added no ongoing costs.',
      link: 'Read the case study'
    },
    education: {
      tag: 'Education partnership · Youth, staff & parents',
      heading: 'Preparing the next generation for safe AI and entrepreneurship',
      body: 'In a sample lesson, students investigate who posted a suspicious clip and spot deepfakes, while teachers leave with a reusable worksheet. Together with TechBuddy, we train youth, teachers, staff, and parents in cybersecurity, data protection, management, and building a product. Participants practise how to handle risks online.',
      link: 'Explore school workshops'
    }
  },
  he: {
    title: 'תוצאות אמיתיות מהשטח',
    business: {
      tag: 'אוטומציה לעסקים · חיסכון תפעולי',
      heading: 'חיסכון של כ־73% בעלויות הקליטה והחפיפה לפי מדידת בעל העסק',
      body: 'הטמענו מערכת אוטומציה שריכזה נהלים, משימות, בקרות איכות וניהול מלאי במקום אחד. התוצאה: צמצום חד בשאלות חוזרות להנהלה, איתור ספקים זולים וחיסכון במלאי קיים, קיצור תהליכי חפיפה ורענון לעובדים ושיפור משמעותי בשירות הלקוחות. ההוצאות השוטפות לא גדלו.',
      link: 'למקרה המלא של קליטת העובדים'
    },
    education: {
      tag: 'שותפות חינוכית · נוער, מורים והורים',
      heading: 'מחנכים את דור העתיד ל-AI בטוח ויזמות',
      body: 'בשיעור לדוגמה תלמידים בודקים מי עומד מאחורי סרטון חשוד ומזהים Deepfake, והמורה יוצא עם דף פעילות לשימוש חוזר. יחד עם TechBuddy אנחנו מכשירים בני נוער, מורים, צוותים והורים בסייבר, אבטחת מידע, ניהול, יזמות ובניית מוצר. המשתתפים מתרגלים איך להתמודד עם סיכונים ברשת.',
      link: 'לסדנאות לבתי ספר'
    }
  },
  sv: {
    title: 'Resultat från verkligheten',
    business: {
      tag: 'AI-automatisering · Driftsbesparing',
      heading: 'ägarens mätning visar cirka 73 % lägre kostnader för introduktion och upplärning',
      body: 'Vi byggde ett automatiserat arbetsflöde som samlade rutiner, uppgifter, kvalitetskontroller och lagerstyrning. Resultatet: betydligt färre upprepade frågor till ledningen, lägre lagerkostnader genom smartare inköp, snabbare introduktion för personal och starkare kundservice. De löpande kostnaderna ökade inte.',
      link: 'Läs fallstudien'
    },
    education: {
      tag: 'Utbildningssamarbete · Ungdomar, lärare & föräldrar',
      heading: 'Nästa generation rustas för säker AI och entreprenörskap',
      body: 'På en lektion granskar elever vem som ligger bakom ett misstänkt klipp och avslöjar deepfakes, medan läraren får ett arbetsblad att återanvända. Tillsammans med TechBuddy utbildar vi unga, lärare, personal och föräldrar i cybersäkerhet, dataskydd, ledarskap och produktutveckling.',
      link: 'Utforska workshoppar för skolor'
    }
  },
  da: {
    title: 'Resultater fra virkeligheden',
    business: {
      tag: 'AI-automatisering · Driftsbesparelse',
      heading: 'ejerens måling viser ca. 73 % lavere udgifter til onboarding og oplæring',
      body: 'Vi byggede et automatiseret workflow, der samlede procedurer, opgaver, kvalitetskontrol og lagerstyring ét sted. Resultatet: markant færre gentagne spørgsmål til ledelsen, besparelser på lager og indkøb, hurtigere oplæring af medarbejdere og bedre kundeservice. Driftsomkostningerne steg ikke.',
      link: 'Læs casen'
    },
    education: {
      tag: 'Uddannelsespartnerskab · Unge, lærere & forældre',
      heading: 'Vi ruster næste generation til sikker AI og iværksætteri',
      body: 'I en lektion undersøger elever, hvem der står bag en mistænkelig video og spotter deepfakes, mens læreren får et arbejdsark til genbrug. Sammen med TechBuddy træner vi unge, lærere, personale og forældre i cybersikkerhed, datasikkerhed, ledelse og produktudvikling.',
      link: 'Se workshops for skoler'
    }
  }
};

function card(name, item, target) {
  return `<article class="pc-service">
    <span class="pc-cat">${item.tag.replaceAll('&', '&amp;')}</span>
    <h3><bdi dir="ltr">${name}</bdi>: ${item.heading}</h3>
    <p>${item.body}</p>
    <div class="biz-links"><a href="${target}">${item.link}</a></div>
  </article>`;
}

export function resultsSection(locale) {
  const c = copy[locale];
  return `<section class="home-results" id="results" aria-labelledby="results-title">
    <header class="biz-services-head"><h2 id="results-title">${c.title}</h2></header>
    <div class="biz-groups">
      ${card("Ariel's Pizza", c.business, projectPaths[locale])}
      ${card('TechBuddy', c.education, '#schools')}
    </div>
  </section>`;
}
