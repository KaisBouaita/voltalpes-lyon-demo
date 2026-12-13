// @ts-check
import { defineConfig, envField } from 'astro/config';
import { loadEnv } from 'vite';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

import { pagesNonIndexees } from './src/lib/seo.ts';

// Variables lues dans .env (voir .env.example) ; aucune valeur n'est écrite dans le code.
const { PUBLIC_SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

// https://astro.build/config
export default defineConfig({
  // URL publique : redirection après envoi des formulaires, URL canoniques, Open Graph, sitemap et robots.txt
  site: PUBLIC_SITE_URL || 'http://localhost:4321',

  env: {
    schema: {
      // Clé d'accès Web3Forms : publique par conception (visible dans le HTML), mais jamais versionnée
      PUBLIC_WEB3FORMS_ACCESS_KEY: envField.string({ context: 'client', access: 'public', min: 1 }),
      // "demo" : site non indexable. Toute autre valeur que les deux prévues fait échouer le build.
      PUBLIC_SITE_MODE: envField.enum({
        context: 'server',
        access: 'public',
        values: ['demo', 'production'],
        default: 'production',
      }),
    },
  },

  integrations: [
    sitemap({
      filter: (page) => !pagesNonIndexees.includes(new URL(page).pathname.replace(/\/$/, '')),
    }),
  ],

  vite: {
    plugins: [tailwindcss()]
  },
});
