import {
    mysqlTable,
    serial,
    mysqlEnum,
    float,
    boolean,
    int,
    foreignKey,
} from 'drizzle-orm/mysql-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import { user } from './user'; // Import the user table
import { employeePosition } from '../../shared/enums/employeePosition';

// Define the EmployeePosition enum

export const employee = mysqlTable('employee', {
    id: serial('id').primaryKey(),
    position: mysqlEnum('position', employeePosition).notNull(),
    salary: float('salary').notNull(),
    active: boolean('active').notNull(),
    userId: int('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }), // Foreign key to User
});

export const employeeInsertSchema = createInsertSchema(employee, {
    position: z.enum(employeePosition),
    salary: z.number(),
    active: z.boolean(),
    userId: z.number().int(),
});
export const employeeSelectSchema = createSelectSchema(employee);
export const employeeUpdateSchema = employeeInsertSchema.partial();
