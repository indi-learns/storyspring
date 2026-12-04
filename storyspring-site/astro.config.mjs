// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/site.config.mjs';

// The GitHub Actions workflow sets SITE_URL and BASE_PATH so the site works at
// https://indi-learns.github.io/storyspring/. Once you connect your own domain,
// remove those two lines from the workflow and the site serves from the root.
const site = process.env.SITE_URL || SITE.url;
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { format: 'directory' },
});
