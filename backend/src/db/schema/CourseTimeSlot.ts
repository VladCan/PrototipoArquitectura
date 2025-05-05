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
    datetime,
    foreignKey
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { auth } from './Auth'; // Asegúrate de importar correctamente tu tabla auth si está en otro archivo
import { documentType } from '../../shared/enums/DocumentType';
import { gender } from '../../shared/enums/Gender';
import { dayOfTheWeek } from '../../shared/enums/DayOfTheWeek';
import { space } from './space';
import { academyCourse } from './academyCourse';
import { reservation } from './reservation';

export const courseTimeSlot = mysqlTable('course_time_slot', {
    id: int('id').primaryKey(),
    day: mysqlEnum('day', dayOfTheWeek).notNull(),
    startHour: datetime('start_hour').notNull(),
    endHour: datetime('end_hour').notNull(),
    spaceUsed: int('space_used')
      .notNull()
      .references(() => space.id, { onDelete: 'cascade' }),
    academyCourseId: int('academy_course_id').notNull().references(() => academyCourse.id, { onDelete: 'cascade' }),
    reservationId: int('reservation_id').notNull().references(() => reservation.id, { onDelete: 'cascade' }),
  });


  export const courseTimeSlotInsertSchema = createInsertSchema(courseTimeSlot, {
    day: z.enum(dayOfTheWeek),
    startHour: z.date(),
    endHour: z.date(),
    spaceUsed: z.number().int().min(1),
    academyCourseId: z.number().int().min(1),
    reservationId: z.number().int().min(1),
  });

  export const courseTimeSlotSelectSchema = createSelectSchema(courseTimeSlot);
  export const courseTimeSlotUpdateSchema = courseTimeSlotInsertSchema.partial();
  