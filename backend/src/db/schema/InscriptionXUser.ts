import {
    mysqlTable,
    int,
    boolean,
    serial,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
import { event } from './Event'; // Asegúrate de importar correctamente tu tabla events si está en otro archivo
import { billDetail } from './BillDetail';
import { user } from './User';

export const inscriptionXUser = mysqlTable('inscription_x_user', {
    id: int('id').notNull().primaryKey().references(() => billDetail.id),
    isCancelled: boolean('is_cancelled').notNull(),
    userId: int('user_id').notNull().references (() => user.id, {onDelete: 'cascade'}),
  });

  export const inscriptionXUserInsertSchema = createInsertSchema(inscriptionXUser, {
    id: z.number().int(),
    isCancelled: z.boolean(),
    userId: z.number().int(),
  });
  
  export const inscriptionXUserSelectSchema = createSelectSchema(inscriptionXUser);
  export const inscriptionXUserUpdateSchema = inscriptionXUserInsertSchema.partial();
  