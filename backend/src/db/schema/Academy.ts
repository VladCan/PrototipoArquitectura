import {
    mysqlTable,
    serial,
    varchar,
    int,
    date,
    text,
    tinyint,
    mysqlEnum,
    boolean,
    decimal,
    foreignKey
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { auth } from './Auth'; // Asegúrate de importar correctamente tu tabla auth si está en otro archivo
import { documentType } from '../../shared/enums/DocumentType';
import { gender } from '../../shared/enums/Gender';

export const academy = mysqlTable('academy', {
    id: int('id').primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    inscriptionPrice: decimal('inscription_price', { precision: 10, scale: 2 }).notNull(),
    capacity: int('capacity').notNull(),
    description: varchar('description', { length: 255 }),
    allowOutsiders: boolean('allow_outsiders'),
  });

export const academyInsertSchema = createInsertSchema(academy, {
    name: z.string().min(1),
    inscriptionPrice: z.number(),
    capacity: z.number().int().min(1),
    description: z.string().optional(),
    allowOutsiders: z.boolean().optional(),
});

export const userSelectSchema = createSelectSchema(academy);
export const userUpdateSchema = academyInsertSchema.partial();
