// /llms.txt — a plain-text map of the site for AI tools.
import { getCollection } from 'astro:content';
import { SITE } from '../site.config.mjs';

export async function GET() {
  const posts = (await getCollection('posts', (p) => !p.data.draft)).sort((a, b) => a.data.title.localeCompare(b.data.title));
  const products = (await getCollection('products')).sort((a, b) => a.data.order - b.data.order);
  const u = (path) => new URL(path, SITE.url).href;
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    'StorySpring organizes writing craft around five story foundations: character, structure, world, scene and voice. Guides answer one craft question each; workbooks are fillable PDFs.',
    '',
    '## Craft guides',
    ...posts.map((p) => `- [${p.data.title}](${u(`/learn/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Workbooks',
    ...products.map((p) => `- [${p.data.title}](${u(`/shop/${p.id}/`)}): ${p.data.summary} $${p.data.price.toFixed(2)}${p.data.status === 'available' ? '' : ' (coming soon)'}`),
    '',
    '## About',
    `- [About ${SITE.name}](${u('/about/')})`,
    `- [Free Story Starter Kit](${u('/starter-kit/')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
