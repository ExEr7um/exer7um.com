DROP INDEX `idx_personal_projects_created_at`;--> statement-breakpoint
DROP INDEX `idx_projects_created_at`;--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_tags_to_personal_projects` (
	`personal_project_id` integer NOT NULL,
	`tag_id` integer NOT NULL,
	PRIMARY KEY(`personal_project_id`, `tag_id`),
	FOREIGN KEY (`personal_project_id`) REFERENCES `personal_projects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`tag_id`) REFERENCES `tags`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_tags_to_personal_projects`("personal_project_id", "tag_id") SELECT "personal_project_id", "tag_id" FROM `tags_to_personal_projects`;--> statement-breakpoint
DROP TABLE `tags_to_personal_projects`;--> statement-breakpoint
ALTER TABLE `__new_tags_to_personal_projects` RENAME TO `tags_to_personal_projects`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_tags_to_projects` (
	`project_id` integer NOT NULL,
	`tag_id` integer NOT NULL,
	PRIMARY KEY(`project_id`, `tag_id`),
	FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`tag_id`) REFERENCES `tags`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_tags_to_projects`("project_id", "tag_id") SELECT "project_id", "tag_id" FROM `tags_to_projects`;--> statement-breakpoint
DROP TABLE `tags_to_projects`;--> statement-breakpoint
ALTER TABLE `__new_tags_to_projects` RENAME TO `tags_to_projects`;--> statement-breakpoint
CREATE TABLE `__new_tags_to_workplaces` (
	`tag_id` integer NOT NULL,
	`workplace_id` integer NOT NULL,
	PRIMARY KEY(`workplace_id`, `tag_id`),
	FOREIGN KEY (`tag_id`) REFERENCES `tags`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`workplace_id`) REFERENCES `workplaces`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_tags_to_workplaces`("tag_id", "workplace_id") SELECT "tag_id", "workplace_id" FROM `tags_to_workplaces`;--> statement-breakpoint
DROP TABLE `tags_to_workplaces`;--> statement-breakpoint
ALTER TABLE `__new_tags_to_workplaces` RENAME TO `tags_to_workplaces`;--> statement-breakpoint
DROP INDEX `idx_workplaces_created_at`;