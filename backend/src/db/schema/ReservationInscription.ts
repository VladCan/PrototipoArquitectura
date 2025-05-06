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
import { user } from './User';
import { billDetail } from './BillDetail';
import { reservation } from './Reservation';

export const reservationInscription = mysqlTable('reservation_inscription', {
    id: int('id').primaryKey(),
    isCancelled: boolean('is_cancelled').notNull(),
    userId: int('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }), // Corrected foreign key
    billDetailId: int('bill_detail_id').notNull().references(() => billDetail.id, { onDelete: 'cascade' }),
    reservationId: int('reservation_id').notNull().references(() => reservation.id, { onDelete: 'cascade' }), // Corrected foreign key
  });

  export const reservationInscriptionInsertSchema = createInsertSchema(reservationInscription, {
    isCancelled: z.boolean(),
    userId: z.number().int(),
    billDetailId: z.number().int(),
    reservationId: z.number().int(),
  });
  
  export const reservationInscriptionSelectSchema = createSelectSchema(reservationInscription);
  export const reservationInscriptionUpdateSchema = reservationInscriptionInsertSchema.partial();//
  