import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://pentax67guide.com',
  base: '/',
  integrations: [
    tailwind(),
    sitemap({
      lastmod: new Date(),
    }),
  ],
});
