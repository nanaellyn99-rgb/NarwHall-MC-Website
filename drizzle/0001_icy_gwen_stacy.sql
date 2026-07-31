CREATE TABLE `gallery_members` (
	`id` int AUTO_INCREMENT NOT NULL,
	`imageUrl` varchar(500) NOT NULL,
	`memberName` varchar(100),
	`description` text,
	`uploadedAt` timestamp NOT NULL DEFAULT (now()),
	`uploadedBy` int,
	CONSTRAINT `gallery_members_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `ranks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`description` text,
	`features` text,
	`price` int NOT NULL,
	`icon` varchar(500),
	`displayOrder` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `ranks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `server_config` (
	`id` int AUTO_INCREMENT NOT NULL,
	`key` varchar(100) NOT NULL,
	`value` text,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `server_config_id` PRIMARY KEY(`id`),
	CONSTRAINT `server_config_key_unique` UNIQUE(`key`)
);
--> statement-breakpoint
CREATE TABLE `topup_packages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`points` int NOT NULL,
	`price` int NOT NULL,
	`description` text,
	`displayOrder` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `topup_packages_id` PRIMARY KEY(`id`)
);
