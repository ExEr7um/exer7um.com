import { readFile } from "node:fs/promises"
import path from "node:path"
import { addServerPlugin, addServerTemplate, addVitePlugin, defineNuxtModule } from "nuxt/kit"

/**
 * Сохраняет JS в кэше браузера между деплоями.
 *
 * Чанки импортируют друг друга по постоянным именам, а имена файлов с хешами лежат в карте импортов на странице.
 * Поэтому правка меняет только чанк со своим кодом, а не все, кто его импортирует.
 */
export default defineNuxtModule({
  setup(_options, nuxt) {
    if (nuxt.options.dev) return

    // Входной чанк уже есть в карте от Vite, а вторую карту на странице поддерживают не все браузеры
    nuxt.options.experimental.entryImportMap = false

    addVitePlugin({
      configEnvironment: (name) =>
        name === "client" ? { build: { chunkImportMap: true } } : undefined,
      name: "chunk-import-map",
    })

    const { buildDir } = nuxt.options
    const serverPlugin = path.join(buildDir, "chunk-import-map.mjs")

    addServerTemplate({
      filename: serverPlugin,
      async getContents() {
        const map = await readFile(path.join(buildDir, "dist/client/importmap.json"), "utf8")
        // Vite записывает пути относительно страницы
        const script = `<script type="importmap">${map.replaceAll('"./', '"/')}</script>`

        return `export default ({ hooks }) => hooks.hook("render:html", ({ head }) => { head.unshift(${JSON.stringify(script)}) })`
      },
    })
    addServerPlugin(serverPlugin)
  },
})
