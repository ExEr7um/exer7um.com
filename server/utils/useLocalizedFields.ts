import type { SQLiteColumn } from "drizzle-orm/sqlite-core"
import type { RequestEvent } from "nuxt/server"

import { sql } from "drizzle-orm"
import { getRequestHeader } from "nuxt/server"

import type { localizedDescription, localizedTitle } from "../db/schema/common"

/** Таблица с локализованными заголовком и описанием */
type LocalizedTable = Record<
  keyof typeof localizedDescription | keyof typeof localizedTitle,
  SQLiteColumn
>

/**
 * Функция для получения полей `title` и `description` на языке из хедера `Accept-Language`.
 *
 * @param event - событие запроса.
 * @returns значение `extras` для запроса: английские поля, если первый язык в хедере английский, иначе русские
 */
export default function (event: Pick<RequestEvent, "req">) {
  const isEnglish = getRequestHeader(event, "accept-language")?.toLowerCase().startsWith("en")

  return (table: LocalizedTable) => ({
    description: sql<string>`${isEnglish ? table.descriptionEN : table.descriptionRU}`.as(
      "description",
    ),
    title: sql<string>`${isEnglish ? table.titleEN : table.titleRU}`.as("title"),
  })
}
