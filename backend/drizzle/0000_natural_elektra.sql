CREATE TABLE `auth` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`email` varchar(255) NOT NULL,
	`password` varchar(255) NOT NULL,
	`role` enum('admin','member','guest') NOT NULL,
	`is_active` boolean NOT NULL,
	CONSTRAINT `auth_id` PRIMARY KEY(`id`),
	CONSTRAINT `auth_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `events` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`date` date NOT NULL,
	`start_hour` time NOT NULL,
	`end_hour` time NOT NULL,
	`space_used` varchar(255) NOT NULL,
	`ticket_price` decimal(10,2) NOT NULL,
	`capacity` int NOT NULL,
	`description` varchar(500) NOT NULL,
	`allow_outsiders` boolean NOT NULL,
	`number_of_assistants` int NOT NULL,
	CONSTRAINT `events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `email_idx` ON `auth` (`email`);--> statement-breakpoint
CREATE INDEX `name_idx` ON `events` (`name`);