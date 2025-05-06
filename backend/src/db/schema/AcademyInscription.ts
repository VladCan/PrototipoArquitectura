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
    foreignKey
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { auth } from './Auth'; // Asegúrate de importar correctamente tu tabla auth si está en otro archivo
import { documentType } from '../../shared/enums/DocumentType';
import { gender } from '../../shared/enums/Gender';
import { user } from './User';
import { billDetail } from './BillDetail';
import { academy } from './Academy';

export const academyInscription = mysqlTable('academy_inscription', {
    id: int('id').primaryKey(),
    isCancelled: boolean('is_cancelled').notNull(),
    //    accountId: int('account_id').notNull().references(() => auth.id, { onDelete: 'cascade' }), // Corrected foreign key

    userId: int('user_id').notNull().references (() => user.id, {onDelete: 'cascade'}),
    billDetailId: int('bill_detail_id').notNull().references (() => billDetail.id, {onDelete: 'cascade'}),
    academyId: int('academy_id').notNull().references (() => academy.id, {onDelete: 'cascade'}),
});


  export const academyInscriptionInsertSchema = createInsertSchema(academyInscription, {
    isCancelled: z.boolean(),
    userId: z.number().int(),
    billDetailId: z.number().int(),
    academyId: z.number().int()
  });
  
  export const academyInscriptionSelectSchema = createSelectSchema(academyInscription);
  export const academyInscriptionUpdateSchema = academyInscriptionInsertSchema.partial();
  
