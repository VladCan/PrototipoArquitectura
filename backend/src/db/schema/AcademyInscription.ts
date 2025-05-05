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
    foreignKey
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { auth } from './auth'; // Asegúrate de importar correctamente tu tabla auth si está en otro archivo
import { documentType } from '../../shared/enums/DocumentType';
import { gender } from '../../shared/enums/Gender';

export const academyInscription = mysqlTable('academy_inscription', {
    id: int('id').primaryKey(),
    isCancelled: boolean('is_cancelled').notNull(),
  });


  export const academyInscriptionInsertSchema = createInsertSchema(academyInscription, {
    isCancelled: z.boolean(),
  });
  
  export const academyInscriptionSelectSchema = createSelectSchema(academyInscription);
  export const academyInscriptionUpdateSchema = academyInscriptionInsertSchema.partial();
  
