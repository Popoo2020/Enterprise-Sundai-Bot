const copy = {
  en: {
    title: 'Real-world results',
    business: {
      tag: 'Business automation · Operational ROI',
      heading: '~73% lower onboarding and training costs',
      body: 'We built an automated workflow that unified procedures, task tracking, quality checks, and inventory control. The result: far fewer repetitive questions to management, lower inventory costs through smarter supplier sourcing, faster staff onboarding and refreshers, and noticeably better customer service — with zero extra overhead.',
      link: 'See the onboarding workflow'
    },
    education: {
      tag: 'Education partnership · Youth, staff & parents',
      heading: 'Preparing the next generation for safe AI and entrepreneurship',
      body: 'Together with Buddy Tech, we run hands-on AI classes covering cybersecurity, data protection, management, and building a real product and business. Students, teachers, staff, and parents learn how to spot and respond to deepfakes, recognise online vulnerabilities and risks, and handle real-world digital incidents safely.',
      link: 'Explore school workshops'
    }
  },
  he: {
    title: 'תוצאות אמיתיות מהשטח',
    business: {
      tag: 'אוטומציה לעסקים · חיסכון תפעולי',
      heading: 'חיסכון של כ-73% בעלויות הקליטה והחפיפה',
      body: 'הטמענו מערכת אוטומציה שריכזה נהלים, משימות, בקרות איכות וניהול מלאי במקום אחד. התוצאה: צמצום חד בשאלות חוזרות להנהלה, איתור ספקים זולים וחיסכון במלאי קיים, קיצור תהליכי חפיפה ורענון לעובדים ושיפור משמעותי בשירות הלקוחות — ללא תוספת הוצאות שוטפות.',
      link: 'כך עובדת קליטת העובדים'
    },
    education: {
      tag: 'שותפות חינוכית · נוער, מורים והורים',
      heading: 'מחנכים את דור העתיד ל-AI בטוח ויזמות',
      body: 'יחד עם Buddy Tech אנחנו מעבירים סדנאות AI מעשיות בסייבר, אבטחת מידע, ניהול ובניית מוצר ועסק משלהם. התוכנית מקנה לבני נוער, מורים, אנשי צוות והורים כלים לזיהוי והתמודדות עם Deepfake, זיהוי חולשות וסיכונים ברשת ומענה מעשי במצבי חירום דיגיטליים.',
      link: 'לסדנאות לבתי ספר'
    }
  },
  sv: {
    title: 'Resultat från verkligheten',
    business: {
      tag: 'AI-automatisering · Driftsbesparing',
      heading: 'cirka 73 % lägre kostnad för introduktion och upplärning',
      body: 'Vi byggde ett automatiserat arbetsflöde som samlade rutiner, uppgifter, kvalitetskontroller och lagerstyrning. Resultatet: betydligt färre upprepade frågor till ledningen, lägre lagerkostnader genom smartare inköp, snabbare introduktion för personal och starkare kundservice — utan extra löpande kostnader.',
      link: 'Se hur introduktionen fungerar'
    },
    education: {
      tag: 'Utbildningssamarbete · Ungdomar, lärare & föräldrar',
      heading: 'Nästa generation rustas för säker AI och entreprenörskap',
      body: 'Tillsammans med Buddy Tech håller vi praktiska AI-lektioner om cybersäkerhet, informationssäkerhet, ledarskap samt att skapa en egen produkt och verksamhet. Elever, lärare, personal och föräldrar får konkreta verktyg för att upptäcka och hantera deepfakes, nätrisker och digitala incidenter.',
      link: 'Utforska workshoppar för skolor'
    }
  },
  da: {
    title: 'Resultater fra virkeligheden',
    business: {
      tag: 'AI-automatisering · Driftsbesparelse',
      heading: 'ca. 73 % lavere udgifter til onboarding og oplæring',
      body: 'Vi byggede et automatiseret workflow, der samlede procedurer, opgaver, kvalitetskontrol og lagerstyring ét sted. Resultatet: markant færre gentagne spørgsmål til ledelsen, besparelser på lager og indkøb, hurtigere oplæring af medarbejdere og bedre kundeservice — uden ekstra driftsomkostninger.',
      link: 'Se, hvordan oplæringen fungerer'
    },
    education: {
      tag: 'Uddannelsespartnerskab · Unge, lærere & forældre',
      heading: 'Vi ruster næste generation til sikker AI og iværksætteri',
      body: 'Sammen med Buddy Tech underviser vi i AI med fokus på cybersikkerhed, datasikkerhed, ledelse samt udvikling af eget produkt og egen forretning. Unge, lærere, personale og forældre får konkrete redskaber til at genkende og håndtere deepfakes, onlinerisici og digitale krisesituationer.',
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
      ${card("Ariel's Pizza", c.business, '#example-onboarding')}
      ${card('Buddy Tech', c.education, '#schools')}
    </div>
  </section>`;
}
