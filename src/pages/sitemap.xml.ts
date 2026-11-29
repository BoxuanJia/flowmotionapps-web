import { site } from '../data/site';
export function GET() {
 const routes = ['/', '/apps/', '/video-wallpaper/', '/support/', '/privacy/', '/apps/video-wallpaper/privacy/', '/apps/halovibe/privacy/'];
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(path => `<url><loc>${site.url}${path}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
}
