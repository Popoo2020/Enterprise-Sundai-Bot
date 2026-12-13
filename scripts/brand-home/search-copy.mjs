import { beginners } from './beginners.mjs';
export const locales = ['en','he','sv','da'];
export const courseTopics = ['youth','teachers','hospital','public','beginners'];
export const searchCopy = {
  he:{
    socialLogo:'סמל SundAI עם האותיות SAI ועיגול טורקיז',
    guideCover:'תמונת שער של SundAI עם הכיתוב באנגלית “Compliance first. AI second.”',
    home:'אבטחת AI לעסקים ובקרת עלויות',
    homeLead:'גלו לאילו נתוני לקוחות ה־AI שלכם ניגש וכמה עולה כל פנייה. נעזור לתקן הרשאות ולהתכונן למבדק ISO. לבתי ספר אנחנו מציעים סדנאות AI עם TechBuddy.',
    homeServices:{
      'services/cloud-security/':'בדיקת הרשאות גישה לנתוני לקוחות',
      'services/secure-ai-automation/':'אוטומציה מאובטחת ובדיקת עלויות AI',
      'services/compliance-ai-governance/':'ממשל AI והכנה למבדק ISO',
      '#monthly-oversight':'בקרה חודשית על הרשאות, טעויות ועלויות AI',
      '#courses':'סדנאות AI לצוותים ולבתי ספר'
    },
    course:['קורס AI וסייבר לנוער בבתי ספר','סדנת בינה מלאכותית לצוותי הוראה','הדרכת AI למדריכים בבתי חולים','סדנת AI לשיתוף ציבור ברשויות',beginners.he.title],
    marketQ:'באילו מדינות ובאילו שפות אפשר להזמין הדרכה?',
    marketA:'אנחנו מקבלים פניות מישראל, שוודיה, דנמרק, נורווגיה, פינלנד וקפריסין. אפשר לבחור עברית, שוודית, דנית או אנגלית, ולבקש נורווגית בתיאום מראש. למשל, בית ספר דובר שוודית בפינלנד יכול לבקש סדנה בשוודית ובית ספר בינלאומי בקפריסין יכול לבחור אנגלית. בפנייה ציינו את שפת הקבוצה, שכבת הגיל ואזור הזמן.'
  },
  en:{
    socialLogo:'SundAI logo with the letters SAI and a turquoise ring',
    guideCover:'SundAI cover reading “Compliance first. AI second.”',
    home:'AI Security and Cost Control for Businesses',
    homeLead:'Check which client data your AI can access, measure costs per task and prepare for ISO audits. We also run AI workshops for schools with TechBuddy.',
    homeServices:{
      'services/cloud-security/':'Client data access reviews',
      'services/secure-ai-automation/':'Secure AI automation and cost reviews',
      'services/compliance-ai-governance/':'AI governance and ISO audit preparation',
      '#monthly-oversight':'Monthly reviews of AI access, errors and costs',
      '#courses':'AI workshops for teams and schools'
    },
    course:['AI and cybersecurity course for teens','AI workshop for teachers and school staff','AI training for hospital staff educators','AI workshop for public consultation teams',beginners.en.title],
    marketQ:'Where can we request training, and which languages can we choose?',
    marketA:'We welcome enquiries from Israel, Sweden, Denmark, Norway, Finland and Cyprus. Choose English, Hebrew, Swedish or Danish, or ask about Norwegian by prior arrangement. A Swedish-speaking school in Finland can request Swedish, while an international school in Cyprus might choose English. Include the group’s language, age range and time zone when you enquire.'
  },
  sv:{
    socialLogo:'SundAIs logotyp med bokstäverna SAI och en turkos ring',
    guideCover:'Omslag från SundAI med texten ”Compliance first. AI second.”',
    home:'AI-säkerhet och kostnadskontroll för företag',
    homeLead:'Se vilka kunduppgifter era AI-verktyg kan läsa och vad varje ärende kostar. Vi hjälper er inför ISO-revisioner och håller workshoppar för skolor med TechBuddy.',
    homeServices:{
      'services/cloud-security/':'Granskning av åtkomst till kunduppgifter',
      'services/secure-ai-automation/':'Säker AI-automatisering och kostnadsanalys',
      'services/compliance-ai-governance/':'AI-styrning och förberedelser inför ISO-revision',
      '#monthly-oversight':'Månadsvis uppföljning av behörigheter, fel och AI-kostnader',
      '#courses':'AI-workshoppar för team och skolor'
    },
    course:['AI och cybersäkerhet för ungdomar','AI-fortbildning för lärare','AI-utbildning för handledare på sjukhus','AI-kurs för kommunal medborgardialog',beginners.sv.title],
    marketQ:'I vilka länder och på vilka språk kan vi boka undervisning?',
    marketA:'Vi tar emot förfrågningar från Sverige, Finland, Danmark, Norge, Israel och Cypern. Välj svenska, engelska, danska eller hebreiska. Norska kan efterfrågas och bekräftas i förväg. En svenskspråkig skola i Finland kan boka på svenska och en internationell skola på Cypern kan välja engelska. Ange gruppens språk, årskurs och tidszon.'
  },
  da:{
    socialLogo:'SundAIs logo med bogstaverne SAI og en turkis ring',
    guideCover:'Forside fra SundAI med teksten ”Compliance first. AI second.”',
    home:'AI-sikkerhed og omkostningsstyring for virksomheder',
    homeLead:'Se, hvilke kundedata jeres AI har adgang til, og hvad hver sag koster. Vi hjælper jer med at forberede en ISO-audit og holder skoleworkshops med TechBuddy.',
    homeServices:{
      'services/cloud-security/':'Gennemgang af adgang til kundedata',
      'services/secure-ai-automation/':'Sikker AI-automatisering og omkostningsanalyse',
      'services/compliance-ai-governance/':'AI-styring og forberedelse til ISO-audit',
      '#monthly-oversight':'Månedlig opfølgning på adgang, fejl og AI-udgifter',
      '#courses':'AI-workshops for teams og skoler'
    },
    course:['AI og cybersikkerhed for unge','AI-kursus for lærere og undervisere','AI-kursus for oplæringsansvarlige på hospitaler','AI-kursus om borgerinddragelse i kommuner',beginners.da.title],
    marketQ:'I hvilke lande og på hvilke sprog kan vi bestille undervisning?',
    marketA:'Vi tager imod henvendelser fra Danmark, Sverige, Norge, Finland, Israel og Cypern. Vælg dansk, engelsk, svensk eller hebraisk. Undervisning på norsk aftales på forhånd. En svensksproget skole i Finland kan vælge svensk, og en international skole på Cypern kan vælge engelsk. Angiv gruppens sprog, klassetrin og tidszone.'
  }
};
