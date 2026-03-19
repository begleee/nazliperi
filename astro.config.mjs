import tailwindcss from "@tailwindcss/vite";
// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: "https://begleee.github.io",
  base: "/nazliperi",
  i18n: {
    defaultLocale: 'tm',
    locales: ['tm', 'en', 'ru'],
    routing: {
      prefixDefaultLocale: true, 
    }
  },
	vite: {
    plugins: [tailwindcss()]
  }
});
