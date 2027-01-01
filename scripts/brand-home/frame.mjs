import {grcSlug,grcCopy} from './grc-copy.mjs';
import { sprintCopy } from './evidence-sprint-copy.mjs';
import { beginners } from './beginners.mjs';
import { trainingPartners } from './training-partners.mjs';
import { courseTopics } from './search-copy.mjs';
import { renderFrameworkStrip, trustPaths } from './framework-strip.mjs';
import { knowledge, articleSlugs, guideIndex } from './knowledge-data.mjs';
import { callCopy, callUrl, headerCall, quickCalls, topicKeys, callArrow } from './call.mjs';
const locales = {
  en: {
    sprint:'NIS2 Supplier Evidence Sprint', sprintSub:'Reusable answers to security questionnaires in 14 days.',
    schools:'Courses', org:'Business services', work:'Our work', resources:'Articles & FAQs', courses:'School programmes', teams:'Services for organisations',
    youth:'AI and online safety for teens', pupils:'Investigate a suspicious clip and build a working website.', teach:'AI for teachers', teachers:'Prepare a lesson, teach it and refine it with your colleagues.',
    agents:'Custom AI agents', agentTask:'Connect internal knowledge and assign tasks across models.',
    gov:'AI governance & standards', governance:'Get a written recommendation on one AI decision.', sec:'AI security & cloud', security:'Check access, prioritise findings and verify fixes.',
    auto:'Secure AI Automation', automation:'Measure staff time and AI cost per enquiry.', rag:'Private AI assistants', knowledge:'Get an answer with the source and access controls.',
    guides:'Free guides', guidesSub:'Practical resources you can use before a project.', trust:'Evidence & trust', trustSub:'Inspect the work, the platform choices and the methods.',
    about:'About SundAI', aboutSub:'Meet the people behind the training and project work.', menu:'Menu', language:'Language', pilot:'School pilot', talk:'Talk to us', nav:'Main navigation',
    studentEg:'The student project', studentLine:'Which offer really costs less?', studentLink:'See the school programmes', orgEg:'From our work', orgLine:'Can AI close a security incident?',orgLink:'See the Sentinel example',
    schoolLong:'A pilot for my school',orgLong:'A call about my organisation',pilotSub:'90 minutes with one group.',callSub:'A free 20-minute fit call.', privacy:'Privacy',terms:'Terms',a11y:'Accessibility',toTop:'Back to top',four:'All courses', legalName:'Operated by RIIMON HOLDINGS LTD', begin:'Skip to navigation destination'
  },
  he: {
    sprint:'NIS2 Supplier Evidence Sprint', sprintSub:'תוך 14 יום תקבלו תשובות שאפשר לשלב בשאלוני אבטחה נוספים.',
    schools:'קורסים',org:'שירותים לעסקים',work:'דוגמאות מהשטח',resources:'מאמרים ושאלות נפוצות',courses:'תוכניות לבתי ספר',teams:'שירותים לארגונים',
    youth:'AI ובטיחות ברשת לנוער',pupils:'בודקים סרטון חשוד ובונים אתר שאפשר להשתמש בו.',teach:'AI לצוותי הוראה',teachers:'מכינים שיעור, מלמדים ומשפרים אותו יחד עם עמיתים.',
    agents:'פיתוח סוכני AI לארגונים', agentTask:'מחברים סוכנים לידע פנימי ומחלקים משימות בין מודלים.',
    gov:'ממשל AI ותקינה',governance:'בדיקה של החלטה אחת והמלצה בכתב.',sec:'אבטחת AI וענן',security:'בודקים למי יש גישה ומה חשוב לתקן תחילה.',
    auto:'אוטומציה מאובטחת עם AI',automation:'מודדים זמן עבודה ועלות AI לכל פנייה.',rag:'עוזרי AI פרטיים',knowledge:'תשובה עם קישור למסמך שהעובד רשאי לקרוא.',
    guides:'מדריכים ללא תשלום',guidesSub:'חומרי עבודה שאפשר להיעזר בהם כבר לפני תחילת הפרויקט.',trust:'ניסיון ושיטות עבודה',trustSub:'הכירו את הפרויקטים, הכלים ושיטות הבדיקה שלנו.',
    about:'אודות SundAI (באנגלית)',aboutSub:'הכירו את מי שמוביל את ההדרכות והפרויקטים.',menu:'תפריט',language:'שפה',pilot:'פיילוט לבית ספר',talk:'שיחת היכרות',nav:'ניווט ראשי',
    studentEg:'פרויקט התלמידים',studentLine:'איזו הצעה באמת זולה יותר?',studentLink:'למסלולי בתי הספר',orgEg:'מהעבודה שלנו',orgLine:'האם AI יכול לסגור אירוע אבטחה?',orgLink:'לדוגמה של Microsoft Sentinel',
    schoolLong:'פיילוט לבית הספר שלנו',orgLong:'שיחת היכרות לארגון שלנו',pilotSub:'90 דקות עם קבוצה אחת.',callSub:'20 דקות, ללא תשלום.',privacy:'פרטיות',terms:'תנאי שימוש',a11y:'נגישות',toTop:'חזרה לראש העמוד',four:'לכל הקורסים',legalName:'מופעל על ידי RIIMON HOLDINGS LTD',begin:'דלגו ליעד בתפריט'
  },
  sv: {
    sprint:'NIS2 Supplier Evidence Sprint', sprintSub:'På 14 dagar får ni svar som ni kan återanvända i kundernas säkerhetsformulär.',
    schools:'Kurser',org:'Företagstjänster',work:'Våra projekt',resources:'Artiklar och frågor',courses:'Skolprogram',teams:'Tjänster för organisationer',
    youth:'AI och nätsäkerhet för unga',pupils:'Granska ett misstänkt klipp och bygg en fungerande webbplats.',teach:'AI för lärare',teachers:'Planera, genomför och förbättra en lektion tillsammans.',
    agents:'Skräddarsydda AI-agenter', agentTask:'Använd interna källor och fördela uppgifter mellan modeller.',
    gov:'AI-styrning och standarder',governance:'Få en skriftlig rekommendation om ett AI-beslut.',sec:'AI- och molnsäkerhet',security:'Granska behörigheter, prioritera brister och följ upp åtgärder.',
    auto:'Säker AI-automatisering',automation:'Mät arbetstid och AI-kostnad per ärende.',rag:'Privata AI-assistenter',knowledge:'Få svar med källhänvisningar och rätt behörigheter.',
    guides:'Kostnadsfria guider',guidesSub:'Praktiska underlag som ni kan använda redan före projektstart.',trust:'Erfarenhet och arbetssätt',trustSub:'Ta del av våra exempel, verktygsval och metoder.',
    about:'Om SundAI',aboutSub:'Möt personerna bakom utbildningarna och projekten.',menu:'Meny',language:'Språk',pilot:'Skolpilot',talk:'Kontakta oss',nav:'Huvudmeny',
    studentEg:'Elevprojektet',studentLine:'Vilket erbjudande är egentligen billigast?',studentLink:'Utforska skolprogrammen',orgEg:'Från våra uppdrag',orgLine:'Kan AI avsluta en säkerhetsincident?',orgLink:'Se exemplet med Microsoft Sentinel',
    schoolLong:'En pilot för min skola',orgLong:'Ett samtal för min organisation',pilotSub:'90 minuter med en grupp.',callSub:'Ett kostnadsfritt samtal på 20 minuter.',privacy:'Integritet',terms:'Villkor',a11y:'Tillgänglighet',toTop:'Till sidans början',four:'Alla kurser',legalName:'Drivs av RIIMON HOLDINGS LTD',begin:'Hoppa till menyval'
  },
  da: {
    sprint:'NIS2 Supplier Evidence Sprint', sprintSub:'På 14 dage får I svar, som I kan genbruge i sikkerhedsspørgeskemaer.',
    schools:'Kurser',org:'Erhverv',work:'Vores projekter',resources:'Artikler og spørgsmål',courses:'Skoleforløb',teams:'Ydelser til organisationer',
    youth:'AI og sikkerhed på nettet for unge',pupils:'Undersøg et mistænkeligt klip, og byg en fungerende hjemmeside.',teach:'AI for lærere',teachers:'Forbered, gennemfør og forbedr en lektion sammen.',
    agents:'Skræddersyede AI-agenter', agentTask:'Brug interne kilder, og fordel opgaver mellem modeller.',
    gov:'AI-governance og standarder',governance:'Få en skriftlig anbefaling om én AI-beslutning.',sec:'AI- og cloudsikkerhed',security:'Gennemgå adgange, prioritér fund, og kontrollér rettelser.',
    auto:'Sikker AI-automatisering',automation:'Mål arbejdstid og AI-omkostninger pr. sag.',rag:'Private AI-assistenter',knowledge:'Få svar med kilder og adgangskontrol.',
    guides:'Gratis vejledninger',guidesSub:'Praktisk materiale, I kan bruge allerede før et projekt.',trust:'Erfaring og metoder',trustSub:'Læs om vores projekter, værktøjer og arbejdsmetoder.',
    about:'Om SundAI',aboutSub:'Mød folkene bag undervisningen og projekterne.',menu:'Menu',language:'Sprog',pilot:'Skolepilot',talk:'Kontakt os',nav:'Hovedmenu',
    studentEg:'Elevprojektet',studentLine:'Hvilket tilbud er faktisk billigst?',studentLink:'Se skoleforløbene',orgEg:'Fra vores projekter',orgLine:'Må AI lukke en sikkerhedssag?',orgLink:'Se eksemplet med Microsoft Sentinel',
    schoolLong:'Et pilotforløb til min skole',orgLong:'En samtale for min organisation',pilotSub:'90 minutter med én gruppe.',callSub:'En gratis samtale på 20 minutter.',privacy:'Privatliv',terms:'Vilkår',a11y:'Tilgængelighed',toTop:'Til toppen',four:'Alle kurser',legalName:'Drives af RIIMON HOLDINGS LTD',begin:'Gå til menupunkt'
  }
};
const nativeNames={en:'English',he:'עברית',sv:'Svenska',da:'Dansk'};
const serviceSlugs=['compliance-ai-governance','cloud-security','secure-ai-automation','private-ai-agents-rag'];
const portal={
  en:{base:'/',training:'training/',services:'services/',guides:'free-guides/',trust:'trust/',about:'about/',book:'book/',terms:'terms/',privacy:'privacy.html',access:'accessibility.html'},
  sv:{base:'/sv/',training:'utbildning-forelasningar/',services:'tjanster/',guides:'free-guides/',trust:'tillit/',about:'om/',book:'book/',terms:'terms/',privacy:'integritet.html',access:'tillganglighet.html'},
  da:{base:'/da/',training:'kurser-foredrag/',services:'ydelser/',guides:'free-guides/',trust:'tillid/',about:'om/',book:'book/',terms:'terms/',privacy:'privatliv.html',access:'tilgaengelighed.html'}
};
function menuData(locale,{innerPage=false,home=false,course='',service='',booking=false,article='',hub=false,languagePaths=null}={}){
  const lang=locales[locale]?locale:'en', w=locales[lang],base=lang==='en'?'/':'/'+lang+'/';
  const local = id=>(innerPage?base:'')+'#'+id;
  const publicPaths=portal[lang]||portal.en;
  const live=key=>publicPaths.base+publicPaths[key];
  const serviceUrl=slug=>base+'services/'+slug+'/';
  const partner = trainingPartners[lang];
  const schoolRows=[[w.youth,w.pupils,base+'courses/youth/'],[w.teach,w.teachers,base+'courses/teachers/'],[beginners[lang].menu,beginners[lang].teaser,base+'courses/beginners/'],[partner.nav,partner.summary,local('training-partners')]];
  const orgRows=[[w.auto,w.automation,serviceUrl('secure-ai-automation')], [w.sec,w.security,serviceUrl('cloud-security')], [w.gov,w.governance,serviceUrl('compliance-ai-governance')], [w.rag,w.knowledge,serviceUrl('private-ai-agents-rag')], [w.agents,w.agentTask,serviceUrl('enterprise-ai-agents')]];
  const programme = {
    en:['Partners','Referral fees or delivery under your brand.'],
    he:['תוכנית השותפים','עמלת הפניה או שירות תחת המותג שלכם.'],
    da:['Partnerprogram','Henvis kunder eller sælg i eget navn.'],
    sv:['Partnerprogram','Förmedla kunder eller sälj i eget namn.']
  };
  orgRows.splice(3,0,[grcCopy[lang].nav,grcCopy[lang].sub,serviceUrl(grcSlug)]);
  if (!home) orgRows.splice(4,0,[w.sprint,w.sprintSub,base+'evidence-sprint/',lang]);
  orgRows.push([...programme[lang],base+'partners/']);
  const articles=knowledge[lang];
  const resourceRows=[[articles.articles,guideIndex[lang].navSummary,base+'read/'],[articles.faq,articles.faqIntro,local('faq')],[w.guides,w.guidesSub,base+'free-guides/'],[w.trust,w.trustSub,trustPaths[lang]],[w.about,w.aboutSub,live('about')]];
  let suffix=hub?'read/':booking?'intro-call/':'';
  if(innerPage && articleSlugs.includes(article))suffix='read/'+article+'/';
  if(innerPage && courseTopics.includes(course))suffix='courses/'+course+'/';
  if(innerPage && serviceSlugs.includes(service))suffix='services/'+service+'/';
  const languageLinks=Object.entries(nativeNames).map(([key,name])=>{
    const stem=key==='en'?'/':'/'+key+'/';
    const target=languagePaths ? languagePaths[key] : stem+suffix;
    if (!target) return '';
    return '<a href="'+target+'" lang="'+key+'" hreflang="'+key+'" '+(key===lang?'aria-current="true"':'')+'>'+name+'<span>'+key.toUpperCase()+'</span></a>';
  }).join('');
  return {w,base,local,live,schoolRows,orgRows,resourceRows,languageLinks,lang,topic:course||service||'general',booking};
}
const chevron='<i class="fr-caret" aria-hidden="true"></i>';
function point(index){return '<i class="fr-point fr-pt-'+index+'" aria-hidden="true"><i></i></i>';}
function rows(items){return items.map(([name,desc,url,language],i)=>'<a class="fr-entry" href="'+url+'"'+(language?' hreflang="'+language+'"':'')+'>'+point(i)+'<span><strong>'+name+'</strong><small>'+desc+'</small></span></a>').join('');}
function displayDemo(kind){
  if(kind==='school')return '<div class="fr-picture fr-pic-receipt" aria-hidden="true"><div class="fr-paper"><b>Teen Tech AI</b><i></i><i></i><div><s>€26.00</s><strong>€24.00</strong></div></div></div>';
  return '<div class="fr-picture fr-pic-chip" aria-hidden="true"><b>SundAI</b></div>';
}
function desktopMega(label,panel,kind,w,local,extra=''){
  const school=kind==='school';
  const mainLink=local(school?'schools':'example-incidents');
  return '<details class="fr-mega fr-group" data-fr-mega><summary>'+label+chevron+'</summary><div class="fr-drop"><div class="fr-drop-list">'+rows(panel)+extra+'</div>'+displayDemo(school?'school':'org')+'<a class="fr-proof" href="'+mainLink+'"><small>'+(school?w.studentEg:w.orgEg)+'</small><strong>'+(school?w.studentLine:w.orgLine)+'</strong><span>'+(school?w.studentLink:w.orgLink)+' ↗</span></a></div></details>';
}
function mobileGroup(label,items,more){return '<details class="fr-group" data-fr-accordion><summary>'+label+chevron+'</summary><div class="fr-mobile-links">'+rows(items)+more+'</div></details>';}
export function renderHeader(locale='en', options={}){
  const d=menuData(locale,options), {w,local}=d;
  const sprint = d.base+'evidence-sprint/';
  const sprintLink = mobile => options.home
    ? '<a href="'+sprint+'" hreflang="'+d.lang+'" lang="en" class="'+(mobile?'fr-mobile-simple ':'')+'fr-sprint-link">Evidence Sprint</a>'
    : '';
  const action = mobile => options.home
    ? '<a class="fr-button fr-purple fc-nav fr-sprint-call'+(mobile?' fc-mobile':'')+'" href="'+sprint+'#call" hreflang="'+d.lang+'">'+sprintCopy[d.lang].cta+'</a>'
    : headerCall(d.lang,d.topic,mobile,d.booking);
  const blogLabel = {en:'Blog', he:'בלוג', sv:'Blogg', da:'Blog'}[d.lang];
  const blogSlot = '<template data-blog-label="'+blogLabel+'"></template>';
  const langs='<details class="fr-lang fr-group"><summary aria-label="'+w.language+'">'+d.lang.toUpperCase()+chevron+'</summary><div class="fr-langs">'+d.languageLinks+'</div></details>';
  const mobileLanguage='<details class="fr-group" data-fr-accordion><summary>'+w.language+chevron+'</summary><div class="fr-langs">'+d.languageLinks+'</div></details>';
  return '<header class="fr-header" id="fr-top"><div class="fr-bar"><a class="fr-brand" href="'+d.base+'" aria-label="SundAI"><img src="/assets/sundai-wordmark-dark.svg" width="500" height="117" alt="SundAI"></a><nav class="fr-desk-nav" aria-label="'+w.nav+'">'+sprintLink(false)+desktopMega(w.org,d.orgRows,'org',w,local)+desktopMega(w.schools,d.schoolRows,'school',w,local)+'<a href="'+local('examples')+'">'+w.work+'</a>'+desktopMega(w.resources,d.resourceRows,'resources',w,local,blogSlot)+'</nav><div class="fr-utilities">'+langs+action(false)+'</div>'+action(true)+'<details class="fr-mobile" data-fr-mobile><summary>'+w.menu+'<i class="fr-dots-trigger" aria-hidden="true"></i></summary><div class="fr-drawer"><nav aria-label="'+w.nav+'">'+sprintLink(true)+mobileGroup(w.org,d.orgRows,'<a href="'+local('organisations')+'">'+w.teams+' ↗</a>')+mobileGroup(w.schools,d.schoolRows,'<a href="'+local('schools')+'">'+w.courses+' ↗</a>')+'<a class="fr-mobile-simple" href="'+local('examples')+'">'+w.work+'</a>'+mobileGroup(w.resources,d.resourceRows,blogSlot)+mobileLanguage+'</nav><div class="fr-drawer-end">'+action(false)+'</div></div></details></div></header>';
}
export function renderFooter(locale='en',options={}){
  const d=menuData(locale,options),w=d.w;
  const c = callCopy[locale], quick = quickCalls[locale];
  const topic = options.homeClosingCopy || d.topic === 'secure-ai-automation' ? 'roi-check'
    : d.topic === 'partners' ? 'partner-chat' : d.topic;
  const offer = quick.topics[topic];
  const choice=(topic,title,sub)=>'<a class="fr-contact-choice" href="'+callUrl(locale,topic,'footer')+'"><span><strong>'+title+'</strong><small>'+sub+'</small></span>'+callArrow+'</a>';
  const choices = offer
    ? choice(topic,offer.label,quick.subject) + (options.homeClosingCopy ? choice('schools',c.school,w.callSub) : '')
    : topic === 'general'
      ? choice('schools',c.school,c.schoolLine) + choice('organisations',c.org,c.orgLine)
      : choice(topic,c.cta,c.footnote);
  const description=offer?.outcome ?? (topic==='general'?c.footer:c.outcomes[topicKeys.indexOf(topic)]);
  const section=d.booking || options.showClose===false ? '' :'<section class="fr-close" id="intro-conversation"><div class="fr-close-inner"><div><h2>'+(offer?.heading ?? c.title)+'</h2><p>'+description+'</p></div><div class="fr-choices">'+choices+'</div></div></section>';
  return '<footer class="fr-footer">'+section+'<div class="fr-base">'+renderFrameworkStrip(d.lang)+'<div class="fr-base-row"><a class="fr-brand" href="'+d.base+'" aria-label="SundAI"><img src="/assets/sundai-wordmark-dark.svg" alt="SundAI" width="500" height="117"></a><div class="fr-footer-nav"><a href="'+d.local('organisations')+'">'+w.org+'</a><a href="'+d.local('schools')+'">'+w.courses+'</a><a href="'+d.local('courses')+'">'+w.four+'</a><a href="'+d.local('examples')+'">'+w.work+'</a><a href="'+d.live('about')+'">'+w.about+'</a></div><a class="fr-back" href="#fr-top">'+w.toTop+' ↑</a></div><div class="fr-legal"><span>© 2026 SundAI · '+w.legalName+'</span><div><a href="'+d.live('privacy')+'">'+w.privacy+'</a><a href="'+d.live('terms')+'">'+w.terms+'</a><a href="'+d.live('access')+'">'+w.a11y+'</a></div></div></div></footer>';
}
