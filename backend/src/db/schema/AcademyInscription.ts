import {
    mysqlTable,
    serial,
    int,
    boolean,
    bigint,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
import { user } from './User';
import { academy } from './Academy';
import { inscriptionXUser } from './InscriptionXUser';

export const academyInscription = mysqlTable('academy_inscription', {
    id: serial('id').primaryKey(),
    isCancelled: boolean('is_cancelled').notNull(),
    academyId: bigint('academy_id',{ mode: 'number', unsigned: true }).notNull().references (() => academy.id, {onDelete: 'cascade'}),
    inscriptionXUserId: bigint('inscription_x_user',{ mode: 'number', unsigned: true }).notNull().references (() => inscriptionXUser.id, {onDelete: 'cascade'}),
});

  export const academyInscriptionInsertSchema = createInsertSchema(academyInscription, {
    id: z.number().int().positive().min(1),
    isCancelled: z.boolean(),
    academyId: z.number().int().positive().min(1),
    inscriptionXUserId: z.number().int().positive().min(1),
  });
  
  export const academyInscriptionSelectSchema = createSelectSchema(academyInscription);
  export const academyInscriptionUpdateSchema = academyInscriptionInsertSchema.partial();
  
