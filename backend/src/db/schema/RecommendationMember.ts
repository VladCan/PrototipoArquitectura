import {
    mysqlTable,
    serial,
    int,
    bigint,
} from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { member } from './Member';
import { membershipApplication } from './MembershipApplication';

export const recomendationMember = mysqlTable('recomendation_member', {
    id: serial('id').primaryKey(),
    memberId: bigint('member_id',{ mode: 'number', unsigned: true }).notNull().references(() => member.id, { onDelete: 'cascade' }),
    membershipApplicationID: bigint('membership_application_id',{ mode: 'number', unsigned: true }).notNull().references(() => membershipApplication.id, { onDelete: 'cascade' }),
});

export const recomendationMemberInsertSchema = createInsertSchema(recomendationMember, {
    memberId: z.number().int(),
    membershipApplicationID: z.number().int(),
});

export const recomendationMemberSelectSchema = createSelectSchema(recomendationMember);
export const recomendationMemberUpdateSchema = recomendationMemberInsertSchema.partial();
