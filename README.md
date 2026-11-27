# korotaev.es

One-page personal site. Nuxt 4 + Nuxt UI 4, fully static, dark only.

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

- `app/site.config.ts` - name, role, description, projects, contacts.
- `app/pages/index.vue` - home page markup and SEO tags.
- `app/error.vue` - the 404 page, prerendered into `404.html`.
- `app/layouts/default.vue` - container and footer shared by both pages.
- `app/assets/css/main.css` - design tokens (colors, font, content width).
- `public/` - favicon, `robots.txt`, `sitemap.xml`.

The production build ships no client JavaScript (`features.noScripts` in `nuxt.config.ts`),
so the footer year is set at build time. Remove that option before adding anything interactive.

## Deploy (Cloudflare)

Workers: build command `npm run build`, deploy command `npm run deploy` (config in `wrangler.jsonc`).
Every push to `master` triggers a build.
