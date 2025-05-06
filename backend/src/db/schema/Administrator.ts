import {
    mysqlTable,
    serial,
    varchar,
    int,
} from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { user } from './User';

export const administrator = mysqlTable('administrator', {
    id: int('id').notNull().primaryKey().references(() => user.id),
    codigo: varchar('codigo', { length: 255 }).notNull(),
    userId: int('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }), // Foreign key to User
});

export const administratorInsertSchema = createInsertSchema(administrator, {
    id : z.number().int(),
    codigo: z.string().min(1).max(255),
    userId: z.number().int(),
});
export const administratorSelectSchema = createSelectSchema(administrator);
export const administratorUpdateSchema = administratorInsertSchema.partial();
