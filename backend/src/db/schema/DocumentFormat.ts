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
  import { memberType } from './MemberType';
  export const documentFormat = mysqlTable('DocumentFormat', {
    id: serial('id').primaryKey(),
    isForInclusion: boolean('isForInclusion').notNull(),
    name: varchar('name', { length: 50 }).notNull(),
    description: varchar('description', { length: 50 }).notNull(),
    documentType: mysqlEnum('document_type', documentType).notNull(),
    memberTypeID: int('memberType_id').notNull().references(() => memberType.id, { onDelete: 'cascade' }),
  });
  
  export const documentFormatInsertSchema = createInsertSchema(documentFormat, {
    name: z.string().min(1).max(50),
    description: z.string().min(1).max(50),
    isForInclusion: z.boolean(),
    documentType: z.enum(documentType),
  });
  
  export const documentFormatSelectSchema = createSelectSchema(documentFormat);
  export const documentFormatUpdateSchema = documentFormatInsertSchema.partial();
  