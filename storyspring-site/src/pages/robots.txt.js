import { SITE } from '../site.config.mjs';
// Open to search engines and AI search crawlers by default.
export function GET() {
  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('/sitemap-index.xml', SITE.url).href}`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
