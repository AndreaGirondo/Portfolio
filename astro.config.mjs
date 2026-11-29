// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Adresse principale du site (andreagirondo.com redirige ici) : utilisée pour canonical, og:url, hreflang
  site: 'https://www.andreagirondo.com',
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: false }, // fr → /   en → /en/
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
