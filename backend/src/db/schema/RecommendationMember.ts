import {
    mysqlTable,
    serial,
    int,
} from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { member } from './Member';
import { membershipApplication } from './MembershipApplication';

export const recomendationMember = mysqlTable('recomendation_member', {
    id: serial('id').primaryKey(),
    memberId: int('member_id').notNull().references(() => member.id, { onDelete: 'cascade' }),
    membershipApplicationID: int('membership_application_id').notNull().references(() => membershipApplication.id, { onDelete: 'cascade' }),
});

export const recomendationMemberInsertSchema = createInsertSchema(recomendationMember, {
    memberId: z.number().int(),
    membershipApplicationID: z.number().int(),
});

export const recomendationMemberSelectSchema = createSelectSchema(recomendationMember);
export const recomendationMemberUpdateSchema = recomendationMemberInsertSchema.partial();
