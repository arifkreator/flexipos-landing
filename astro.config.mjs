import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://flexi-pos.com',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
