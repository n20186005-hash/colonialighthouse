import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://colonialighthouse.com',
  output: 'static',
  // Emit the trailing-slash form (e.g. /es/) consistently and 301-redirect
  // the no-slash variant, so GSC stops splitting /es and /es/.
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'zh', 'gn', 'pt'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  integrations: [
    sitemap({
      filter: (url) => !['/', '/404/'].includes(new URL(url).pathname)
        && !/\/(cookie-settings|privacy-policy|terms-of-service)\/?$/.test(new URL(url).pathname),
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es', en: 'en', zh: 'zh', gn: 'gn', pt: 'pt-BR' },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
