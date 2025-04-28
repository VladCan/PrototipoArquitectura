import { mysqlTable, serial, varchar, boolean, mysqlEnum, index } from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { roles } from '../../modules/auth/domain/Role.ts';

export const auth = mysqlTable('auth', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull(),
  password: varchar('password', { length: 255 }).notNull(),
  role: mysqlEnum('role',roles).notNull(),
  isActive: boolean('is_active').notNull(),
}, (t) => [
  index('email_idx').on(t.email), // Índice para búsquedas rápidas por email
]);

export const authInsertSchema = createInsertSchema(auth, {
  email: z.string().email({ message: "Email inválido" }).max(255),
  password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres" }).max(255),
  role: z.enum(roles),
  isActive: z.boolean(),
});

export const authSelectSchema = createSelectSchema(auth);
export const authUpdateSchema = createInsertSchema(auth, {
  email: z.string().email({ message: "Email inválido" }).max(255).optional(),
  password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres" }).max(255).optional(),
  role: z.enum(roles).optional(),
  isActive: z.boolean().optional(),
});