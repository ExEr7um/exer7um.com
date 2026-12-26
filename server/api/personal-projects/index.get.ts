import { desc } from "drizzle-orm"
import { defineEventHandler, getValidatedQuery } from "nuxt/server"

export default defineEventHandler(async (event) => {
  const { limit } = await getValidatedQuery(event, limitQuerySchema)

  /** Список проектов */
  const personalProjects = await db.query.personalProjects.findMany({
    columns: { github: true, icon: true, id: true },
    extras: useLocalizedFields(event),
    limit, // Ограничиваем количество результатов
    orderBy: desc(schema.personalProjects.createdAt), // Сортируем по дате создания — сначала новые
    with: { tags: { columns: {}, with: { tag: true } } },
  })

  return personalProjects.map((project) => ({
    ...project,
    tags: project.tags.map(({ tag }) => tag),
  }))
})
