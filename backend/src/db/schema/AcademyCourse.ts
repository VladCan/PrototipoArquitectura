import {
    mysqlTable,
    serial,
    varchar,
    int,
    date,
    bigint,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
import { academy } from './Academy';

export const academyCourse = mysqlTable('academy_course', {
    id: serial('id').primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    startDate: date('start_date').notNull(),
    endDate: date('end_date').notNull(),
    description: varchar('description', {length: 255}), //    accountId: int('account_id').notNull().references(() => auth.id, { onDelete: 'cascade' }), // Corrected foreign key
    academyId: bigint('academy_id',{ mode: 'number', unsigned: true }).notNull().references (() => academy.id, {onDelete: 'cascade'}),
    isActive: int('is_active').default(1), // 1 for true, 0 for false
  });   

  export const academyCourseInsertSchema = createInsertSchema(academyCourse, {
    name: z.string().min(1),
    startDate: z.string(),
    endDate: z.string(),
    description: z.string().optional(),
    academyId: z.number().int().positive().min(1),
    isActive: z.boolean().default(true),
  });
  

export const academyCourseSelectSchema = createSelectSchema(academyCourse, {
  startDate: z.preprocess((val) => new Date(val as string | number | Date), z.date()),
  endDate: z.preprocess((val) => new Date(val as string | number | Date), z.date()),
});


  export const academyCourseUpdateSchema = academyCourseInsertSchema.partial();
  