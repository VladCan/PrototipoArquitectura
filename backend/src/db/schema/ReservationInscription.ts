import {
    mysqlTable,
    int,
    boolean,
    serial,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
import { user } from './User';
import { reservation } from './Reservation';
import { inscriptionXUser } from './InscriptionXUser';

export const reservationInscription = mysqlTable('reservation_inscription', {
    id: serial('id').primaryKey(),
    isCancelled: boolean('is_cancelled').notNull(),
    reservationId: int('reservation_id').notNull().references(() => reservation.id, { onDelete: 'cascade' }), // Corrected foreign key
    inscriptionXUser: int('inscription_x_user').notNull().references (() => inscriptionXUser.id, {onDelete: 'cascade'}),
    
  });

  export const reservationInscriptionInsertSchema = createInsertSchema(reservationInscription, {
    isCancelled: z.boolean(),
    reservationId: z.number().int(),
    inscriptionXUser: z.number().int(),
  });
  
  export const reservationInscriptionSelectSchema = createSelectSchema(reservationInscription);
  export const reservationInscriptionUpdateSchema = reservationInscriptionInsertSchema.partial();//
  