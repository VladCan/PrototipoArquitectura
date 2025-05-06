import {
    mysqlTable,
    serial,
    int,
    varchar,
} from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { documentType } from '../../shared/enums/DocumentType';
import { memberRequest } from './MemberRequest';

export const membershipApplication = mysqlTable('membership_application', {
    id: serial('id').primaryKey(),
    applicantJobInfo: varchar('applicantJobInfo', { length: 250 }).notNull(), // Foreign Key to memberType, if exists
    MemberRequestID: int('member_request_id').notNull().references(() => memberRequest.id, { onDelete: 'cascade' }),
});

export const membershipApplicationInsertSchema = createInsertSchema(membershipApplication, {
    applicantJobInfo: z.string().min(1).max(250),
    MemberRequestID: z.number(),
});

export const membershipApplicationSelectSchema = createSelectSchema(membershipApplication);
export const membershipApplicationUpdateSchema = membershipApplicationInsertSchema.partial();
