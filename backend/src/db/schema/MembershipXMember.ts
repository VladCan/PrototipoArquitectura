import {
    mysqlTable,
    serial,
    int,
    date,
    varchar,
    mysqlEnum,
} from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { reasonToEndMembership } from '../../shared/enums/ReasonToEndMembership';
import { membership } from './Membership';

export const membershipXMember = mysqlTable('membership_x_member', {
    id: serial('id').primaryKey(),
    memberId: int('member_id').notNull(), //  .references(() => member.id), // Foreign key to Member -  Necesitarías la tabla Member
    membershipId: int('membership_id')
        .notNull()
        .references(() => membership.id, { onDelete: 'cascade' }),
    startDate: date('start_date').notNull(),
    endDate: date('end_date'),
    reasonToEnd: mysqlEnum('reason_to_end', reasonToEndMembership),
});

export const membershipXMemberInsertSchema = createInsertSchema(membershipXMember, {
    memberId: z.number().int(),
    membershipId: z.number().int(),
    startDate: z.date(),
    endDate: z.date().optional(),
    reasonToEnd: z.enum(reasonToEndMembership).optional(),
});
export const membershipXMemberSelectSchema = createSelectSchema(membershipXMember);
export const membershipXMemberUpdateSchema = membershipXMemberInsertSchema.partial();
