export default defineNuxtConfig({
  compatibilityDate: '2025-01-15',
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
  
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    '@nuxt/image',
    
  ],

  devtools: {
    enabled: false
  },

  css: ['~/assets/css/main.css'],

  
  routeRules: {
    '/': { prerender: true }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  i18n: {
    defaultLocale: 'fa',
    strategy: 'prefix',
    
    locales: [
      {
        code: 'fa',
        name: 'فارسی',
        iso: 'fa-IR',
        dir: 'rtl',
        file: 'fa.json' 
      },
      {
        code: 'en',
        name: 'English',
        iso: 'en-US',
        dir: 'ltr',
        file: 'en.json'
      }
    ],
    
  
    langDir: 'locales',
    
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      alwaysRedirect: true,
      fallbackLocale: 'fa'
    }
  }
})