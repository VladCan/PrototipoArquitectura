import { mysqlTable, serial, varchar, boolean, mysqlEnum, index } from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { roles } from '../../shared/enums/Role';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const auth = mysqlTable('auth', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: varchar('password', { length: 255 }).notNull(),
  role: mysqlEnum('role',roles).notNull(),
  isActive: boolean('is_active').notNull(),
}, (t) => [
  index('email_idx').on(t.email), // Índice para búsquedas rápidas por email
]);

export const authInsertSchema = createInsertSchema(auth, {
  email: z
  .string()
  .min(5, { message: 'El email debe tener al menos 5 caracteres' })
  .max(255, { message: 'El email no puede tener más de 255 caracteres' })
  .email({ message: 'Debe ser un correo válido (ejemplo@dominio.com)' })
  .regex(emailRegex, { message: 'Formato de correo inválido' }),
  password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres" }).max(255),
  role: z.enum(roles),
  isActive: z.boolean().optional,
});

export const authSelectSchema = createSelectSchema(auth).extend({
  password: z.string().optional(),  // Hacer que el campo password sea opcional
  isActive: z.boolean().optional(), // Hacer que el campo isActive sea opcional
});
export const authUpdateSchema = authInsertSchema.partial();