import { abs } from '../lib/url';
// Open to search engines and AI search crawlers by default.
export function GET() {
  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${abs('/sitemap-index.xml')}`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
