import {fromHtml} from 'hast-util-from-html';
import {sanitize} from 'hast-util-sanitize';
import {toHtml} from 'hast-util-to-html';
import {blogArticle, blogArticles, validSlug} from './heycatch.js';

const origin = 'https://sundaibot.com';
const urlFor = slug => '/blog/'+encodeURIComponent(slug);
const esc = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const articleSchema = {
  tagNames:['h2','h3','h4','h5','h6','p','ul','ol','li','dl','dt','dd','table','caption','thead','tbody','tfoot','tr','th','td','a','blockquote','strong','em','b','i','s','sup','sub','br','hr','pre','code','kbd','div','span','section'],
  attributes:{h2:['id'], a:['href','title'], ol:['start'], li:['value'], th:['scope','colSpan','rowSpan'], td:['colSpan','rowSpan']},
  protocols:{href:['https','http','mailto']},
  strip:['script','style','iframe','template','svg','math','noscript','object'],
  clobber:[] // Only h2 IDs survive. Preserve the publisher's fragment targets.
};

const nodeText = node => node.type === 'text' ? node.value : (node.children || []).map(nodeText).join('');

function renderBody(source) {
  const tree = sanitize(fromHtml(source, {fragment:true}), articleSchema);
  const links = [];
  function collect(node) {
    if (node.tagName === 'h2' && node.properties.id && node.properties.id !== 'faq') {
      links.push('<li><a href="#'+esc(encodeURIComponent(node.properties.id))+'">'+esc(nodeText(node))+'</a></li>');
    }
    node.children?.forEach(collect);
  }
  collect(tree);
  if (!links.length) return toHtml(tree);
  const toc = '<nav class="blog-toc" aria-label="Table of contents" lang="en"><h2>Table of contents</h2><ol>'+links.join('')+'</ol></nav>';
  // The publisher's optional opening H2 and list precede the rest of the body.
  const blocks = tree.children.filter(n => n.type !== 'text' || n.value.trim());
  const [heading, list] = blocks;
  const hasTakeaways = heading?.tagName === 'h2' && !heading.properties.id &&
    ['ul','ol'].includes(list?.tagName);
  const split = hasTakeaways ? tree.children.indexOf(list)+1 : 0;
  const part = children => toHtml({type:'root', children});
  return part(tree.children.slice(0,split))+toc+part(tree.children.slice(split));
}

function metadata(article) {
  const published = article.published || article.published_at;
  const date = new Date(published);
  const fields = [];
  if (published && Number.isFinite(date.getTime())) {
    const label = new Intl.DateTimeFormat('en', {dateStyle:'long', timeZone:'UTC'}).format(date);
    fields.push('<time datetime="'+esc(published)+'">'+label+'</time>');
  }
  const minutes = Number(article.read_time);
  if (Number.isFinite(minutes) && minutes > 0) fields.push('<span>'+minutes+' min read</span>');
  return '<p class="kn-byline" lang="en" dir="ltr">'+fields.join(' · ')+'</p>';
}

function languageAttrs(language) {
  if (typeof language !== 'string' || !/^[a-z]{2,3}(?:-[a-z0-9]{1,8})*$/i.test(language)) return '';
  const rtl = /^(ar|he|fa|ur)(-|$)/i.test(language);
  return ' lang="'+esc(language)+'"'+(rtl ? ' dir="rtl"' : '');
}

function pageHead(title, description, canonical, article) {
  const json = article?.jsonLd;
  let schema = '';
  if (json && typeof json === 'object' && !Array.isArray(json) && Object.keys(json).length) {
    const data = json.url ? json : {...json, url:canonical, mainEntityOfPage:canonical};
    schema = '<script type="application/ld+json">'+JSON.stringify(data).replaceAll('<','\\u003c')+'</script>';
  }
  return '<title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'">'+
    '<link rel="canonical" href="'+esc(canonical)+'"><meta property="og:url" content="'+esc(canonical)+'">'+
    '<meta property="og:type" content="'+(article?'article':'website')+'"><meta property="og:title" content="'+esc(title)+'">'+
    '<meta property="og:description" content="'+esc(description)+'"><meta name="twitter:card" content="summary">'+
    '<meta name="twitter:title" content="'+esc(title)+'"><meta name="twitter:description" content="'+esc(description)+'">'+schema;
}

