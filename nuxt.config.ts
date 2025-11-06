// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', '@nuxthub/core', '@nuxt/image', '@nuxtjs/seo', '@nuxt/content', 'nuxt-llms', 'nuxt-studio'],
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  site: {
    url: '',
    name: '',
    description: '',
    defaultLocale: 'en',
  },
  content: {
    experimental: { sqliteConnector: 'native' },
    preview: { api: 'https://api.nuxt.studio' }
  },
  ui: {
    content: true,
    experimental: { componentDetection: true }
  },

  future: { compatibilityVersion: 5 },

  compatibilityDate: '2025-07-15',
  nitro: {
    prerender: {
      routes: ['/'],
      crawlLinks: true
    }
  },
  hub: { database: true },
  eslint: { config: { stylistic: true } },
  llms: {
    domain: '',
    title: '',
    description: '',
  },
  studio: {
    repository: {
      owner: 'mrkaashee',
      repo: 'studio-diff-repro',
    }
  }
})
