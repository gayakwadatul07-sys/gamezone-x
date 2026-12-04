/**
 * GAMEZONE X GLOBAL — Cloudflare Worker RSS proxy
 * Deploy this as a separate Worker named gamezone-x-rss.
 * Set NEXT_PUBLIC_RSS_PROXY_URL in the site build to its /news URL.
 * Only allowlisted feeds are fetched; no user-supplied URLs (SSRF protection).
 */
const FEEDS = [
  { name: 'GamesIndustry.biz', url: 'https://www.gamesindustry.biz/feed' },
  { name: 'PC Gamer', url: 'https://www.pcgamer.com/rss/' },
  { name: 'The Verge Gaming', url: 'https://www.theverge.com/rss/games/index.xml' },
];
const decode = s => (s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
function tag(xml, name) { const m = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i')); return m ? decode(m[1]) : ''; }
export default {
 async fetch(request) {
  const origin = request.headers.get('Origin') || '*';
  const headers = { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': origin, 'access-control-allow-methods': 'GET, OPTIONS', 'access-control-allow-headers': 'Content-Type', 'cache-control': 'public, max-age=900' };
  if (request.method === 'OPTIONS') return new Response(null, { headers });
  if (request.method !== 'GET') return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers });
  const url = new URL(request.url);
  if (url.pathname !== '/news') return new Response('Not found', { status: 404 });
  const results = await Promise.all(FEEDS.map(async feed => {
   try {
    const res = await fetch(feed.url, { headers: { 'user-agent': 'GAMEZONE-X-RSS/1.0' }, cf: { cacheTtl: 900 } });
    if (!res.ok) throw new Error('Feed unavailable');
    const xml = await res.text();
    const items = [...xml.matchAll(/<(item|entry)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)].slice(0, 12).map(m => {
     const block = m[2];
     const title = tag(block, 'title');
     const link = (block.match(/<link[^>]*href=["']([^"']+)["']/i) || [])[1] || tag(block, 'link');
     const date = tag(block, 'pubDate') || tag(block, 'published') || tag(block, 'updated');
     return { title, link, date, source: feed.name };
    }).filter(x => x.title && /^https:\/\//i.test(x.link));
    return items;
   } catch { return []; }
  }));
  const items = results.flat().sort((a,b) => Date.parse(b.date || 0) - Date.parse(a.date || 0)).slice(0, 30);
  return new Response(JSON.stringify({ updatedAt: new Date().toISOString(), items }), { headers });
 }
};
