// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.fantastic-bits.de',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'en'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
