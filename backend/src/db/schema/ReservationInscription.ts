import {
    mysqlTable,
    serial,
    varchar,
    int,
    date,
    text,
    tinyint,
    boolean,
    mysqlEnum,
    foreignKey
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { auth } from './Auth'; // Asegúrate de importar correctamente tu tabla auth si está en otro archivo
import { documentType } from '../../shared/enums/DocumentType';
import { gender } from '../../shared/enums/Gender';

export const reservationInscription = mysqlTable('reservation_inscription', {
    id: int('id').primaryKey(),
    isCancelled: boolean('is_cancelled').notNull(),
  });

  export const reservationInscriptionInsertSchema = createInsertSchema(reservationInscription, {
    isCancelled: z.boolean(),
  });
  
  export const reservationInscriptionSelectSchema = createSelectSchema(reservationInscription);
  export const reservationInscriptionUpdateSchema = reservationInscriptionInsertSchema.partial();
  