import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ian-spangler.github.io',
  integrations: [sitemap()],
});
