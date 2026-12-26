import { relations } from "drizzle-orm"
import { integer, primaryKey, sqliteTable } from "drizzle-orm/sqlite-core"

import { tags } from "./tag"
import { workplaces } from "./workplace"

export const tagsToWorkplaces = sqliteTable(
  "tags_to_workplaces",
  {
    tagId: integer("tag_id")
      .notNull()
      .references(() => tags.id),
    workplaceId: integer("workplace_id")
      .notNull()
      .references(() => workplaces.id),
  },
  (table) => [primaryKey({ columns: [table.workplaceId, table.tagId] })],
)

export type TagsToWorkplacesInsert = typeof tagsToWorkplaces.$inferInsert

export const tagsToWorkplacesRelations = relations(tagsToWorkplaces, ({ one }) => ({
  tag: one(tags, { fields: [tagsToWorkplaces.tagId], references: [tags.id] }),
  workplace: one(workplaces, {
    fields: [tagsToWorkplaces.workplaceId],
    references: [workplaces.id],
  }),
}))
