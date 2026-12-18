// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // damt.xyz — independent software & open-source tools brand hub.
  site: 'https://damt.xyz',
  compressHTML: true,

  build: {
    inlineStylesheets: 'auto',
  },

  // The site never reads or writes sessions (the only dynamic route is the
  // stateless POST /api/contact). Pinning the memory driver keeps the
  // Cloudflare adapter from requiring a SESSION KV namespace.
  session: { driver: { entrypoint: 'unstorage/drivers/memory' } },

  // Static-first: every page is prerendered HTML served from Cloudflare's
  // edge via Workers Static Assets. Only src/pages/api/contact.ts opts out
  // with `export const prerender = false` and runs on the Worker.
  //
  // configPath points the Cloudflare vite plugin (dev bindings + sync) at
  // wrangler.dev.jsonc, which has no `main` (dist/_worker.js does not exist
  // until the first build). Deployment stays wrangler.jsonc (main + assets).
  output: 'static',
  adapter: cloudflare({
    imageService: 'passthrough',
    configPath: 'wrangler.dev.jsonc',
  }),

  integrations: [sitemap(), mdx()],

  vite: {
    plugins: [tailwindcss()],
  },

  markdown: {
    // Dual-theme code blocks (Shiki): light + dark CSS variables, switched
    // via [data-theme="dark"] styles in src/styles/global.css.
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
