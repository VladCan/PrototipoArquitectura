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
import { events } from './Events'; // Asegúrate de importar correctamente tu tabla events si está en otro archivo
import { billDetail } from './billDetail';

export const eventInscription = mysqlTable('event_inscription', {
    id: int('id').primaryKey(),
    assisted: boolean('assisted').notNull(),
    isCancelled: boolean('is_cancelled').notNull(),
    eventsId: int('events_id').notNull().references(() => events.id, { onDelete: 'cascade' }), // Corrected foreign key
    billDetailId: int('bill_detail_id').notNull().references (() => billDetail.id, {onDelete: 'cascade'}),
  });

  export const eventInscriptionInsertSchema = createInsertSchema(eventInscription, {
    assisted: z.boolean(),
    isCancelled: z.boolean(),
    eventsId: z.number().int(),
    billDetailId: z.number().int(),
  });
  
  export const eventInscriptionSelectSchema = createSelectSchema(eventInscription);
  export const eventInscriptionUpdateSchema = eventInscriptionInsertSchema.partial();
  