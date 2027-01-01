const copy = {
  en: {
    title: 'What you take away',
    sprint: {
      compactHeading: "One set of answers for your next customer review",
      compactIntro: "Match each answer to a source and flag gaps for review.",
      more: "What you receive",
      tag: "Supplier security · 14 days",
      heading: "Reusable answers for customer security reviews",
      body: "We work through a customer questionnaire with your team. Each draft answer points to supporting evidence or flags what is missing. Your team decides what to approve and reuse.",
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
      compactHeading: "תשובות שאפשר לשלב גם בשאלון הבא",
      compactIntro: "לכל תשובה מצרפים מקור או מציינים איזה מסמך חסר.",
      more: "מה מקבלים",
      tag: "אבטחת מידע לספקים · 14 יום",
      heading: "מענה לשאלוני אבטחה של לקוחות",
      body: "נעבור יחד על שאלון אבטחה שקיבלתם מלקוח. לכל תשובה שננסח נצרף אסמכתה או נציין מה חסר. הצוות שלכם יחליט אילו תשובות לאשר ולשמור לשימוש חוזר.",
      link: "לתיאום שיחה של 10 דקות (באנגלית)"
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
      compactHeading: "Svar att använda i nästa säkerhetsgranskning",
      compactIntro: "Se vilket underlag som stöder varje svar och vad som saknas.",
      more: "Det här ingår",
      tag: "Leverantörssäkerhet · 14 dagar",
      heading: "Svar på kundernas säkerhetsfrågor",
      body: "Vi går igenom ett säkerhetsformulär från en kund tillsammans med er. För varje svar anger vi en källa eller vad som saknas. Ni avgör vilka svar ni vill godkänna och återanvända.",
      link: "Be om ett samtal på 10 minuter (på engelska)"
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
      compactHeading: "Svar til kundens næste sikkerhedstjek",
      compactIntro: "Se dokumentationen for hvert svar, og få overblik over, hvad der mangler.",
      more: "Det får I",
      tag: "Leverandørsikkerhed · 14 dage",
      heading: "Svar på kundernes sikkerhedsspørgsmål",
      body: "Vi gennemgår et sikkerhedsspørgeskema fra en kunde sammen med jer. For hvert svar henviser vi til en kilde eller angiver, hvad der mangler. I afgør, hvilke svar I vil godkende og genbruge.",
      link: "Bed om en samtale på 10 minutter (på engelsk)"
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
    <span class="pc-cat"><span class="result-wide">${item.tag.replaceAll('&', '&amp;')}</span><bdi class="result-compact" dir="ltr">${name}</bdi></span>
    <h3><span class="result-wide"><bdi dir="ltr">${name}</bdi>: ${item.heading}</span><span class="result-compact">${item.compactHeading}</span></h3>
    <p class="result-compact">${item.compactIntro}</p>
    <details class="result-detail" open>
      <summary>${item.more}</summary>
      <p>${item.body}</p>
    </details>
    <div class="biz-links"><a href="${target}"${language ? ` hreflang="${language}"` : ''}>${item.link}</a></div>
  </article>`;
}

export function resultsSection(locale) {
  const c = copy[locale];
  return `<section class="home-results" id="results" aria-labelledby="results-title">
    <header class="biz-services-head"><h2 id="results-title">${c.title}</h2></header>
    <div class="biz-groups">
      ${card('NIS2 Supplier Evidence Sprint', c.sprint, '/evidence-sprint/#call', 'en')}
      ${card('TechBuddy', c.education, '#schools')}
    </div>
  </section>`;
}
