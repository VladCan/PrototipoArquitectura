import {
    mysqlTable,
    serial,
    varchar,
    int,
    date,
    text,
    tinyint,
    boolean,
    float,
    datetime,
    mysqlEnum,
    foreignKey
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { auth } from './auth'; // Asegúrate de importar correctamente tu tabla auth si está en otro archivo
import { documentType } from '../../shared/enums/DocumentType';
import { gender } from '../../shared/enums/Gender';
import { spaceType } from '../../shared/enums/SpaceType'; // Importa el enum SpaceType
import { space } from './space'; // Importa la tabla de espacio

export const spaceDayTimeSlotForMember = mysqlTable('space_day_time_slot_for_member', {
  id: int('id').primaryKey(),
  day: date('day').notNull(),
  startHour: datetime('start_hour').notNull(),
  endHour: datetime('end_hour').notNull(),
  spaceUsed: int('space_used').notNull().references(() => space.id, { onDelete: 'cascade' }),    
});

export const spaceDayTimeSlotForMemberInsertSchema = createInsertSchema(spaceDayTimeSlotForMember, {
    day: z.date(),
    startHour: z.date(),
    endHour: z.date(),
    spaceUsed: z.number().int().min(1),
  });

  export const academySelectSchema = createSelectSchema(spaceDayTimeSlotForMember);
  export const academyUpdateSchema = spaceDayTimeSlotForMemberInsertSchema.partial();
  