// Daily news sync. Run by GitHub Actions: node scripts/fetch-news.mjs
// Reads the public homepages of ekantipur.com (Nepali) and thehimalayantimes.com (English),
// picks the top headlines and saves them to data/news.json, which the site loads on every visit.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const SRC = {
  ne: { home: 'https://ekantipur.com/', host: 'ekantipur.com', article: /\/\d{4}\/\d{2}\/\d{2}\// },
  en: { home: 'https://thehimalayantimes.com/', host: 'thehimalayantimes.com', article: /^\/[a-z0-9-]+\/[a-z0-9-]{20,}\/?$/i }
};
const ENT = { '&amp;': '&', '&quot;': '"', '&#39;': "'", '&#039;': "'", '&lt;': '<', '&gt;': '>', '&nbsp;': ' ', '&rsquo;': '\u2019', '&lsquo;': '\u2018' };
const clean = (s) => s.replace(/<[^>]*>/g, ' ').replace(/&#?\w+;/g, (m) => ENT[m] || ' ').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();

export function parse(html, s, limit = 6) {
  // Headlines are ranked by how prominent the newspaper makes them: h1 and h2 (lead stories) come
  // before h3 and h4, and within the same level the order on the homepage is kept. The biggest story is first.
  const found = [], seen = new Set();
  const re = /<h([1-4])[^>]*>\s*(?:<[^>]+>\s*)*<a\b[^>]*?href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  for (const m of html.matchAll(re)) {
    let url;
    try { url = new URL(m[2], s.home); } catch { continue; }
    if (url.hostname.replace(/^www\./, '') !== s.host || !s.article.test(url.pathname)) continue;
    url.hash = ''; url.search = '';
    const title = clean(m[3]);
    if (title.length < 20 || seen.has(url.href)) continue;
    seen.add(url.href); found.push({ title, url: url.href, lvl: +m[1], pos: found.length });
  }
  found.sort((a, b) => a.lvl - b.lvl || a.pos - b.pos);
  return found.slice(0, limit).map(({ title, url }) => ({ title, url }));
}

async function get(url) {
  const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; PortfolioNewsBot/1.0)', 'accept-language': 'ne,en;q=0.8' } });
  if (!r.ok) throw new Error(url + ' -> ' + r.status);
  return r.text();
}

async function main() {
  const file = 'data/news.json';
  let prev = {};
  try { prev = JSON.parse(await readFile(file, 'utf8')); } catch {}
  const next = { updated: new Date().toISOString(), ne: prev.ne || [], en: prev.en || [] };
  for (const lang of Object.keys(SRC)) {
    try {
      const items = parse(await get(SRC[lang].home), SRC[lang]);
      console.log(lang, 'headlines found:', items.length);
      if (items.length >= 3) next[lang] = items; else console.log(lang, 'too few headlines, keeping the previous list');
    } catch (e) { console.log(lang, 'failed, keeping the previous list:', e.message); }
  }
  await writeFile(file, JSON.stringify(next, null, 1) + '\n');
}
if (process.argv[1] === fileURLToPath(import.meta.url)) main();
