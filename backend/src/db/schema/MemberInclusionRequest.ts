import {
    mysqlTable,
    int,
    varchar,
    mysqlEnum,
    bigint,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { memberType } from './MemberType';
  import { documentType } from '../../shared/enums/DocumentType';
import { memberRequest } from './MemberRequest';
  export const memberInclusionRequest = mysqlTable('member_inclusion_request', {
    id: bigint('id',{ mode: 'number', unsigned: true }).notNull().primaryKey().references(() => memberRequest.id),
    newMemberDocumentType: mysqlEnum('documentType',documentType).notNull(),
    newMemberDocumentId: varchar('newMemberDocumentId', { length: 50 }).notNull(),
    newMemberName: varchar('newMemberName', { length: 50 }).notNull(),
    newMemberLastName: varchar('newMemberLastName', { length: 50 }).notNull(),
    newMemberType: bigint('newMemberType',{ mode: 'number', unsigned: true }).notNull().references(() => memberType.id),
  });
  
  export const memberInclusionRequestInsertSchema = createInsertSchema(memberInclusionRequest, {
    id: z.number().int(),
    newMemberDocumentType: z.string().min(1).max(50),
    newMemberDocumentId: z.string().min(1).max(50),
    newMemberName: z.string().min(1).max(50),
    newMemberLastName: z.string().min(1).max(50),
    newMemberType: z.number(),
  });
  
  export const memberInclusionRequestSelectSchema = createSelectSchema(memberInclusionRequest);
  export const memberInclusionRequestUpdateSchema = memberInclusionRequestInsertSchema.partial();
  