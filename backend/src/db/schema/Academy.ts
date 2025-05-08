import {
    mysqlTable,
    serial,
    varchar,
    int,
    boolean,
    decimal,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';

export const academy = mysqlTable('academy', {
    id: serial('id').primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    inscriptionPriceMember: decimal('inscription_price_member', { precision: 10, scale: 2 }).notNull(),
    inscriptionPriceGuest: decimal('inscription_price_guest', { precision: 10, scale: 2 }).notNull(),
    capacity: int('capacity').notNull(),
    description: varchar('description', { length: 255 }),
    allowOutsiders: boolean('allow_outsiders'),
  });

export const academyInsertSchema = createInsertSchema(academy, {
  id: z.number().int().positive().min(1),
  name: z.string().min(1),
  inscriptionPriceMember: z.string(),
  inscriptionPriceGuest: z.string(),
  capacity: z.number().int().min(1),
  description: z.string().optional(),
  allowOutsiders: z.boolean()
});

export const userSelectSchema = createSelectSchema(academy);
export const userUpdateSchema = academyInsertSchema.partial();
