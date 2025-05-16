import { mysqlTable, serial, varchar, boolean, mysqlEnum, index } from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { role } from '../../shared/enums/Role';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//Giano: agregué username...
export const auth = mysqlTable('auth', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  //no le puse notNull para no romper otras cosas, pero deberíamos tenerlo, además en el figma todo era por username xd pero lo cambié a email ahí para avanzar bien.
  username: varchar('username', { length: 255 }).unique().notNull(), 
  password: varchar('password', { length: 255 }).notNull(),
  role: mysqlEnum('role',role).notNull(),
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
  username: z
  .string()
  .min(3, { message: 'El username debe tener al menos 3 caracteres' })
  .max(255, { message: 'El username no puede tener más de 255 caracteres' }),
  // .optional(),
  password: z.string().min(6, { message: "La contraseña debe tener al menos 6 caracteres" }).max(255),
  role: z.enum(role),
  isActive: z.boolean().optional,
});

export const authSelectSchema = createSelectSchema(auth).extend({
  password: z.string().optional(),  // Hacer que el campo password sea opcional
  isActive: z.boolean().optional(), // Hacer que el campo isActive sea opcional
});
export const authUpdateSchema = authInsertSchema.partial();