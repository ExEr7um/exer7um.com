import { config } from "@vue/test-utils"
import { createI18n } from "vue-i18n"
import i18nConfig from "~~/i18n/i18n.config"

/** Объект с настройками i18n */
const i18n = createI18n({
  ...i18nConfig(),
  locale: "ru", // По умолчанию выставляем русскую локализацию
  missing: (_, key) => key, // Если ключ не найден, возвращаем сам ключ
})

// Добавляем плагины
config.global.plugins.push(i18n)
