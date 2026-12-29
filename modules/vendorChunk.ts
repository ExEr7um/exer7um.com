import { addVitePlugin, defineNuxtModule } from "nuxt/kit"

/** Библиотеки, кроме Nuxt и его модулей: их код зависит от настроек проекта */
const LIBRARIES = /node_modules[\\/](?!@?nuxt)/

/** Собирает библиотеки в отдельный чанк, чтобы правки проекта не сбрасывали их кэш в браузере */
export default defineNuxtModule({
  setup(_options, nuxt) {
    if (nuxt.options.dev) return

    addVitePlugin(
      {
        name: "vendor-chunk",
        outputOptions: {
          handler({ codeSplitting }) {
            if (typeof codeSplitting !== "object") return

            codeSplitting.groups?.unshift({ name: "vendor", tags: ["$initial"], test: LIBRARIES })
          },
          // Группы `entry` и `layout` добавляет сам Nuxt
          order: "post",
        },
      },
      { server: false },
    )
  },
})
