const copy = {
  en: {
    title: 'What you take away',
    sprint: {
      compactHeading: "Is a customer security questionnaire holding up your next deal?",
      compactIntro: "Review up to 20 questions for €149 upfront. The full fee counts towards setup.",
      more: "What you receive",
      tag: "Supplier security · 14 days",
      heading: "Is a customer security questionnaire holding up your next deal?",
      body: "We check up to 20 questions for €149 upfront. If you choose the 14-day sprint, we credit the full fee and build a reusable answer pack with sources and a list of gaps.",
      link: "Request a 10-minute call"
    },
    education: {
      compactHeading: "A worksheet teachers can use again",
      compactIntro: "Students trace a suspicious clip to its source and look for signs of a deepfake.",
      more: "Inside the workshop",
      tag: 'Education partnership · Youth, staff & parents',
      heading: 'Preparing the next generation for safe AI and entrepreneurship',
      body: 'In a sample lesson, students investigate who posted a suspicious clip and spot deepfakes, while teachers leave with a reusable worksheet. Together with TechBuddy, we train youth, teachers, staff, and parents in cybersecurity, data protection, management, and building a product. Participants practise how to handle risks online.',
      link: 'Explore school workshops'
    }
  },
  he: {
    title: 'מה מקבלים בסיום',
    sprint: {
      compactHeading: "שאלון אבטחה של לקוח מעכב את העסקה הבאה שלכם?",
      compactIntro: "עד 20 שאלות ב־149 אירו מראש. אם תמשיכו לספרינט, נקזז את מלוא הסכום.",
      more: "מה מקבלים",
      tag: "אבטחת מידע לספקים · 14 יום",
      heading: "שאלון אבטחה של לקוח מעכב את העסקה הבאה שלכם?",
      body: "נבדוק עד 20 שאלות בתשלום מראש של 149 אירו. אם תמשיכו לספרינט, נקזז את מלוא הסכום ונקים בתוך 14 יום מאגר תשובות עם אסמכתאות ורשימת פערים.",
      link: "לתיאום שיחה של 10 דקות"
    },
    education: {
      compactHeading: "דף פעילות שאפשר להעביר שוב בכיתה",
      compactIntro: "התלמידים בודקים מי פרסם סרטון חשוד ומחפשים סימנים לכך שהוא מזויף.",
      more: "מה עושים בסדנה",
      tag: 'שותפות חינוכית · נוער, מורים והורים',
      heading: 'מחנכים את דור העתיד ל-AI בטוח ויזמות',
      body: 'בשיעור לדוגמה תלמידים בודקים מי עומד מאחורי סרטון חשוד ומזהים Deepfake, והמורה יוצא עם דף פעילות לשימוש חוזר. יחד עם TechBuddy אנחנו מכשירים בני נוער, מורים, צוותים והורים בסייבר, אבטחת מידע, ניהול, יזמות ובניית מוצר. המשתתפים מתרגלים איך להתמודד עם סיכונים ברשת.',
      link: 'לסדנאות לבתי ספר'
    }
  },
  sv: {
    title: 'Det här får ni med er',
    sprint: {
      compactHeading: "Försenar kundens säkerhetsformulär er nästa affär?",
      compactIntro: "Upp till 20 frågor för 149 € i förskott. Vi drar av hela beloppet om ni bokar sprinten.",
      more: "Det här ingår",
      tag: "Leverantörssäkerhet · 14 dagar",
      heading: "Försenar kundens säkerhetsformulär er nästa affär?",
      body: "Vi granskar upp till 20 frågor för 149 € i förskott. Går ni vidare drar vi av hela beloppet och bygger en svarsbank med källor och en lista över luckor på 14 dagar.",
      link: "Be om ett samtal på 10 minuter"
    },
    education: {
      compactHeading: "Ett arbetsblad att använda igen",
      compactIntro: "Eleverna spårar ett misstänkt klipp till källan och letar efter tecken på en deepfake.",
      more: "Så går lektionen till",
      tag: 'Utbildningssamarbete · Ungdomar, lärare & föräldrar',
      heading: 'Nästa generation rustas för säker AI och entreprenörskap',
      body: 'På en lektion granskar elever vem som ligger bakom ett misstänkt klipp och avslöjar deepfakes, medan läraren får ett arbetsblad att återanvända. Tillsammans med TechBuddy utbildar vi unga, lärare, personal och föräldrar i cybersäkerhet, dataskydd, ledarskap och produktutveckling.',
      link: 'Utforska workshoppar för skolor'
    }
  },
  da: {
    title: 'Det får I med jer',
    sprint: {
      compactHeading: "Forsinker kundens spørgsmål om it-sikkerhed jeres næste aftale?",
      compactIntro: "Op til 20 spørgsmål for 149 € forud. Vi trækker beløbet fra prisen, hvis I går videre.",
      more: "Det får I",
      tag: "Leverandørsikkerhed · 14 dage",
      heading: "Forsinker kundens spørgsmål om it-sikkerhed jeres næste aftale?",
      body: "Vi gennemgår op til 20 spørgsmål for 149 € forud. Går I videre, modregner vi hele beløbet. På 14 dage får I svar med kilder og en liste over manglende dokumentation.",
      link: "Bed om en samtale på 10 minutter"
    },
    education: {
      compactHeading: "Et arbejdsark til flere lektioner",
      compactIntro: "Eleverne sporer en mistænkelig video tilbage til kilden og leder efter tegn på en deepfake.",
      more: "Sådan foregår lektionen",
      tag: 'Uddannelsespartnerskab · Unge, lærere & forældre',
      heading: 'Vi ruster næste generation til sikker AI og iværksætteri',
      body: 'I en lektion undersøger elever, hvem der står bag en mistænkelig video og spotter deepfakes, mens læreren får et arbejdsark til genbrug. Sammen med TechBuddy træner vi unge, lærere, personale og forældre i cybersikkerhed, datasikkerhed, ledelse og produktudvikling.',
      link: 'Se workshops for skoler'
    }
  }
};

function card(name, item, target, language) {
  return `<article class="pc-service">
    <span class="pc-cat"><span class="result-wide">${item.tag.replaceAll('&', '&amp;')}</span><bdi class="result-compact" dir="auto">${language ? item.tag : name}</bdi></span>
    <h3><span class="result-wide">${language ? item.heading : `<bdi dir="ltr">${name}</bdi>: ${item.heading}`}</span><span class="result-compact">${item.compactHeading}</span></h3>
    <p class="result-compact">${item.compactIntro}</p>
    <details class="result-detail" open>
      <summary>${item.more}</summary>
      <p>${language ? `<bdi lang="en" dir="ltr">${name}</bdi> · ` : ''}${item.body}</p>
    </details>
    <div class="biz-links"><a href="${target}"${language ? ` hreflang="${language}"` : ''}>${item.link}</a></div>
  </article>`;
}

export function resultsSection(locale, base) {
  const c = copy[locale];
  return `<section class="home-results" id="results" aria-labelledby="results-title">
    <header class="biz-services-head"><h2 id="results-title">${c.title}</h2></header>
    <div class="biz-groups">
      ${card('NIS2 Supplier Evidence Sprint', c.sprint, base + 'evidence-sprint/#call', locale)}
      ${card('TechBuddy', c.education, '#schools')}
    </div>
  </section>`;
}
