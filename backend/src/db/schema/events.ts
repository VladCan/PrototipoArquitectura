import { mysqlTable, serial, varchar, date, decimal, int, boolean, index, time } from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';

export const events = mysqlTable('events', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  date: date('date').notNull(),
  startHour: time('start_hour').notNull(),
  endHour: time('end_hour').notNull(),
  spaceUsed: varchar('space_used', { length: 255 }).notNull(),
  ticketPrice: decimal('ticket_price', { precision: 10, scale: 2 }).notNull(),
  capacity: int('capacity').notNull(),
  description: varchar('description', { length: 500 }).notNull(),
  allowOutsiders: boolean('allow_outsiders').notNull(),
  numberOfAssistants: int('number_of_assistants').notNull(),
}, (t) => [
  index('name_idx').on(t.name), // Índice para búsquedas por nombre
]);



export const eventsInsertSchema = createInsertSchema(events, {
    name: z.string().min(3).max(255),
    spaceUsed: z.string().min(3).max(255),
    description: z.string().min(5).max(500),
    ticketPrice: z.string().regex(/^\d+(\.\d{1,2})?$/, { message: "Ticket price must be a positive number" }),
    capacity: z.number().int().positive(),
    numberOfAssistants: z.number().int().nonnegative(),
  });
  

  export const eventsSelectSchema = createSelectSchema(events);
