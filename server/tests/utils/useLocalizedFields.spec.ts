// @vitest-environment node
import { SQLiteSyncDialect } from "drizzle-orm/sqlite-core"
import { describe, expect, test } from "vitest"
import { projects } from "~~/server/db/schema/project"
import useLocalizedFields from "~~/server/utils/useLocalizedFields"

/**
 * Функция для получения колонок, которые выбираются для запроса с переданными хедерами.
 *
 * @param headers - хедеры запроса.
 * @returns колонки описания и заголовка
 */
function localizedColumns(headers?: HeadersInit) {
  const request = new Request("http://localhost", { headers })
  const { description, title } = useLocalizedFields({ req: request })(projects)

  return [description, title].map((field) => new SQLiteSyncDialect().sqlToQuery(field.sql).sql)
}

describe("Функция useLocalizedFields", () => {
  /** Колонки с английским текстом */
  const englishColumns = ['"projects"."description_en"', '"projects"."title_en"']
  /** Колонки с русским текстом */
  const russianColumns = ['"projects"."description_ru"', '"projects"."title_ru"']

  test.each(["en", "EN", "en-US", "en-US,en;q=0.9,ru;q=0.8", "en;q=0.9"])(
    "Хедер %s → английские поля",
    (header) => {
      expect(localizedColumns({ "Accept-Language": header })).toStrictEqual(englishColumns)
    },
  )

  // Языки, которых нет на сайте, и некорректные значения не должны ломать запрос
  test.each(["ru-RU", "ru,en;q=0.9", "fr", "*", "zz-bad-!!"])(
    "Хедер %s → русские поля",
    (header) => {
      expect(localizedColumns({ "Accept-Language": header })).toStrictEqual(russianColumns)
    },
  )

  test("Без хедера локализации возвращаются русские поля", () => {
    expect(localizedColumns()).toStrictEqual(russianColumns)
  })
})
