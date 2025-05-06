import {
    mysqlTable,
    int,
    varchar,
    date,
    mysqlEnum,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { memberType } from './MemberType';
  import { documentType } from '../../shared/enums/DocumentType';
  import { requestState } from '../../shared/enums/RequestState';
import { memberRequest } from './MemberRequest';
  export const memberInclusionRequest = mysqlTable('MemberInclusionRequest', {
    id: int('id').notNull().primaryKey(),
    newMemberDocumentType: mysqlEnum('documentType',documentType).notNull(),
    newMemberDocumentId: varchar('newMemberDocumentId', { length: 50 }).notNull(),
    newMemberName: varchar('newMemberName', { length: 50 }).notNull(),
    newMemberLastName: varchar('newMemberLastName', { length: 50 }).notNull(),
    newMemberType: int('newMemberType').notNull().references(() => memberType.id),
    MemberRequestID: int('member_request_id').notNull().references(() => memberRequest.id, { onDelete: 'cascade' }),
  });
  
  export const memberInclusionRequestInsertSchema = createInsertSchema(memberInclusionRequest, {
    newMemberDocumentType: z.string().min(1).max(50),
    newMemberDocumentId: z.string().min(1).max(50),
    newMemberName: z.string().min(1).max(50),
    newMemberLastName: z.string().min(1).max(50),
    newMemberType: z.number(),
    MemberRequestID: z.number(),
  });
  
  export const memberInclusionRequestSelectSchema = createSelectSchema(memberInclusionRequest);
  export const memberInclusionRequestUpdateSchema = memberInclusionRequestInsertSchema.partial();
  