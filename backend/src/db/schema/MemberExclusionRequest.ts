import {
    mysqlTable,
    int,
    varchar,
    date,
    mysqlEnum,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { requestState } from '../../shared/enums/RequestState';
  import { member } from './member';
  export const memberExclusionRequest = mysqlTable('MemberExclusionRequest', {
    id: int('id').notNull().primaryKey(),
    memberToExclude: int('id_Member').notNull().references(() => member.id, { onDelete: 'cascade' }),
    reason: varchar('reason', { length: 50 }).notNull(),
    submissionDate: date('submissionDate'),
    requestState: mysqlEnum('requestState', requestState),
  });
  export const memberExclusionRequestInsertSchema = createInsertSchema(memberExclusionRequest, {
    memberToExclude: z.number(),
    reason: z.string().min(1).max(50),
    submissionDate: z.coerce.date().optional(),
    requestState: z.enum(requestState).optional(),
  });
  
  export const memberExclusionRequestSelectSchema = createSelectSchema(memberExclusionRequest);
  export const memberExclusionRequestUpdateSchema = memberExclusionRequestInsertSchema.partial();
  