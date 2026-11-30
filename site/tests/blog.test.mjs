import {test} from 'node:test';
import assert from 'node:assert/strict';
import worker from '../../worker.js';
import {renderBlogShell} from '../../scripts/brand-home/knowledge.mjs';
import {blogPresence} from '../functions/_shared/heycatch.js';

const origin = 'https://sundaibot.com';
const shell = renderBlogShell();
const article = {
  slug:'בדיקה', title:'Example & update', published:'2026-11-29', updated:'2026-11-30',
  language:'he', read_time:4, meta_description:'Only in the head',
  jsonLd:{'@type':'Article', description:'<example>'},
  content_html:'<h2>Key takeaways</h2><ul><li>Opening</li></ul><h2 id="שיטות">Methods <em>&amp; notes</em></h2><p>Body</p><table><tr><td>Cell</td></tr></table><h2 id="faq">FAQ</h2><h3>Question?</h3>'
};

function setup(t, api, key = 'fixture') {
  const values = new Map(), calls = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(url.origin,'https://api.heycatch.ai');
    assert.equal(url.searchParams.get('key'),key);
    assert.equal(init?.headers, undefined);
    assert.equal(init.redirect, 'manual');
    calls.push(url);
    return api(url);
  });
  t.after(() => { delete globalThis.caches; });
  globalThis.caches = {default:{
    async match(req) { return values.get(req.url)?.clone(); },
    async put(req, response) { assert.ok(!req.url.includes('fixture')); values.set(req.url,response); }
  }};
  const env = {HEYCATCH_API_KEY:key, ASSETS:{async fetch(req) {
    const path = new URL(req.url).pathname;
    const bodies = {'/blog/':shell, '/404':'<h1>SundAI 404</h1>', '/sitemap.xml':'<urlset><url><loc>'+origin+'/read/</loc></url></urlset>'};
    assert.ok(path in bodies);
    return new Response(bodies[path], {headers:{'content-type':path.endsWith('.xml')?'application/xml':'text/html','x-frame-options':'DENY'}});
  }}};
  return {env, calls, page:(path,method) => worker.fetch(new Request(origin+path,{method}),env)};
}

test('index and sitemap include every page, existing URLs and only the requested visible metadata', async t => {
  const articles = Array.from({length:105}, (_,i)=>({...article, slug:'post-'+i, title:'Title '+i}));
  const {page,calls} = setup(t, url => {
    const offset = Number(url.searchParams.get('offset'));
    assert.equal(url.searchParams.get('limit'),'50');
    return Response.json({articles:articles.slice(offset,offset+50), total:105});
  });
  const html = await (await page('/blog')).text();
  assert.equal((html.match(/<h2 lang="he" dir="rtl">/g)||[]).length,105);
  assert.match(html,/href="\/blog\/post-104"/);
  assert.doesNotMatch(html,/Only in the head/);
  assert.equal((html.match(/class="fr-entry" href="\/blog"/g)||[]).length,2);
  assert.match(html,/November 29, 2026/);
  assert.match(html,/4 min read/);
  const sitemap = await (await page('/sitemap.xml')).text();
  assert.match(sitemap,/<loc>https:\/\/sundaibot\.com\/read\/<\/loc>/);
  assert.match(sitemap,/post-104<\/loc><lastmod>2026-11-30/);
  assert.equal((sitemap.match(/<url>/g)||[]).length,107);
  assert.deepEqual(calls.map(url=>url.searchParams.get('offset')),['0','50','100']);
});

test('article preserves heading targets, body order, RTL, canonical URL, metadata and safe structured data', async t => {
  const {page,calls} = setup(t, () => Response.json({article}));
  const path = '/blog/'+encodeURIComponent(article.slug);
  const response = await page(path);
  const html = await response.text();
  assert.equal(response.status,200);
  assert.equal(response.headers.get('x-frame-options'),'DENY');
  assert.equal(calls[0].pathname,'/v1/articles/'+encodeURIComponent(article.slug));
  assert.equal((html.match(/<h1>/g)||[]).length,1);
  assert.match(html,/<article lang="he" dir="rtl">/);
  assert.match(html,/<title>Example &amp; update<\/title>/);
  assert.match(html,/<meta property="og:type" content="article">/);
  assert.ok(html.includes('href="'+origin+path+'"'));
  const ld = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1];
  assert.ok(ld.includes('\\u003c'));
  assert.equal(JSON.parse(ld).mainEntityOfPage,origin+path);
  const main = html.match(/<main[\s\S]+?<\/main>/)[0];
  assert.doesNotMatch(main,/Only in the head|href="#faq"/);
  assert.ok(main.indexOf('Opening') < main.indexOf('Table of contents') && main.indexOf('Table of contents') < main.indexOf('<h2 id='));
  assert.ok(main.includes('href="#'+encodeURIComponent('שיטות')+'"'));
  assert.match(main,/<h2 id="faq">FAQ<\/h2><h3>Question\?<\/h3>/);
  assert.equal(await (await page(path,'HEAD')).text(),'');
  assert.equal(calls.length,1);
});

