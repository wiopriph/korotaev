# korotaev.es

One-page personal site in three languages. Nuxt 4 + Nuxt UI 4 + @nuxtjs/i18n, fully static, dark only.

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static build -> .output/public
npm run preview      # serve the static build
npm run typecheck
```

Node 24 (see `.nvmrc`).

## Edit

- `app/site.config.ts` - language-independent data: URLs, project names, icons.
- `app/pages/index.vue` - home page markup, SEO tags and its texts in the `<i18n>` block.
- `app/pages/[...slug].vue` - the 404 page for every unknown path, texts in its `<i18n>` block.
- `app/error.vue` - thin wrapper that prerenders the 404 page into the root `404.html`.
- `app/layouts/default.vue` - container, footer and language switcher.
- `app/assets/css/main.css` - design tokens (colors, font, content width).
- `public/` - favicon, `robots.txt`, `sitemap.xml`.

The production build ships no client JavaScript (`features.noScripts` in `nuxt.config.ts`),
so the footer year is set at build time. Remove that option before adding anything interactive.

## Languages

English is the default at `/`, Russian lives at `/ru`, Portuguese at `/pt`. There is no
language detection: the URL alone decides. Each language has its own `404.html`, and the host
serves the nearest one.

To add a language: add it to `i18n.locales` and `nitro.prerender.routes` in `nuxt.config.ts`,
translate every `<i18n>` block, and add the URL to `public/sitemap.xml`.

## Deploy (Cloudflare)

Workers: build command `npm run build`, deploy command `npm run deploy` (config in `wrangler.jsonc`).
Every push to `master` triggers a build.
