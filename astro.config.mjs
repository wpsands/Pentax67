import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://pentax67guide.com',
  base: '/',
  // Inline CSS into each page so a cached page never points at a stylesheet
  // that a later deploy has replaced (GitHub Pages caches HTML for 10 minutes).
  build: { inlineStylesheets: 'always' },
  integrations: [
    tailwind(),
    sitemap({
      lastmod: new Date(),
    }),
  ],
});