test('filters unsafe HTML while preserving text, links and article elements, and omits an empty TOC', async t => {
  const html = '<h1>Extra</h1><p onclick="ignore()">Text <strong>first</strong></p><script>hiddenCode()</script><style>.x{}</style><iframe src="/x"></iframe><a href="javascript:ignore()">label</a><a href="https://example.org">source</a><blockquote>quote</blockquote><h2 id="faq">FAQ</h2>';
  const {page} = setup(t, () => Response.json({article:{...article,content_html:html}}));
  const result = await (await page('/blog/'+encodeURIComponent(article.slug))).text();
  assert.doesNotMatch(result,/onclick|javascript:|hiddenCode|<iframe|Table of contents|<h1>Extra/);
  assert.match(result,/<strong>first<\/strong>/);
  assert.match(result,/<a href="https:\/\/example.org">source<\/a>/);
  assert.match(result,/<blockquote>quote<\/blockquote>/);
});

test('TOC precedes the article when there is no opening takeaways list', async t => {
  const {page} = setup(t, () => Response.json({article:{...article,content_html:'<p>First line</p><h2 id="section">Section</h2>'}}));
  const html = await (await page('/blog/'+encodeURIComponent(article.slug))).text();
  assert.ok(html.indexOf('Table of contents') < html.indexOf('<p>First line'));
});

test('empty blog is reachable and hides both navigation links, presence uses one record', async t => {
  const {env,page,calls} = setup(t, () => Response.json({articles:[],total:0}));
  const response = await page('/blog');
  assert.equal(response.status,200);
  const html = await response.text();
  assert.match(html,/No articles yet/);
  assert.doesNotMatch(html,/class="fr-entry" href="\/blog"/);
  assert.equal((await blogPresence(env)).value,false);
  assert.equal(calls.at(-1).searchParams.get('limit'),'1');
});

test('missing articles use the branded 404 and malformed paths never reach the provider', async t => {
  const {page,calls} = setup(t, () => new Response(null,{status:404}));
  for (const path of ['/blog/unknown','/blog/a%2Fb','/blog/%ZZ']) {
    const response = await page(path);
    assert.equal(response.status,404);
    assert.match(await response.text(),/SundAI 404/);
  }
  assert.equal(calls.length,1);
  assert.equal((await page('/blog/')).headers.get('location'), origin+'/blog');
});

test('retry once, reuse fresh data, fall back on temporary errors, and clear content on revocation', async t => {
  let served = 0, status = 200, now = Date.now();
  t.mock.method(Date,'now',()=>now);
  const {page,calls} = setup(t, () => {
    if (++served===1) return new Response(null,{status:429,headers:{'Retry-After':'0'}});
    return status===200 ? Response.json({articles:[article],total:1}) : new Response(null,{status});
  });
  const read = async () => (await page('/blog')).text();
  assert.match(await read(),/Example &amp; update/);
  assert.equal(calls.length,2);
  assert.match(await read(),/Example &amp; update/);
  assert.equal(calls.length,2);
  now += 121000; status = 502;
  assert.match(await read(),/Example &amp; update/);
  status = 403;
  assert.doesNotMatch(await read(),/Example &amp; update/);
  assert.match(await read(),/No articles yet/);
});

test('missing credentials and upstream failures give usable pages without exposing configuration', async t => {
  const {page,calls} = setup(t, () => { throw new Error('network'); }, '');
  const index = await page('/blog');
  assert.equal(index.status,200);
  assert.match(await index.text(),/temporarily unavailable/);
  assert.equal((await page('/blog/a')).status,503);
  assert.equal(calls.length,0);
});

test('registered www project host serves the blog directly with the production canonical', async t => {
  const {env} = setup(t, () => Response.json({articles:[],total:0}));
  const index = await worker.fetch(new Request('https://www.sundaibot.com/blog'), env);
  assert.equal(index.status, 200);
  assert.match(await index.text(), /rel="canonical" href="https:\/\/sundaibot\.com\/blog"/);
  const home = await worker.fetch(new Request('https://www.sundaibot.com/'), env);
  assert.equal(home.status, 308);
  assert.equal(home.headers.get('location'), origin+'/');
});
