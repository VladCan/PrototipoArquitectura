import {
    mysqlTable,
    int,
    varchar,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { memberInclusionRequest } from './MemberInclusionRequest';
  import { memberExclusionRequest } from './MemberExclusionRequest';
  import { documentFormat } from './DocumentFormat';
  export const memberAttachedDocument = mysqlTable('MemberAttachedDocument', {
    id: int('id').notNull().primaryKey(),
    fileName: varchar('fileName', { length: 50 }).notNull(),
    fileUrl: varchar('fileUrl', { length: 50 }).notNull(),
    memberInclusionRequestId: int('MemberInclusionRequest_id').notNull().references(() => memberInclusionRequest.id),
    memberExclusionRequestId: int('MemberExclusionRequest_id').notNull().references(() => memberExclusionRequest.id),
    documentFormatId: int('DocumentFormat_id').notNull().references(() => documentFormat.id),
  });
  
  export const memberAttachedDocumentInsertSchema = createInsertSchema(memberAttachedDocument, {
    fileName: z.string().min(1).max(50),
    fileUrl: z.string().min(1).max(50),
    memberInclusionRequestId: z.number(),
    memberExclusionRequestId: z.number(),
    documentFormatId: z.number(),
  });
  
  export const memberAttachedDocumentSelectSchema = createSelectSchema(memberAttachedDocument);
  export const memberAttachedDocumentUpdateSchema = memberAttachedDocumentInsertSchema.partial();
  