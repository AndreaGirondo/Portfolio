// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // TODO: remplacer par l'URL Vercel (ou le nom de domaine) une fois déployé
  site: 'https://example.vercel.app',
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: false }, // fr → /   en → /en/
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
