import {
    mysqlTable,
    serial,
    int,
    date,
    boolean,
    foreignKey,
} from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
//import { Membership } from './membership'; // Import the membership table
import { billDetail } from './BillDetail'; // Import the billDetail table
import { membership } from './Membership';

export const membershipFeeTicket = mysqlTable('membership_fee_ticket', {
    id: serial('id').primaryKey(),
    membershipId: int('membership_id').notNull().references(() => membership.id),
    billDetailId: int('bill_detail_id').notNull().references(() => billDetail.id, { onDelete: 'cascade' }), // Foreign key to BillDetail
    startDate: date('start_date').notNull(),
    endDate: date('end_date').notNull(),
    moratoriumApplied: boolean('moratorium_applied').notNull(),
});

export const membershipFeeTicketInsertSchema = createInsertSchema(membershipFeeTicket, {
    membershipId: z.number().int(),
    billDetailId: z.number().int(),
    startDate: z.date(),
    endDate: z.date(),
    moratoriumApplied: z.boolean(),
});
export const membershipFeeTicketSelectSchema = createSelectSchema(membershipFeeTicket);
export const membershipFeeTicketUpdateSchema = membershipFeeTicketInsertSchema.partial();
