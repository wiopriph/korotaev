export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',

  modules: ['@nuxt/ui'],

  css: ['~/assets/css/main.css'],

  // The page has no interactivity, so the production build ships no client JS
  features: { noScripts: 'production' },

  // Without this, Cloudflare CI auto-selects the Worker preset and skips prerendering `/`
  nitro: { preset: 'static' },

  // Render app/error.vue into 404.html instead of an empty SPA shell
  experimental: { prerenderErrorPages: true },

  ui: {
    // Dark only: the `dark` class is set statically on <html>
    colorMode: false,
    // Monochrome: keep a single color alias, mapped to neutral in app.config.ts
    theme: { colors: ['primary'] },
    experimental: { componentDetection: true },
  },

  fonts: {
    defaults: {
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en', class: 'dark' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'color-scheme', content: 'dark' },
        { name: 'theme-color', content: '#0B0B0B' },
      ],
      link: [{ rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    },
  },

  devtools: { enabled: false },
})
