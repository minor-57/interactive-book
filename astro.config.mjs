import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  vite: { plugins: [tailwindcss()] },
  devToolbar: {enabled:false},
  i18n: {defaultLocale:'ru', locales:['ru','en','zh']}
});
