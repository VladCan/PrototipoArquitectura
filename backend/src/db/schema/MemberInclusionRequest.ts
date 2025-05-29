import {
    mysqlTable,
    int,
    date,
    varchar,
    mysqlEnum,
    bigint,
  } from 'drizzle-orm/mysql-core';
  import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
  import { z } from 'zod';
  import { memberType } from './MemberType';
  import { documentType } from '../../shared/enums/DocumentType';
import { memberRequest } from './MemberRequest';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  export const memberInclusionRequest = mysqlTable('member_inclusion_request', {
    id: bigint('id',{ mode: 'number', unsigned: true }).notNull().primaryKey().references(() => memberRequest.id),
    // newMemberDocumentType: mysqlEnum('documentType',documentType).notNull(),
    // newMemberDocumentId: varchar('newMemberDocumentId', { length: 50 }).notNull(),
    // newMemberName: varchar('newMemberName', { length: 50 }).notNull(),
    // newMemberLastName: varchar('newMemberLastName', { length: 50 }).notNull(),
    newMemberType: bigint('newMemberType',{ mode: 'number', unsigned: true }).notNull().references(() => memberType.id),
    // newMemberAddress: varchar('newMemberAddress', { length: 255 }).notNull(),
    // newMemberEmail: varchar('newMemberEmail', { length: 255 }).notNull(), //el email lo jalaremos de Auth y no se le permitirá cambiarlo
    // newMemberPhone: varchar('newMemberPhone', { length: 50 }).notNull(),
    // newMemberBirthDate: date('newMemberBirthDate').notNull(),
  });
  
  export const memberInclusionRequestInsertSchema = createInsertSchema(memberInclusionRequest, {
    id: z.number().int(),
    // newMemberDocumentType: z.enum(documentType),
    // newMemberDocumentId: z.string().min(1).max(50),
    // newMemberName: z.string().min(1).max(50),
    // newMemberLastName: z.string().min(1).max(50),
    newMemberType: z.number(),
    // newMemberAddress: z.string().min(1).max(255),
    // newMemberEmail: z
    //   .string()
    //   .min(5, { message: 'El email debe tener al menos 5 caracteres' })
    //   .max(255, { message: 'El email no puede tener más de 255 caracteres' })
    //   .email({ message: 'Debe ser un correo válido (ejemplo@dominio.com)' })
    //   .regex(emailRegex, { message: 'Formato de correo inválido' }),

    //   newMemberPhone: z.string().min(1).max(50),
    // newMemberBirthDate: z.coerce.date(),
  });
  
  export const memberInclusionRequestSelectSchema = createSelectSchema(memberInclusionRequest);
  export const memberInclusionRequestUpdateSchema = memberInclusionRequestInsertSchema.partial();
  