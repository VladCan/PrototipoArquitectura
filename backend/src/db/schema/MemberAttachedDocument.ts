import {
    mysqlTable,
    int,
    varchar,
    serial,
    bigint,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { documentFormat } from './DocumentFormat';
import { memberRequest } from './MemberRequest';
  export const memberAttachedDocument = mysqlTable('member_attached_document', {
    id: serial('id').primaryKey(),
    fileName: varchar('fileName', { length: 50 }).notNull(),
    fileUrl: varchar('fileUrl', { length: 50 }).notNull(),
    MemberRequestID: bigint('member_request_id',{ mode: 'number', unsigned: true }).notNull().references(() => memberRequest.id, { onDelete: 'cascade' }),
    documentFormatId: bigint('document_format_id',{ mode: 'number', unsigned: true }).notNull().references(() => documentFormat.id),
  });
  
  export const memberAttachedDocumentInsertSchema = createInsertSchema(memberAttachedDocument, {
    fileName: z.string().min(1).max(50),
    fileUrl: z.string().min(1).max(50),
    MemberRequestID: z.number().int(),
    documentFormatId: z.number().int(),
  });
  
  export const memberAttachedDocumentSelectSchema = createSelectSchema(memberAttachedDocument);
  export const memberAttachedDocumentUpdateSchema = memberAttachedDocumentInsertSchema.partial();
  