const api = 'https://api.heycatch.ai/v1/articles';
const freshSeconds = 120;
const retentionSeconds = 300;

export function validSlug(slug) {
  return typeof slug === 'string' && slug.length > 0 && slug !== '.' && slug !== '..' && !/[\/\\\u0000-\u001f\u007f]/u.test(slug);
}

function checkSummary(article) {
  if (!article || !validSlug(article.slug) || typeof article.title !== 'string' || !article.title.trim()) {
    throw new Error('Invalid article');
  }
  return article;
}

class ApiError extends Error {
  constructor(status) {
    super('Article service unavailable');
    this.status = status;
  }
}

async function getJson(key, path, query) {
  const url = new URL(api + path);
  url.search = new URLSearchParams({key, ...query});
  const get = () => fetch(url, {redirect:'manual', signal:AbortSignal.timeout(6000)});
  let response = await get();
  if (response.status === 429) {
    const after = response.headers.get('Retry-After') || '1';
    const delay = /^\d+$/.test(after) ? Number(after) * 1000 : Date.parse(after) - Date.now();
    // A long cooldown should not hold an incoming web request open.
    if (Number.isFinite(delay) && delay <= 6000) {
      await response.body?.cancel();
      if (delay > 0) await new Promise(resolve => setTimeout(resolve, delay));
      response = await get();
    } else {
      const error = new ApiError(429);
      error.retryAt = Date.now() + (Number.isFinite(delay) ? Math.max(1000, delay) : 6000);
      throw error;
    }
  }
  if (!response.ok) throw new ApiError(response.status);
  return response.json();
}

// Scope the edge cache to the configured project without putting the API key in its URL.
async function readThrough(env, resource, load) {
  const key = env.HEYCATCH_API_KEY;
  if (!key) return {state:'unconfigured'};
  const cache = globalThis.caches?.default;
  let cacheKey, previous;
  if (cache) {
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key)));
    const scope = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
    cacheKey = new Request('https://sundaibot.com/__blog_cache/v1/' + scope + '/' + resource);
    try { previous = await (await cache.match(cacheKey))?.json(); } catch { /* Fetch directly on cache failure. */ }
    if (previous && Date.now() < previous.refreshAt) return previous.result;
  }
  let result, ttl = retentionSeconds, refreshAt = Date.now() + freshSeconds * 1000;
  try {
    result = {state:'ok', value:await load(key)};
  } catch (error) {
    if (error.status === 404) result = {state:'missing'};
    else if (error.status === 401 || error.status === 403) result = {state:'denied'};
    else {
      const fallback = previous?.result?.state === 'ok' ? previous.result : {state:'unavailable'};
      if (!error.retryAt) return fallback;
      // Preserve the cooldown separately from stale content's absolute expiry.
      result = fallback;
      refreshAt = error.retryAt;
      if (result.state === 'ok') ttl = Math.max(1, Math.ceil((previous.expiresAt - Date.now()) / 1000));
      else ttl = Math.max(1, Math.ceil((refreshAt - Date.now()) / 1000));
    }
    if (['denied','missing'].includes(result.state)) ttl = 60;
  }
  if (cache) {
    const entry = {result, refreshAt, expiresAt:Date.now() + ttl * 1000};
    try {
      await cache.put(cacheKey, Response.json(entry, {headers:{'Cache-Control':'public, max-age='+ttl}}));
    } catch { /* A full or unavailable cache must not take the site down. */ }
  }
  return result;
}

export function blogPresence(env) {
  return readThrough(env, 'presence', async key => {
    const page = await getJson(key, '', {limit:'1', offset:'0'});
    if (!Number.isSafeInteger(page.total) || page.total < 0) throw new Error('Invalid total');
    return page.total > 0;
  });
}

export function blogArticles(env) {
  return readThrough(env, 'list', async key => {
    const articles = new Map();
    let offset = 0, total;
    do {
      const page = await getJson(key, '', {limit:'50', offset:String(offset)});
      total = page.total;
      if (!Number.isSafeInteger(total) || total < 0 || !Array.isArray(page.articles) ||
          page.articles.length < Math.min(50, Math.max(0, total-offset))) throw new Error('Incomplete list');
      for (const article of page.articles) {
        checkSummary(article);
        articles.set(article.slug, article);
      }
      offset += 50;
    } while (offset < total);
    return [...articles.values()];
  });
}

export function blogArticle(env, slug) {
  return readThrough(env, 'post/'+encodeURIComponent(slug), async key => {
    const {article} = await getJson(key, '/'+encodeURIComponent(slug), {});
    checkSummary(article);
    if (typeof article.content_html !== 'string') throw new Error('Invalid article body');
    return article;
  });
}
