import { desc } from "drizzle-orm"
import { defineEventHandler } from "nuxt/server"

export default defineEventHandler(async (event) => {
  /** Список мест работы */
  const workplaces = await db.query.workplaces.findMany({
    columns: { endDate: true, id: true, logo: true, startDate: true },
    extras: useLocalizedFields(event),
    orderBy: desc(schema.workplaces.startDate), // Сортируем по дате начала работы — сначала новые
    with: { tags: { columns: {}, with: { tag: true } } },
  })

  return workplaces.map((workplace) => ({
    ...workplace,
    tags: workplace.tags.map(({ tag }) => tag),
  }))
})
