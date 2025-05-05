import {
    mysqlTable,
    serial,
    varchar,
    int,
    foreignKey,
} from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { user } from './user'; // Ensure the '../user' module exists or adjust the path accordingly

export const administrator = mysqlTable('administrator', {
    id: serial('id').primaryKey(),
    codigo: varchar('codigo', { length: 255 }).notNull(),
    userId: int('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }), // Foreign key to User
});

export const administratorInsertSchema = createInsertSchema(administrator, {
    codigo: z.string().min(1).max(255),
    userId: z.number().int(),
});
export const administratorSelectSchema = createSelectSchema(administrator);
export const administratorUpdateSchema = administratorInsertSchema.partial();
