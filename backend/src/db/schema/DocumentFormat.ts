import {
    mysqlTable,
    int,
    varchar,
    boolean,
    mysqlEnum,
    serial,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { documentType } from '../../shared/enums/DocumentType';
  export const documentFormat = mysqlTable('document_format', {
    id: serial('id').primaryKey(),
    isForInclusion: boolean('isForInclusion').notNull(),
    name: varchar('name', { length: 50 }).notNull(),
    description: varchar('description', { length: 50 }).notNull(),
    documentType: mysqlEnum('document_type', documentType).notNull(),
  });
  
  export const documentFormatInsertSchema = createInsertSchema(documentFormat, {
    isForInclusion: z.boolean(),
    name: z.string().min(1).max(50),
    description: z.string().min(1).max(50),
    documentType: z.enum(documentType),
  });
  
  export const documentFormatSelectSchema = createSelectSchema(documentFormat);
  export const documentFormatUpdateSchema = documentFormatInsertSchema.partial();
  