// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// When you buy aryendra.dev, change `site` to 'https://aryendra.dev'
// and add a public/CNAME file containing: aryendra.dev
export default defineConfig({
  site: 'https://ary3ndra.github.io',
  integrations: [sitemap()],
});
