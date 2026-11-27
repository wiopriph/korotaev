import { site } from './app/site.config'

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',

  modules: ['@nuxt/ui', '@nuxtjs/i18n'],

  css: ['~/assets/css/main.css'],

  // The page has no interactivity, so the production build ships no client JS
  features: { noScripts: 'production' },

  nitro: {
    // Without this, Cloudflare CI auto-selects the Worker preset and skips prerendering `/`
    preset: 'static',
    prerender: {
      // Per-language 404 pages: the host serves the nearest 404.html up the tree
      routes: ['/ru', '/pt', '/ru/404.html', '/pt/404.html'],
    },
  },

  experimental: {
    // Render app/error.vue into the root 404.html instead of an empty SPA shell
    prerenderErrorPages: true,
    // Payloads only serve client-side navigation, and there is no client JS
    payloadExtraction: false,
  },

  i18n: {
    baseUrl: site.url,
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    // Static site: no cookies and no redirects, the URL alone decides the language
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en-US', name: 'EN' },
      { code: 'ru', language: 'ru-RU', name: 'RU' },
      { code: 'pt', language: 'pt-PT', name: 'PT' },
    ],
  },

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
      subsets: ['latin', 'cyrillic'],
    },
  },

  app: {
    head: {
      htmlAttrs: { class: 'dark' },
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
