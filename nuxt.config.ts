export default defineNuxtConfig({
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'ShubhBandhan Matrimony',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Trusted, privacy-first matrimony with verified profiles.' },
        { name: 'theme-color', content: '#140a0e' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600&display=swap' }
      ]
    }
  },
  runtimeConfig: { public: { phone: '+441632960000' } },
  vite: {
    server: {
      allowedHosts: [
        'avlct-23-234-94-216.free.pinggy.net',
        'ymylq-23-234-94-216.run.pinggy-free.link'
      ]
    }
  },
  experimental: { payloadExtraction: false },
  compatibilityDate: '2024-08-01'
})
