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
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Fecha debe estar en formato YYYY-MM-DD" }), // Validar formato YYYY-MM-DD
  startHour: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/, { message: "Formato de hora inválido (HH:MM:SS)" }),
  endHour: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/, { message: "Formato de hora inválido (HH:MM:SS)" }),
  spaceUsed: z.string().min(3).max(255),
  ticketPrice: z.string().regex(/^\d+(\.\d{1,2})?$/, { message: "El precio del ticket debe ser un número positivo" }),
  capacity: z.number().int().positive(),
  description: z.string().min(5).max(500),
  allowOutsiders: z.boolean(),
  numberOfAssistants: z.number().int().nonnegative(),
  });
  
  export const eventsSelectSchema = createSelectSchema(events).extend({
    date: z.string().refine((val) => !isNaN(Date.parse(val)), {
      message: 'Formato de fecha inválido',
    }).transform((val) => {
      const date = new Date(val);
      return date.toISOString().split('T')[0];  // Convierte la fecha a formato "YYYY-MM-DD"
    }),
  });
  export const eventsUpdateSchema = eventsInsertSchema.partial();