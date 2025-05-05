import {
    mysqlTable,
    int,
    varchar,
    double,
    boolean,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';



  export const memberType = mysqlTable('MemberType', {
    id: int('id').notNull().primaryKey(),
    name: varchar('name', { length: 50 }).notNull(),
    description: varchar('description', { length: 50 }).notNull(),
    inclusionCost: double('inclusionCost'),
    exclusionCost: double('exclusionCost'),
    canPayAndRegister: boolean('isCanPayAndRegister').notNull(),
    costInMembershipFee: double('costInMembershipFee').notNull()
  });
  
  export const memberTypeInsertSchema = createInsertSchema(memberType, {
    name: z.string().min(1).max(50),
    description: z.string().min(1).max(50),
    inclusionCost: z.number().optional(),
    exclusionCost: z.number().optional(),
    canPayAndRegister: z.boolean().optional(),
    costInMembershipFee: z.number().optional(),
  });
  
  export const memberTypeSelectSchema = createSelectSchema(memberType);
  export const memberTypeUpdateSchema = memberTypeInsertSchema.partial();
  