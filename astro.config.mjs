import tailwindcss from "@tailwindcss/vite";
// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  i18n: {
    defaultLocale: 'tm',
    locales: ['tm', 'en', 'ru'],
    routing: {
      prefixDefaultLocale: false,
    }
  },
	vite: {
    plugins: [tailwindcss()]
  }
});
