import { sprintCopy } from './evidence-sprint-copy.mjs';
import { workflowGuides } from './workflow-guides.mjs';
import { homeFaqs } from './knowledge.mjs';
import { profileCopy } from './eric-profile-copy.mjs';
import { locales, searchCopy } from './search-copy.mjs';
import { guideIndex } from './knowledge-data.mjs';
import { legacyGuideLabel } from './legacy-guides.mjs';
const origin = 'https://sundaibot.com';
const socialLocales = {en:'en_GB', he:'he_IL', sv:'sv_SE', da:'da_DK'};
import { subsidyGuide } from './subsidy-guide.mjs';
import { contractGuide } from './contract-guide.mjs';
const defaultCover = origin + '/assets/brand-home/compliance-first.jpg';
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const entities = {'&amp;':'&','&quot;':'"','&#39;':"'",'&lt;':'<','&gt;':'>'};
const text = value => value.replace(/&(?:amp|quot|#39|lt|gt);/g, entity => entities[entity]);
const urlFor = (lang,parts) => origin + '/' + [...(lang==='en'?[]:[lang]),...parts].map(s=>s+'/').join('');
const structuredData = data => '<script type="application/ld+json">'+JSON.stringify(data).replaceAll('<','\\u003c')+'</script>';

export function optimisePage(html, route, isPublic = false, languagePaths) {
  const parts = route.split('/').filter(Boolean);
  const lang = locales.includes(parts[0]) ? parts.shift() : 'en';
  const [kind,slug] = parts;
  const info = searchCopy[lang];
  const course = kind==='courses';
  const title = !kind ? info.home+' | SundAI' : text(html.match(/<title>(.*?)<\/title>/s)[1]);
  const desc = !kind ? info.homeLead : text(html.match(/<meta name="description" content="([^"]*)"/)[1]);
  const localizedUrl = locale => languagePaths ? new URL(languagePaths[locale], origin).href : urlFor(locale,parts);
  const canonical = localizedUrl(lang);
  const org = {
    '@type': 'Organization',
    '@id': origin + '/#organization',
    name: 'SundAI',
    url: origin + '/',
    founder: {'@type': 'Person', name: profileCopy[lang].name},
    areaServed: ['Israel', 'Sweden', 'Denmark', 'Norway', 'Finland', 'Cyprus']
      .map(name => ({'@type': 'Country', name})),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer enquiries',
      url: urlFor(lang, ['intro-call']),
      availableLanguage: locales
    }
  };
  if (!kind) {
    org.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: info.home,
      itemListElement: Object.entries(info.homeServices).map(([path, name]) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name,
          url: new URL(path, canonical).href,
          provider: {'@id': org['@id']}
        }
      }))
    };
  }
  const guideCollection = kind==='read' || kind==='free-guides';
  const pageType = course?'Course':(kind==='services'||kind==='evidence-sprint')?'Service':guideCollection?(slug?'Article':'CollectionPage'):'WebPage';
  const entity = {'@context':'https://schema.org','@type':pageType,'@id':canonical+'#content',url:canonical,name:title.replace(/ \| SundAI$/,''),description:desc};
  if (pageType==='Article') {
    Object.assign(entity,{inLanguage:lang,headline:entity.name,publisher:org,mainEntityOfPage:canonical});
    const publication = html.match(/<time\b[^>]*\bdatetime="(\d{4}-\d{2}-\d{2})"/i);
    if (publication) Object.assign(entity,{author:org,datePublished:publication[1]});
    const revision = html.match(/<time itemprop="dateModified" datetime="(\d{4}-\d{2}-\d{2})"/);
    if (revision) entity.dateModified = revision[1];
  }
  if (pageType==='CollectionPage') Object.assign(entity,{inLanguage:lang,publisher:org});
  if(pageType==='WebPage') Object.assign(entity,{inLanguage:lang,publisher:org});
  if (html.includes('data-page-kind="eric-profile"')) {
    Object.assign(entity, {
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        '@id': localizedUrl('en') + '#eric',
        name: profileCopy[lang].name,
        url: canonical,
        image: origin + '/assets/brand-home/eric-ariel-rimon-540.webp',
        worksFor: {'@id': org['@id']}
      }
    });
  }
  if(pageType==='Course') Object.assign(entity, {inLanguage:lang, provider:org});
  if(pageType==='Service') entity.provider=org;
  if(pageType==='Service') entity.mainEntityOfPage = {'@type':'WebPage','@id':canonical,inLanguage:lang};
  const faq = !kind ? structuredData({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': canonical + '#faq',
    inLanguage: lang,
    isPartOf: {'@id': entity['@id']},
    mainEntity: homeFaqs(lang).map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {'@type': 'Answer', text: answer}
    }))
  }) : '';
  const illustrated = kind === 'read' && [subsidyGuide, ...workflowGuides].find(guide => guide.slug === slug);
  const articleLocales = illustrated ? ['en'] : locales;
  const alternatives = [...articleLocales,'x-default'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+localizedUrl(l==='x-default'?'en':l)+'">').join('');
  let breadcrumb = '';
  if (guideCollection) {
    const hubTitle = kind==='free-guides' ? legacyGuideLabel(lang) : guideIndex[lang].title;
    const pages = [{name:'SundAI',item:urlFor(lang,[])},{name:hubTitle,item:urlFor(lang,[kind])}];
    if (slug) pages.push({name:entity.name,item:canonical});
    breadcrumb = structuredData({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:pages.map((page,i)=>({'@type':'ListItem',position:i+1,...page}))});
  }
  const feed = kind==='read' && !slug ? '<link rel="alternate" type="application/rss+xml" title="'+escape(entity.name)+'" href="'+canonical+'feed.xml">' : '';
  const sprint = kind === 'evidence-sprint' && !slug ? sprintCopy[lang] : null;
  const useCover = !kind || kind === 'read' || Boolean(sprint);
  const isContract = kind === 'read' && slug === contractGuide.slug;
  const coverImage = sprint ? origin + '/assets/sprint-social/' + lang + '.jpg' : illustrated ? origin + illustrated.image : isContract ? origin + '/assets/brand-home/client-contract.jpg' : defaultCover;
  const coverAlt = sprint ? sprint.headline.join(' ') + ' ' + sprint.lead
    : illustrated ? illustrated.alt : isContract ? contractGuide.text[lang].alt : info.guideCover;
  if (useCover) entity.image = coverImage;
  const imageMeta = useCover
    ? '<meta property="og:image" content="'+coverImage+'"><meta property="og:image:type" content="'+(illustrated ? 'image/webp' : 'image/jpeg')+'"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="'+(illustrated ? '675' : '630')+'"><meta property="og:image:alt" content="'+escape(coverAlt)+'">'
    : '<meta property="og:image" content="'+origin+'/assets/social-card.png"><meta property="og:image:alt" content="'+escape(info.socialLogo)+'">';
  const localeMeta = '<meta property="og:locale" content="'+socialLocales[lang]+'">'+articleLocales.filter(l=>l!==lang)
    .map(l=>'<meta property="og:locale:alternate" content="'+socialLocales[l]+'">').join('');
  const searchTitle = illustrated?.searchTitle ? illustrated.searchTitle + ' | SundAI' : title;
  const meta = '<title>'+escape(searchTitle)+'</title><meta name="description" content="'+escape(desc)+'"><meta name="robots" content="'+(isPublic&&kind!=='intro-call'?'index,follow':'noindex,follow')+'"><link rel="canonical" href="'+canonical+'">'+alternatives+
    '<meta property="og:site_name" content="SundAI">'+localeMeta+'<meta property="og:type" content="'+(pageType==='Article'?'article':'website')+'"><meta property="og:title" content="'+escape(title)+'"><meta property="og:description" content="'+escape(desc)+'"><meta property="og:url" content="'+canonical+'">'+imageMeta+'<meta name="twitter:card" content="'+(useCover?'summary_large_image':'summary')+'">'+
    structuredData(entity)+faq+breadcrumb+feed+'<link rel="stylesheet" href="/assets/brand-home/brand.css">';
  return html.replace(/<title>[\s\S]*?<\/title>|<meta name="(?:description|robots)"[^>]*>|<link rel="(?:alternate|canonical)"[^>]*>/g,'').replace('</head>',meta+'</head>');
}
export function sitemap(routes) {
  const urls = [...new Set(routes)].filter(route=>!route.split('/').includes('intro-call')).map(route=>'<url><loc>'+origin+'/'+(route?route+'/':'')+'</loc></url>');
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('')+'</urlset>\n';
}
