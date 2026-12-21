// Checks the generated files, not just the source configuration. Run after `gatsby build`.
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const read = (file) => fs.readFileSync(path.join('public', file), 'utf8');
const home = read('index.html');
const sitemap = read('sitemap.xml');
const index = read('sitemap/sitemap-index.xml');
const urls = read('sitemap/sitemap-0.xml');
const feed = read('rss.xml');
const textSitemap = read('sitemap.txt').trim().split(/\r?\n/);
for (const url of textSitemap) {
  const file = path.join(decodeURIComponent(new URL(url).pathname), 'index.html');
  assert(!read(file).includes('\0'), `NUL in generated HTML: ${file}`);
}
// Each page must keep its own head; concurrent SSR once mixed Helmet output between pages.
for (const [, loc] of urls.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const html = read(path.join(decodeURIComponent(new URL(loc).pathname), 'index.html'));
  const canonical = html.match(/<link\b(?=[^>]*rel=["']canonical["'])(?=[^>]*href=["']([^"']+)["'])[^>]*>/i);
  assert(canonical && canonical[1] === loc, `page head missing or from another page: ${loc}`);
  assert.match(html, /<title\b[^>]*>[^<]+<\/title>/i, `missing title: ${loc}`);
}
// First-party URLs in llms.txt must refer to actual built pages.
// This does not verify external links, indexing or AI citations.
const llms = read('llms.txt');
const llmsUrls = [...new Set(llms.match(/https:\/\/toranalytics\.github\.io\/[^\s);]*/g) || [])];
assert(llmsUrls.length > 0, 'llms.txt must list first-party URLs');
for (const raw of llmsUrls) {
  const url = new URL(raw);
  const relative = decodeURIComponent(url.pathname).replace(/^\/+/, '');
  assert(!relative.split('/').includes('..'), 'unsafe llms.txt path');
  const target = path.join('public', relative, url.pathname.endsWith('/') ? 'index.html' : '');
  assert(fs.existsSync(target) && fs.statSync(target).isFile(), 'llms.txt link missing from build: ' + raw);
}
assert.doesNotMatch(llms, /every post is available in korean, english and simplified chinese/i, 'llms.txt claims every post is translated');

assert.match(home, /<h1\b/i, 'home page needs an h1');
const homeHeading = (home.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/i) || [])[0] || '';
assert(homeHeading.includes('toranalytics') && homeHeading.includes('마케팅 엔지니어'), 'home introduction missing from static HTML');
assert([...urls.matchAll(/<loc>([^<]+)<\/loc>/g)].every((m) => new URL(m[1]).pathname.endsWith('/')), 'sitemap contains redirecting non-slash URLs');
assert(textSitemap.includes('https://toranalytics.github.io/playground/'), 'playground canonical missing from text sitemap');
assert.match(home, /<button\b[^>]*aria-label="(?:라이트|다크) 모드로 전환"/i, 'theme toggle needs an accessible button');
assert.match(home, /<link\b(?=[^>]*rel="alternate")(?=[^>]*type="application\/rss\+xml")(?=[^>]*href="\/rss\.xml")[^>]*>/i, 'RSS autodiscovery link missing');
const chunkLocs = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
assert(chunkLocs.length > 0, 'sitemap index has no chunks');
for (const chunk of chunkLocs) {
  assert.strictEqual(chunk.origin, 'https://toranalytics.github.io', 'unexpected sitemap origin');
  assert.match(chunk.pathname, /^\/sitemap\/sitemap-\d+\.xml$/, 'unexpected sitemap chunk path');
  assert(fs.existsSync(path.join('public', chunk.pathname)), 'sitemap chunk missing');
}
if (chunkLocs.length === 1) {
  assert.strictEqual(sitemap, read(chunkLocs[0].pathname), 'root sitemap must contain the single URL list');
  assert.match(sitemap, /<urlset\b/i, 'root sitemap must be a URL list');
} else {
  assert.strictEqual(sitemap, index, 'root sitemap must retain the multi-chunk index');
}
assert.doesNotMatch(urls, /<lastmod>/i, 'do not emit fabricated per-page modification dates');
assert.match(feed, /<rss\b/i, 'RSS feed missing');
assert(textSitemap.length > 0 && textSitemap.every((url) => /^https:\/\/toranalytics\.github\.io\//.test(url)), 'invalid text sitemap URL');
assert.strictEqual(new Set(textSitemap).size, textSitemap.length, 'text sitemap has duplicate URLs');
// The raw GitHub cross-host copy must stay in sync when posts are added.
const cross = read('sitemap-cross.txt').trim().split(/\r?\n/);
assert.deepStrictEqual(cross.slice().sort(), textSitemap.slice().sort(), 'cross-host sitemap is stale: run node scripts/sync-cross-sitemap.cjs after a build and commit static/sitemap-cross.txt');
assert.match(read('robots.txt'), /Sitemap: https:\/\/raw\.githubusercontent\.com\/toranalytics\/toranalytics\.github\.io\/main\/static\/sitemap-cross\.txt/, 'cross-host sitemap missing from robots.txt');

function postPaths(dir, relative = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const next = path.join(dir, entry.name);
    const rel = path.join(relative, entry.name);
    if (entry.isDirectory()) return postPaths(next, rel);
    return entry.name === 'index.md' ? [path.dirname(rel).split(path.sep).join('/')] : [];
  });
}
const posts = postPaths('content');
const locs = new Set([...urls.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, '')));
for (const post of posts) {
  assert(locs.has('/' + post), `post missing from sitemap: /${post}/`);
  assert(fs.existsSync(path.join('public', post, 'index.html')), `generated post missing: /${post}/`);
  assert(textSitemap.includes('https://toranalytics.github.io/' + post + '/'), `post missing from text sitemap: /${post}/`);
  const html = read(post + '/index.html');
  const expected = 'https://toranalytics.github.io/' + post + '/';
  const canonical = html.match(/<link\b(?=[^>]*rel=["']canonical["'])(?=[^>]*href=["']([^"']+)["'])[^>]*>/i);
  assert(canonical && canonical[1] === expected, `wrong canonical for /${post}/`);
  assert.match(html, /<h1\b/i, `missing article heading: /${post}/`);
  assert.match(html, /<meta\b(?=[^>]*name=["']description["'])(?=[^>]*content=["'][^"']+["'])[^>]*>/i, `missing description: /${post}/`);
  const source = fs.readFileSync(path.join('content', post, 'index.md'), 'utf8');
  const langMatch = source.match(/^lang:\s*(ko|en|zh)\s*$/m);
  if (langMatch) {
    const language = {ko: 'ko', en: 'en', zh: 'zh-Hans'}[langMatch[1]];
    assert(html.includes('<html lang="' + language + '"'), `wrong html language: /${post}/`);
    const ld = html.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
    assert(ld, `missing article JSON-LD: /${post}/`);
    const article = JSON.parse(ld[1]);
    assert(article['@type'] === 'BlogPosting' && article.url === expected && article.inLanguage === language, `wrong article JSON-LD: /${post}/`);
  }
}
for (const category of ['marketing-engineering', 'projects', 'agents', 'experiments']) {
  const html = read('posts/' + category + '/index.html');
  const canonical = html.match(/<link\b(?=[^>]*rel=["']canonical["'])(?=[^>]*href=["']([^"']+)["'])[^>]*>/i);
  assert(canonical && canonical[1] === 'https://toranalytics.github.io/posts/' + category + '/', `wrong category canonical: ${category}`);
}
console.log(`Search output checks passed: home, feed, sitemap, ${posts.length} posts.`);
