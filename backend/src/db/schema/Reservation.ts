import {
    mysqlTable,
    serial,
    varchar,
    int,
    date,
    text,
    datetime,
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

export const reservation = mysqlTable('reservation', {
    id: int('id').primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    date: date('date').notNull(),
    startHour: datetime('start_hour').notNull(),
    endHour: datetime('end_hour').notNull(), 
    capacity: int('capacity').notNull(),
    allowOutsiders: boolean('allow_outsiders').notNull(),
    description: varchar('description', { length: 255 }),
  });


  export const reservationInsertSchema = createInsertSchema(reservation, {
    name: z.string().min(1),
    date: z.date(),
    startHour: z.date(),
    endHour: z.date(),
    capacity: z.number().int().min(1),
    allowOutsiders: z.boolean(),
    description: z.string().optional(),
  });
  
  export const reservationSelectSchema = createSelectSchema(reservation);
  export const reservationUpdateSchema = reservationInsertSchema.partial();