function indexMain(articles, message) {
  // These editorial guides have canonical URLs in the reading library.
  const guide = '<article><h2 lang="en"><a href="/read/admin-mfa-security-questionnaire/">Maya left in September. Can she still sign in?</a></h2>'+metadata({published:'2026-12-30',read_time:2})+'</article>' +
    '<article><h2 lang="en"><a href="/read/ai-customer-message-summaries/">We write every reply ourselves. Are we still using AI?</a></h2>'+metadata({published:'2026-12-30',read_time:2})+'</article>' +
    '<article><h2 lang="en"><a href="/read/ai-appointment-rescheduling/">AI appointment rescheduling without losing the original slot</a></h2>'+metadata({published:'2026-12-28',read_time:4})+'</article>' +
    '<article><h2 lang="en"><a href="/read/ai-automation-handover-checklist/">AI automation handover checklist for agencies and MSPs</a></h2>'+metadata({published:'2026-12-28',read_time:4})+'</article>' +
    '<article><h2 lang="en"><a href="/read/ai-subsidy-budget-2027/">A 50% AI subsidy covered 29% of the budget in our 2027 example</a></h2>'+metadata({published:'2026-12-22',read_time:7})+'</article>';
  const cards = articles.map(a => '<article><h2'+languageAttrs(a.language)+'><a href="'+esc(urlFor(a.slug))+'">'+esc(a.title)+'</a></h2>'+metadata(a)+'</article>').join('');
  return '<main id="main" class="kn-home kn-hub"><div class="kn-section"><header><h1>Blog</h1></header>'+
    (cards ? '<div class="kn-articles blog-list">'+guide+cards+'</div>' : '<p>'+esc(message)+'</p>')+'</div></main>';
}

function articleMain(a) {
  return '<main id="main" class="kn-reading"><article'+languageAttrs(a.language)+'><a lang="en" class="kn-back" href="/blog">Blog</a>'+
    '<header><h1>'+esc(a.title)+'</h1>'+metadata(a)+'</header><div class="blog-body">'+renderBody(a.content_html)+'</div></article></main>';
}

export function blogLink(label) {
  return '<a class="fr-entry" href="/blog"><i class="fr-point" aria-hidden="true"><i></i></i><span><strong>'+esc(label)+'</strong></span></a>';
}

function asset(request, env, path) {
  return env.ASSETS.fetch(new Request(new URL(path, request.url)));
}

function rewritten(request, original, body, status, type) {
  const headers = new Headers(original.headers);
  for (const name of ['etag','last-modified','content-length','content-encoding','location']) headers.delete(name);
  headers.set('content-type', type+'; charset=utf-8');
  headers.set('cache-control','public, max-age=0, must-revalidate');
  if (status >= 400) headers.set('x-robots-tag','noindex');
  return new Response(request.method === 'HEAD' ? null : body, {status, headers});
}

async function notFound(request, env) {
  const response = await asset(request, env, '/404');
  return rewritten(request, response, response.body, 404, 'text/html');
}

export async function serveBlog(request, env) {
  const url = new URL(request.url);
  if (url.pathname.endsWith('/')) {
    url.pathname = url.pathname.replace(/\/+$/, '');
    return Response.redirect(url, 308);
  }
  let slug;
  if (url.pathname !== '/blog') {
    try { slug = decodeURIComponent(url.pathname.slice(6)); } catch { return notFound(request, env); }
    if (!validSlug(slug)) return notFound(request, env);
  }
  const result = slug ? await blogArticle(env, slug) : await blogArticles(env);
  if (slug && result.state === 'missing') return notFound(request, env);
  const article = slug && result.state === 'ok' ? result.value : null;
  if (article && slug !== article.slug) {
    url.pathname = urlFor(article.slug);
    return Response.redirect(url, 308);
  }
  const articles = !slug && result.state === 'ok' ? result.value : [];
  const visible = Boolean(article || articles.length);
  const unavailable = !['ok','denied'].includes(result.state);
  const empty = unavailable ? 'Articles are temporarily unavailable.' : 'No articles yet.';
  const title = article ? article.title : 'SundAI Blog';
  const canonical = origin+(article ? urlFor(article.slug) : '/blog');
  const head = pageHead(title, article?.meta_description || (article ? '' : 'Articles from SundAI.'), canonical, article);
  const main = article ? articleMain(article) : indexMain(articles, empty);
  const shell = await asset(request, env, '/blog/');
  if (!shell.ok) return rewritten(request, shell, 'Blog temporarily unavailable.', 503, 'text/plain');
  const html = (await shell.text())
    .replace(/<template data-blog-label="([^"]+)"><\/template>/g, (_, label) => visible ? blogLink(label) : '')
    .replace(/<!--blog:(head|main)-->[\s\S]*?<!--blog:end-->/g, (_, slot) => slot === 'head' ? head : main);
  const status = slug && unavailable ? 503 : 200;
  return rewritten(request, shell, html, status, 'text/html');
}

export async function blogSitemap(request, env) {
  const [source, result] = await Promise.all([asset(request, env, '/sitemap.xml'), blogArticles(env)]);
  if (!source.ok) return source;
  const articles = result.state === 'ok' ? result.value : [];
  const urls = articles.map(a => {
    const updated = a.updated || a.updated_at;
    const modified = updated && Number.isFinite(Date.parse(updated)) ? '<lastmod>'+esc(updated)+'</lastmod>' : '';
    return '<url><loc>'+esc(origin+urlFor(a.slug))+'</loc>'+modified+'</url>';
  });
  const xml = (await source.text()).replace('</urlset>', () =>
    '<url><loc>'+origin+'/blog</loc></url>'+urls.join('')+'</urlset>');
  return rewritten(request, source, xml, 200, 'application/xml');
}
