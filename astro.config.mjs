import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ian-spangler.github.io',
  // Korean pages live under /ko/; the sitemap links each page to its other-language version
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', ko: 'ko' } } })],
});
