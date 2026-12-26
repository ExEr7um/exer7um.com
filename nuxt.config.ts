import { randomUUID } from "node:crypto"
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
    // С этим пресетом dev-сервер Nitro 3 работает в `workerd` и падает при запуске
    nitro: { preset: "cloudflare-module" },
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
  nitro: {
    // При пререндере нет доступа к KV
    $prerender: { kv: { cache: { driver: "memory" } } },
    cloudflare: { deployConfig: true, nodeCompat: true },
  },
  ogImage: false,
  robots: { blockNonSeoBots: true },
  router: { options: { scrollBehaviorType: "smooth" } },
  routeRules: {
    // Ответ зависит от языка посетителя: `@nuxtjs/i18n` перенаправляет с главной по cookie и `Accept-Language`
    "/": { cache: false },
    // Ключ кэша не учитывает хедеры и параметры запроса, поэтому API исключен. Переводы кэширует сам i18n
    "/**": {
      cache: {
        maxAge: 60 * 60 * 24, // 1 день
        // Уникально для сборки, чтобы после деплоя не отдавать страницы со ссылками на удаленные ассеты
        name: randomUUID(),
        // Без ограничения записи прошлых сборок остаются в KV навсегда
        staleMaxAge: 60 * 60 * 24, // 1 день
        swr: true,
      },
    },
    "/_i18n/**": { cache: false },
    "/about/": { prerender: true },
    "/api/**": { cache: false },
    "/contact-me/": { prerender: true },
  },
  runtimeConfig: { telegramChatId: "", telegramUrl: "" },
  site: { name: "ExEr7um", trailingSlash: true, url: "https://exer7um.com" },
  sitemap: { zeroRuntime: true },
  // Ассеты прошлых сборок не сохраняются между деплоями
  skewProtection: false,
  ui: { experimental: { componentDetection: true } },
})
