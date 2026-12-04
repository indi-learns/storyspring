import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../site.config.mjs';
import { url } from '../lib/url';

export async function GET(context) {
  const posts = (await getCollection('posts', (p) => !p.data.draft)).sort((a, b) => b.data.published - a.data.published);
  return rss({
    title: `${SITE.name} craft guides`,
    description: SITE.description,
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.published, link: url(`/learn/${p.id}/`) })),
  });
}
