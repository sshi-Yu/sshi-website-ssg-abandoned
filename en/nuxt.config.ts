import { createWebHistory } from 'vue-router'
import legacy from '@vitejs/plugin-legacy'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ["~/assets/style/tailwindcss.css"],
  modules: ["@element-plus/nuxt"],
  vite: {
    plugins: [
      legacy({
        targets: ['defaults', 'ie >= 11', 'chrome 52'],  //需要兼容的目标列表，可以设置多个
        additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
        renderLegacyChunks: true,
        polyfills: [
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
    // baseURL: "/ens",
    buildAssetsDir: "/ens/dist", // 单域名部署多服务时 打包ssg版本时需要配置nuxt.config.ts、router.options.ts、afterEnter.global.js文件中相关配置
    // buildAssetsDir: "/dist",
    // cdnURL: "http://localhost:3000",
    head: {
      title: "Maxvision Technology Co. Ltd. ",
      meta: [
        {
          name: "description",
          content: "Shengshi Technology Co., Ltd. is a listed company on the A-share main board of the Shenzhen Stock Exchange. It is engaged in the research of new generation information technology such as artificial intelligence, big data, and the Internet of Things. A state-level high-tech enterprise for social construction."
        },
        {
          name: "keywords",
          content: "Maxvision Technology Co. Ltd. "
        }
      ]
    }
  },
  runtimeConfig: {
    app: {
      "BASE_URL": "http://maxvision.eicp.net:52800/ows_en"
    }
  },
  nitro: {
    prerender: {
      routes: [ // 单域名部署多服务时使用
        '/ens/',
        '/ens/investor',
        '/ens/job',
        '/ens/join',
        '/ens/newsDetail',
        '/ens/newsClass',
        '/ens/productClass',
        '/ens/productList',
        '/ens/productDetail',
        '/ens/profile',
        '/ens/solutionClass',
        '/ens/solutionDetail',
      ]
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
