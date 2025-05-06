import {
    mysqlTable,
    int,
    boolean,
    serial,
    bigint,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
import { user } from './User';
import { reservation } from './Reservation';
import { inscriptionXUser } from './InscriptionXUser';

export const reservationInscription = mysqlTable('reservation_inscription', {
    id: serial('id').primaryKey(),
    isCancelled: boolean('is_cancelled').notNull(),
    reservationId: bigint('reservation_id',{ mode: 'number', unsigned: true }).notNull().references(() => reservation.id, { onDelete: 'cascade' }), // Corrected foreign key
    inscriptionXUser: bigint('inscription_x_user',{ mode: 'number', unsigned: true }).notNull().references (() => inscriptionXUser.id, {onDelete: 'cascade'}),
    
  });
  

  export const reservationInscriptionInsertSchema = createInsertSchema(reservationInscription, {
    isCancelled: z.boolean(),
    reservationId: z.number().int(),
    inscriptionXUser: z.number().int(),
  });
  
  export const reservationInscriptionSelectSchema = createSelectSchema(reservationInscription);
  export const reservationInscriptionUpdateSchema = reservationInscriptionInsertSchema.partial();//
  