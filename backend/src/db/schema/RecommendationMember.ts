import {
    mysqlTable,
    serial,
    int,
    varchar,
} from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { member } from './Member';

export const recomendationMember = mysqlTable('recomendation_member', {
    id: serial('id').primaryKey(),
    memberId: int('member_id').notNull().references(() => member.id, { onDelete: 'cascade' }),
});

export const recomendationMemberInsertSchema = createInsertSchema(recomendationMember, {
    memberId: z.number(),
});

export const recomendationMemberSelectSchema = createSelectSchema(recomendationMember);
export const recomendationMemberUpdateSchema = recomendationMemberInsertSchema.partial();
