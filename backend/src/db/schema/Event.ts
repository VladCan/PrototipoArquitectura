import { mysqlTable, serial, varchar, date, decimal, int, boolean, index, time, datetime } from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { reservation } from './Reservation';

export const event = mysqlTable('events', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  date: date('date').notNull(),
  startHour: datetime('start_hour').notNull(),
  endHour: datetime('end_hour').notNull(),
  spaceUsed: varchar('space_used', { length: 255 }).notNull(),
  ticketPrice: decimal('ticket_price', { precision: 10, scale: 2 }).notNull(),
  capacity: int('capacity').notNull(),
  description: varchar('description', { length: 500 }).notNull(),
  allowOutsiders: boolean('allow_outsiders').notNull(),
  numberOfAssistants: int('number_of_assistants').notNull(),
  reservationId: int('reservation_id').notNull().references(() => reservation.id, { onDelete: 'cascade' }),
});

export const eventInsertSchema = createInsertSchema(event, {
  name: z.string().min(1),
  date: z.date(),
  startHour: z.date(), 
  endHour: z.date(), // Basic HH:MM:SS time validation
  spaceUsed: z.string().min(1),
  ticketPrice: z.number().positive(),
  capacity: z.number().int().min(1),
  description: z.string().min(1),
  allowOutsiders: z.boolean(),
  numberOfAssistants: z.number().int().min(0),
  reservationId: z.number().int().min(1),
});


export const eventSelectSchema = createSelectSchema(event);
export const eventUpdateSchema = eventInsertSchema.partial();
