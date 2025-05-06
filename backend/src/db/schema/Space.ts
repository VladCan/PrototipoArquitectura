import {
    mysqlTable,
    serial,
    varchar,
    int,
    date,
    text,
    tinyint,
    boolean,
    decimal,
    float,
    mysqlEnum,
    foreignKey
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { auth } from './Auth'; // Asegúrate de importar correctamente tu tabla auth si está en otro archivo
import { documentType } from '../../shared/enums/DocumentType';
import { gender } from '../../shared/enums/Gender';
import { spaceType } from '../../shared/enums/SpaceType'; // Importa el enum SpaceType
import { reservation } from './reservation';

export const space = mysqlTable('space', {
  id: int('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  description: varchar('description', { length: 255 }),
  reference: varchar('reference', { length: 255 }),
  capacity: int('capacity').notNull(),
  costPerHour: decimal('cost_per_hour', { precision: 10, scale: 2 }).notNull(),
  canBeReserved: boolean('can_be_reserved'),
  isAvailable: boolean('is_available').notNull(),
  type: mysqlEnum('type', spaceType).notNull(), // Using mysqlEnum if SpaceType is a predefined set of values
  // If SpaceType is just a string, use:
  // type: varchar('type', { length: 100 }).notNull(),
  //  ticketPrice: decimal('ticket_price', { precision: 10, scale: 2 }).notNull(),
  
  reservationId: int('reservation_id').notNull().references(() => reservation.id, { onDelete: 'cascade' }),
});

export const spaceInsertSchema = createInsertSchema(space, {
    name: z.string().min(1),
    description: z.string().optional(),
    reference: z.string().optional(),
    capacity: z.number().int().min(1),
    costPerHour: z.number().positive(),
    canBeReserved: z.boolean().optional(),
    isAvailable: z.boolean(),
    type: z.enum(spaceType),
    // If SpaceType was a string:
    // type: z.string().min(1),7
    reservationId: z.number().int().optional(), // Assuming this is optional during insert
  });
  
  export const spaceSelectSchema = createSelectSchema(space);
  export const spaceUpdateSchema = spaceInsertSchema.partial();
  