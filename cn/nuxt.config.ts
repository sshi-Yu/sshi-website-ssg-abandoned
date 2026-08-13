/*
 * @Author: sshi-Yu y18352362572@163.com
 * @Date: 2023-08-01 10:19:19
 * @LastEditors: sshi-Yu y18352362572@163.com
 * @LastEditTime: 2024-12-20 15:02:43
 * @FilePath: \ssr-maxvision.com\nuxt.config.ts
 */
// https://nuxt.com/docs/api/configuration/nuxt-config
import legacy from "@vitejs/plugin-legacy";

export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ["@/assets/css/tailwind.css"],
  modules: ["@element-plus/nuxt"],
  vite: {
    plugins: [
      legacy({
        targets: ["defaults", "ie >= 11", "chrome 52"], //需要兼容的目标列表，可以设置多个
        additionalLegacyPolyfills: ["regenerator-runtime/runtime"],
        renderLegacyChunks: true,
        polyfills: [
          "es.symbol",
          "es.array.filter",
          "es.promise",
          "es.promise.finally",
          "es/map",
          "es/set",
          "es.array.for-each",
          "es.object.define-properties",
          "es.object.define-property",
          "es.object.get-own-property-descriptor",
          "es.object.get-own-property-descriptors",
          "es.object.keys",
          "es.object.to-string",
          "web.dom-collections.for-each",
          "esnext.global-this",
          "esnext.string.match-all",
        ],
      }),
    ],
  },
  ssr: true,
  app: {
    // baseURL: "./",
    // buildAssetsDir: "/dist",
    // cdnURL: "http://localhost:3000",
    head: {
      title: "盛视科技股份有限公司",
      meta: [
        {
          name: "description",
          content:
            "盛视科技股份有限公司是深交所A股主板上市企业，从事人工智能、大数据、物联网等新一代信息技术研究，为用户提供符合未来发展的智能产品及“AI+行业”解决方案，服务智慧社会建设的国家级高新技术企业。",
        },
        {
          name: "keywords",
          content: "盛视科技股份有限公司",
        },
        {
          name: "viewport",
          content:
            "width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no",
        },
      ],
    },
  },
  runtimeConfig: {
    app: {
      BASE_URL: "http://it.maxvisioncloud.com:52800/ows",
      // BASE_URL: "http://192.168.1.107:8093/ows",
    },
  },
  nitro: {
    devProxy: {
      "/api": {
        target: "http://it.maxvisioncloud.com:52800/ows",
        // target: "http://192.168.1.107:8093/ows",
        // target: "http://192.168.1.107:8097/ows",
        changeOrigin: true,
        prependPath: true,
        ws: true,
      },
    },
    routeRules: {
      "/api/**": {
        cors: true,
        proxy: "http://it.maxvisioncloud.com:52800/ows/**",
        // proxy: "http://192.168.1.107:8097/ows/**",
      },
    },
    prerender: {
      concurrency: 10,
    },
  },
  postcss: {
    plugins: {
      "postcss-import": {},
      "tailwindcss/nesting": {},
      tailwindcss: {},
      autoprefixer: {},
    },
  },
});
