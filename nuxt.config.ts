// https://nuxt.com/docs/api/configuration/nuxt-config
import legacy from '@vitejs/plugin-legacy'

export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ["@/assets/css/tailwind.css"],
  modules: ["@element-plus/nuxt"],
  vite: {
    plugins: [
      legacy({
        targets: ['defaults', 'ie >= 11', 'chrome 52'],  //需要兼容的目标列表，可以设置多个
        additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
        renderLegacyChunks:true,
        polyfills:[
           'es.symbol',
           'es.array.filter',
           'es.promise',
           'es.promise.finally',
           'es/map',
           'es/set',
           'es.array.for-each',
           'es.object.define-properties',
           'es.object.define-property',
           'es.object.get-own-property-descriptor',
           'es.object.get-own-property-descriptors',
           'es.object.keys',
           'es.object.to-string',
           'web.dom-collections.for-each',
           'esnext.global-this',
           'esnext.string.match-all'
       ]
    })
    ]
  },
  ssr: true,
  // routeRules: {
  //   "*": {
  //     ssr: true
  //   }
  // },
  app: {
    // baseURL: "./",
    // buildAssetsDir: "/dist",
    // cdnURL: "http://localhost:3000",
    head: {
      title: "盛视科技股份有限公司",
      meta: [
        {
          name: "description",
          content: "盛视科技股份有限公司是深交所A股主板上市企业，从事人工智能、大数据、物联网等新一代信息技术研究，为用户提供符合未来发展的智能产品及“AI+行业”解决方案，服务智慧社会建设的国家级高新技术企业。"
        },
        {
          name: "keywords",
          content: "盛视科技股份有限公司"
        }
      ]
    }
  },
  runtimeConfig: {
    app: {
      "BASE_URL": "http://maxvision.eicp.net:52800/ows"
    }
  },
  nitro: {
    prerender: {
      // routes: [
      //   "/investor",
      //   "/job",
      //   "/join",
      //   "/newsClass",
      //   "/newsDetail",
      //   "/productclass",
      //   "/productDetail",
      //   "/productList",
      //   "/profile",
      //   "/searchResult",
      //   "/solutionclass",
      //   "/solutionDetail",
      // ]
    }
  },
  postcss: {
    plugins: {
      'postcss-import': {},
      'tailwindcss/nesting': {},
      tailwindcss: {},
      autoprefixer: {}
    }
  },
})
