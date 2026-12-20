import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
const receiptPrivacyRoute = '/apps/life-on-a-receipt/privacy/';
const routes=['/','/apps/','/apps/halovibe/','/video-wallpaper/','/support/','/privacy/','/apps/video-wallpaper/privacy/','/apps/halovibe/privacy/',receiptPrivacyRoute];
const fileFor=path=>join('dist',path.endsWith('/')?`${path}index.html`:path);
const titles=new Set(), descriptions=new Set();
let links=0;
for(const route of routes){
 const html=readFileSync(fileFor(route),'utf8');
 const title=html.match(/<title>(.*?)<\/title>/s)?.[1];
 const description=html.match(/name="description" content="([^"]+)"/)?.[1];
 assert(title && !titles.has(title),`Unique title: ${route}`); titles.add(title);
 assert(description && !descriptions.has(description),`Unique description: ${route}`); descriptions.add(description);
 assert(html.includes(`rel="canonical" href="https://flowmotionapps.com${route}"`),`Canonical: ${route}`);
 assert(!/Edge Lighting|In the making/.test(html),`No deferred product/placeholder: ${route}`);
 for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const url=new URL(match[1].replaceAll('&amp;','&'),`https://flowmotionapps.com${route}`);
  if(url.origin!=='https://flowmotionapps.com')continue;
  assert(existsSync(fileFor(url.pathname)),`Missing local target: ${url}`);
  if(url.hash)assert(readFileSync(fileFor(url.pathname),'utf8').includes(`id="${url.hash.slice(1)}"`),`Missing anchor: ${url}`);
  links++;
 }
 for(const match of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs))JSON.parse(match[1]);
 for(const match of html.matchAll(/<img\b[^>]*>/g))assert(/\balt(?:=|\s|>)/.test(match[0])&&/width=/.test(match[0])&&/height=/.test(match[0]),`Image metadata: ${route}`);
}
const sitemap=readFileSync('dist/sitemap.xml','utf8');
for(const route of routes)assert(sitemap.includes(`<loc>https://flowmotionapps.com${route}</loc>`));
assert(!sitemap.includes('404'));
assert(readFileSync('dist/404.html','utf8').includes('noindex, follow'));
// Hash of the user-approved policy body, including the approximate location addition.
const migrated=readFileSync('src/pages/apps/video-wallpaper/privacy/index.astro','utf8');
const body=migrated.match(/<div class="page-hero reading legal">([\s\S]*?)<\/div><\/BaseLayout>/)[1];
assert.equal(createHash('sha256').update(body.replace(/\r\n/g, '\n')).digest('hex'), 'c68175f9012b241f7a665e530c77a6c9a2905853a3857fd14d975f4bfab6d1f8', 'Approved privacy body preserved');

const receiptPolicy = JSON.parse(readFileSync('src/data/life-on-a-receipt-privacy.json', 'utf8'));
const receiptHtml = readFileSync(fileFor(receiptPrivacyRoute), 'utf8');
const receiptTitle = 'Life on a Receipt Privacy Policy';
const receiptEmail = 'jufengdongman@gmail.com';
assert(receiptHtml.includes(`<title>${receiptTitle} | Flow Motion</title>`));
assert(receiptHtml.includes(`<h1>${receiptTitle}</h1>`));
assert(receiptHtml.includes(`<time datetime="${receiptPolicy.updated}">${receiptPolicy.updated}</time>`));
assert(receiptHtml.includes(`<a href="mailto:${receiptEmail}">${receiptEmail}</a>`));
assert(!receiptHtml.includes('name="robots" content="noindex'));
assert(readFileSync(fileFor('/privacy/'), 'utf8').includes(`href="${receiptPrivacyRoute}"`));

const receiptArticle = receiptHtml.match(/<article\b[^>]*>(.*?)<\/article>/s)?.[1] ?? '';
const decodePolicyText = text => text.replace(/<\/?a\b[^>]*>/g, '')
 .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"')
 .replace(/&#(?:39|x27);/gi, "'").replaceAll('&amp;', '&').trim();
const renderedSections = [...receiptArticle.matchAll(/<section>\s*<h2>(.*?)<\/h2>\s*<p>(.*?)<\/p>\s*<\/section>/gs)]
 .map(([, heading, body]) => ({ heading: decodePolicyText(heading), body: decodePolicyText(body) }));
assert.deepEqual(renderedSections, receiptPolicy.sections, 'Life on a Receipt policy text and section order');
console.log(`PASS: ${routes.length} routes; ${links} local link/resource references; unique metadata; JSON-LD; sitemap; image attributes; 404 noindex; both approved policy checks.`);
