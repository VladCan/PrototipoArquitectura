import {
    mysqlTable,
    varchar,
    date,
    mysqlEnum,
    serial,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { requestState } from '../../shared/enums/RequestState';
  export const memberRequest = mysqlTable('member_request', {
    id: serial('id').primaryKey(),
    reason: varchar('reason', { length: 50 }).notNull(),
    submissionDate: date('submissionDate'),
    requestState: mysqlEnum('requestState', requestState),
  });
  export const memberRequestInsertSchema = createInsertSchema(memberRequest, {
    reason: z.string().min(1).max(50),
    submissionDate: z.coerce.date().optional(),
    requestState: z.enum(requestState).optional(),
  });
  
  export const memberRequestSelectSchema = createSelectSchema(memberRequest);
  export const memberRequestUpdateSchema = memberRequestInsertSchema.partial();
  