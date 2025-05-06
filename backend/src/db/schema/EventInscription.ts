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
import { event } from './Event'; // Asegúrate de importar correctamente tu tabla events si está en otro archivo
import { billDetail } from './BillDetail';
import { user } from './User';

export const eventInscription = mysqlTable('event_inscription', {
    id: int('id').primaryKey(),
    assisted: boolean('assisted').notNull(),
    isCancelled: boolean('is_cancelled').notNull(),
    eventId: int('events_id').notNull().references(() => event.id, { onDelete: 'cascade' }), // Corrected foreign key
    billDetailId: int('bill_detail_id').notNull().references (() => billDetail.id, {onDelete: 'cascade'}),
    userId: int('user_id').notNull().references (() => user.id, {onDelete: 'cascade'}),
  });

  export const eventInscriptionInsertSchema = createInsertSchema(eventInscription, {
    assisted: z.boolean(),
    isCancelled: z.boolean(),
    eventId: z.number().int(),
    billDetailId: z.number().int(),
    userId: z.number().int(),
  });
  
  export const eventInscriptionSelectSchema = createSelectSchema(eventInscription);
  export const eventInscriptionUpdateSchema = eventInscriptionInsertSchema.partial();
  