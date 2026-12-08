// Cloudflare Worker: returns today's top headlines as JSON for the News section.
//   GET /?lang=ne  -> top headlines from ekantipur.com (Nepali)
//   GET /?lang=en  -> top headlines from thehimalayantimes.com (English)
// It reads each newspaper's public homepage and links back to the original articles.
// Page layouts change, so adjust the patterns below if headlines stop appearing.
const SRC = {
  ne: { home: 'https://ekantipur.com/', re: /<h([1-4])[^>]*>\s*<a[^>]+href="([^"#]+)"[^>]*>([\s\S]*?)<\/a>/gi },
  en: { home: 'https://thehimalayantimes.com/', re: /<h([1-4])[^>]*>\s*<a[^>]+href="([^"#]+)"[^>]*>([\s\S]*?)<\/a>/gi }
};
const ENT = { '&amp;': '&', '&quot;': '"', '&#39;': "'", '&lt;': '<', '&gt;': '>', '&nbsp;': ' ' };
const clean = (s) => s.replace(/<[^>]*>/g, ' ').replace(/&[#\w]+;/g, (m) => ENT[m] || ' ').replace(/\s+/g, ' ').trim();
export default {
  async fetch(req) {
    const lang = new URL(req.url).searchParams.get('lang') === 'en' ? 'en' : 'ne';
    const { home, re } = SRC[lang];
    const cors = { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*', 'cache-control': 'public, max-age=600' };
    try {
      const html = await (await fetch(home, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; PortfolioNews/1.0)' }, cf: { cacheTtl: 600 } })).text();
      const seen = new Set(), found = [];
      for (const m of html.matchAll(re)) {
        let url = m[2].startsWith('http') ? m[2] : new URL(m[2], home).href;
        const title = clean(m[3]);
        if (!url.startsWith(home) || title.length < 18 || seen.has(url)) continue;
        seen.add(url); found.push({ title, url, lvl: +m[1], pos: found.length });
      }
      found.sort((a, b) => a.lvl - b.lvl || a.pos - b.pos);   // biggest stories first
      const items = found.slice(0, 6).map(({ title, url }) => ({ title, url }));
      return new Response(JSON.stringify(items), { headers: cors });
    } catch (e) { return new Response('[]', { status: 502, headers: cors }); }
  }
};
