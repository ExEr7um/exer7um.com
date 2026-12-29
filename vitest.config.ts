import { defineVitestProject } from "@nuxt/test-utils/config"
import { configDefaults, defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    // `--changed` ищет тесты по импортам и не видит файлы, которые Nuxt читает при запуске
    forceRerunTriggers: [
      ...configDefaults.forceRerunTriggers,
      "**/nuxt.config.ts",
      "**/app/app.config.ts",
      "**/i18n/**/*.{ts,yaml}",
    ],
    projects: [
      await defineVitestProject({
        test: {
          environment: "nuxt",
          include: ["**/*.spec.ts"],
          name: "unit",
          setupFiles: ["app/tests/setup.ts"],
        },
      }),
    ],
  },
})
