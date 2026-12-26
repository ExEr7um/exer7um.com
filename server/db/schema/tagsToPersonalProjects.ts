import { relations } from "drizzle-orm"
import { integer, primaryKey, sqliteTable } from "drizzle-orm/sqlite-core"

import { personalProjects } from "./personalProject"
import { tags } from "./tag"

export const tagsToPersonalProjects = sqliteTable(
  "tags_to_personal_projects",
  {
    personalProjectId: integer("personal_project_id")
      .notNull()
      .references(() => personalProjects.id),
    tagId: integer("tag_id")
      .notNull()
      .references(() => tags.id),
  },
  (table) => [primaryKey({ columns: [table.personalProjectId, table.tagId] })],
)

export type TagsToPersonalProjectsInsert = typeof tagsToPersonalProjects.$inferInsert

export const tagsToPersonalProjectsRelations = relations(tagsToPersonalProjects, ({ one }) => ({
  personalProject: one(personalProjects, {
    fields: [tagsToPersonalProjects.personalProjectId],
    references: [personalProjects.id],
  }),
  tag: one(tags, { fields: [tagsToPersonalProjects.tagId], references: [tags.id] }),
}))
