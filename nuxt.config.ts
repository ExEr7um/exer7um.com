import { builtinPresets } from "unimport"

import removeTestId from "./app/utils/removeTestId.ts"

/**
 * Общие модули, которые используются в любой среде.
 *
 * Сюда нужно помещать модули, которые находятся в `dependencies`
 */
const modules = [
  "@nuxt/image",
  "@nuxthub/core",
  "@nuxtjs/i18n",
  "@nuxtjs/seo",
  "@vueuse/nuxt",
  "nuxt-shiki",
  "@nuxt/ui",
]

/**
 * Объединенный массив модулей, которые будут использоваться только в `DEV` среде.
 *
 * Сюда нужно помещать модули, которые находятся в `devDependencies`, и не будут установлены при сборке проекта.
 */
const devModules = [...modules, "@nuxt/a11y", "@nuxt/hints"]

/**
 * Объединенный массив модулей, которые будут использоваться только в `TEST` среде.
 */
const testModules = [...modules, "@nuxt/test-utils/module"]

export default defineNuxtConfig({
  $development: { modules: devModules, nitro: { experimental: { tasks: true } } },
  $production: {
    modules,
    vite: { vue: { template: { compilerOptions: { nodeTransforms: [removeTestId] } } } },
  },
  $test: { modules: testModules, sitemap: { enabled: false }, ui: { colorMode: false } },
  compatibilityDate: "2025-07-16",
  css: ["~/assets/css/main.css"],
  devtools: { enabled: true },
  experimental: {
    prefetchPreloadTags: true,
    staticRoutes: true,
    strictRouteTypes: true,
    typescriptPlugin: true,
  },
  future: { compatibilityVersion: 5 },
  hub: { cache: true, db: "sqlite" },
  i18n: {
    baseUrl: "https://exer7um.com",
    defaultLocale: "ru",
    experimental: {
      preserveScrollOnLocaleSwitch: true,
      strictSeo: true,
      typedOptionsAndMessages: "default",
    },
    locales: [
      { code: "ru", file: "ru.yaml", language: "ru-RU", name: "Русский" },
      { code: "en", file: "en.yaml", language: "en-US", name: "English" },
    ],
    trailingSlash: true,
  },
  icon: { clientBundle: { scan: true } },
  image: { cloudinary: { baseURL: "https://res.cloudinary.com/exer7um/image/upload/" } },
  imports: {
    presets: [
      builtinPresets.vitest,
      { from: "@nuxt/test-utils/runtime", imports: ["mountSuspended", "registerEndpoint"] },
      {
        from: "@vue/test-utils",
        imports: ["mount", "shallowMount", { name: "VueWrapper", type: true }],
      },
    ],
  },
  linkChecker: false,
  nitro: { cloudflare: { deployConfig: true, nodeCompat: true }, preset: "cloudflare-module" },
  ogImage: false,
  robots: { blockNonSeoBots: true },
  router: { options: { scrollBehaviorType: "smooth" } },
  routeRules: {
    "*": { swr: true },
    "/about/": { prerender: true },
    "/contact-me/": { prerender: true },
  },
  runtimeConfig: { telegramChatId: "", telegramUrl: "" },
  shiki: {
    bundledLangs: ["vue-html"],
    bundledThemes: ["night-owl"],
    defaultLang: "vue-html",
    defaultTheme: "night-owl",
  },
  site: { name: "ExEr7um", trailingSlash: true, url: "https://exer7um.com" },
  sitemap: { zeroRuntime: true },
  // Ассеты прошлых сборок не сохраняются между деплоями
  skewProtection: false,
  ui: { experimental: { componentDetection: true } },
})
