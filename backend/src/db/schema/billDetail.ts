import {
    mysqlTable,
    serial,
    int,
    decimal,
    text,
    foreignKey,
} from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { bill } from './bill';


export const billDetail = mysqlTable('bill_detail', {
    id: serial('id').primaryKey(),
    billId: int('bill_id').notNull().references(() => bill.id, { onDelete: 'cascade' }),
    price: decimal('price', { precision: 10, scale: 2 }).notNull(),
    discount: decimal('discount', { precision: 10, scale: 2 }),
    finalPrice: decimal('final_price', { precision: 10, scale: 2 }).notNull(),
    description: text('description'),
});

export const billDetailInsertSchema = createInsertSchema(billDetail, {
    billId: z.number().int(),
    price: z.number(),
    discount: z.number().optional(),
    finalPrice: z.number(),
    description: z.string().optional(),
});
export const billDetailSelectSchema = createSelectSchema(billDetail);
export const billDetailUpdateSchema = billDetailInsertSchema.partial();