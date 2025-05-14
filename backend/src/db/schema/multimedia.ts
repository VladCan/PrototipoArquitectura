import {
  mysqlTable,
  varchar,
  serial,
} from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';

export const multimedia = mysqlTable('multimedia', {
  id: serial('id').primaryKey().notNull(),
  url: varchar('url', { length: 1024 }).notNull(),
});

export const multimediaInsertSchema = createInsertSchema(multimedia, {
  url: z.string().url().max(1024),
});
export const multimediaSelectSchema = createSelectSchema(multimedia);
export const multimediaUpdateSchema = multimediaInsertSchema.partial();