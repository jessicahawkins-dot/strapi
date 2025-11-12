// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/scripts', '@nuxt/image', '@nuxtjs/tailwindcss', '@nuxtjs/sitemap', '@nuxtjs/strapi'],
  strapi: {
    url: process.env.STRAPI_URL || 'http://localhost:1337',
    prefix: '/api',
    version: 'v4',
  },
  sitemap: {
    exclude: [
      '/Checkout'
    ]
  },
  srcDir: 'app/',
  css: ['~/assets/css/main.css'],
  plugins: [
    '~/plugins/aos.client.js',
    '~/plugins/gtm.client.js'
  ],
  runtimeConfig : {
    public: {
      apiUrl : '',
      loginUrl: '',
      manageUrl: '',
      crmUrl: '',
      googleMapsApiKey: '',
      strapiURL: process.env.STRAPI_URL || 'http://localhost:1337'
    }
  },
  vite: {
    server: {
      allowedHosts: true,
    },
  },
  app: {
    head: {
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: ''
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
        }
      ]
    }
  }
})