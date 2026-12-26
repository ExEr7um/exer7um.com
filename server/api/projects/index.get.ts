import { desc } from "drizzle-orm"
import { defineEventHandler, getValidatedQuery } from "nuxt/server"

export default defineEventHandler(async (event) => {
  const { limit } = await getValidatedQuery(event, limitQuerySchema)

  /** Список проектов */
  const projects = await db.query.projects.findMany({
    columns: { backgroundColor: true, id: true, logo: true, url: true, year: true },
    extras: useLocalizedFields(event),
    limit, // Ограничиваем количество результатов
    orderBy: desc(schema.projects.createdAt), // Сортируем по дате создания — сначала новые
    with: { tags: { columns: {}, with: { tag: true } } },
  })

  return projects.map((project) => ({ ...project, tags: project.tags.map(({ tag }) => tag) }))
})
