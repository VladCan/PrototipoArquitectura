import {
    mysqlTable,
    serial,
    varchar,
    int,
    date,
    text,
    tinyint,
    mysqlEnum,
    boolean,
    decimal,
    foreignKey
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { auth } from './auth'; // Asegúrate de importar correctamente tu tabla auth si está en otro archivo
import { documentType } from '../../shared/enums/DocumentType';
import { gender } from '../../shared/enums/Gender';

export const academyCourse = mysqlTable('academy_course', {
    id: int('id').primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    startDate: date('start_date').notNull(),
    endDate: date('end_date').notNull(),
    description: text('description'),
  });   

  export const academyCourseInsertSchema = createInsertSchema(academyCourse, {
    name: z.string().min(1),
    startDate: z.date(),
    endDate: z.date(),
    description: z.string().optional(),
  });
  
  export const academyCourseSelectSchema = createSelectSchema(academyCourse);
  export const academyCourseUpdateSchema = academyCourseInsertSchema.partial();
  