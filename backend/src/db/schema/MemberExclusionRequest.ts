import {
    mysqlTable,
    int,
    varchar,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { string, z } from 'zod';
  import { requestState } from '../../shared/enums/RequestState';
  import { member } from './Member';
import { memberRequest } from './MemberRequest';
  export const memberExclusionRequest = mysqlTable('MemberExclusionRequest', {
    id: int('id').notNull().primaryKey(),
    memberToExclude: int('id_Member').notNull().references(() => member.id, { onDelete: 'cascade' }),
    reasonToExclude: varchar('reasonToExclude', { length: 250 }).notNull(),
    MemberRequestID: int('member_request_id').notNull().references(() => memberRequest.id, { onDelete: 'cascade' }),
  });
  export const memberExclusionRequestInsertSchema = createInsertSchema(memberExclusionRequest, {
    memberToExclude: z.number(),
    reasonToExclude: z.string().min(1).max(250),
    MemberRequestID: z.number(),
  });
  
  export const memberExclusionRequestSelectSchema = createSelectSchema(memberExclusionRequest);
  export const memberExclusionRequestUpdateSchema = memberExclusionRequestInsertSchema.partial();
  