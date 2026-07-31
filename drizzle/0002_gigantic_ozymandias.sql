CREATE TABLE `gallery_categories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`description` text,
	`icon` varchar(500),
	`displayOrder` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `gallery_categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `gallery_categories_name_unique` UNIQUE(`name`)
);
--> statement-breakpoint
ALTER TABLE `gallery_members` ADD `categoryId` int;