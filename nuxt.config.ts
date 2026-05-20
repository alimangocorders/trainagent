// export default defineNuxtConfig({
//   compatibilityDate: '2025-08-01',

//   devtools: {
//     enabled: false
//   },

//   modules: [
//     '@pinia/nuxt',
//     'nuxt-swiper'
//   ],

//   css: [
//     'bootstrap/dist/css/bootstrap.min.css',
//     'bootstrap-icons/font/bootstrap-icons.css',

//     // Swiper CSS
//     'swiper/css',
//     'swiper/css/navigation',
//     'swiper/css/pagination',

//     '../assets/css/main.css'
//   ],

//   build: {
//     transpile: ['bootstrap']
//   },

//   app: {
//     head: {
//       htmlAttrs: {
//         lang: 'en'
//       },

//       title: 'Train Agents | State-Approved Real Estate License Courses',

//       meta: [
//         { charset: 'utf-8' },

//         {
//           name: 'viewport',
//           content: 'width=device-width, initial-scale=1'
//         },

//         {
//           name: 'description',
//           content:
//             'Get your real estate license with our state-approved online courses.'
//         },

//         {
//           name: 'format-detection',
//           content: 'telephone=no'
//         }
//       ],

//       link: [
//         {
//           rel: 'icon',
//           type: 'image/x-icon',
//           href: '/favicon.ico'
//         },

//         {
//           rel: 'preconnect',
//           href: 'https://fonts.googleapis.com'
//         }
//       ]
//     }
//   },

//   routeRules: {
//     '/': {
//       swr: true
//     }
//   }
// })



// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2025-08-01',
  devtools: { enabled: false },

  modules: [
    '@pinia/nuxt',
    'nuxt-swiper'
  ],

  css: [
    'bootstrap/dist/css/bootstrap.min.css',
    'bootstrap-icons/font/bootstrap-icons.css',
    'swiper/css',
    'swiper/css/navigation',
    'swiper/css/pagination',
    '../assets/css/main.css' 
  ],

  build: {
    transpile: ['bootstrap']
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Train Agents | State-Approved Real Estate License Courses',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Get your real estate license with our state-approved online courses.' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' }
      ],
      script: [
        {
          // Blocking script runs before page paint to prevent white flash
                  innerHTML: `
      (function() {
        try {
          var saved = localStorage.getItem('ta-theme');
          var theme = saved === 'light' ? 'light' : 'dark';
          document.documentElement.classList.add(theme);
        } catch(e) {
          document.documentElement.classList.add('dark');
        }
      })();
    `,
          type: 'text/javascript',
        }
      ]
    }
  },

  // Optimized for Static Site Generation (SSG)
  routeRules: {
    '/': { prerender: true },
    '/states/**': { prerender: true }
  },

  nitro: {
    compressPublicAssets: true,
    minify: true
  }
})