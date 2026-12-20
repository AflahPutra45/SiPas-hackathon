CREATE TABLE `sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`space` text NOT NULL,
	`role` text NOT NULL,
	`expires` integer NOT NULL,
	FOREIGN KEY (`space`) REFERENCES `spaces`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `spaces` (
	`id` text PRIMARY KEY NOT NULL,
	`version` integer NOT NULL,
	`data` text NOT NULL
);
