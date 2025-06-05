// services/member_request_service.ts
import { db } from "../../../db";
import { membership, membershipInsertSchema } from "../../../db/schema/Membership";
import { memberRequest, memberRequestInsertSchema } from "../../../db/schema/MemberRequest";
import { memberInclusionRequest, memberInclusionRequestInsertSchema } from "../../../db/schema/MemberInclusionRequest";
import { memberExclusionRequest, memberExclusionRequestInsertSchema } from "../../../db/schema/MemberExclusionRequest";
import { memberType } from "../../../db/schema/MemberType";
import { requestState } from '../../../shared/enums/RequestState';

import { eq, like, type ExtractTablesWithRelations, desc } from "drizzle-orm";
import { AuthService } from "../../auth/application/AuthService";
import { z } from "zod";
import { documentType } from "../../../shared/enums/DocumentType";
import { user, userInsertSchema } from "../../../db/schema/User";
import type { MySqlTransaction } from "drizzle-orm/mysql-core";
import type { MySql2PreparedQueryHKT, MySql2QueryResultHKT } from "drizzle-orm/mysql2";
import { member } from "../../../db/schema/Member";
import { getMemberByAuthId } from "./member_service";

//esto de aquí debería llevarlo a un paquetito de puros dtos, a nivel de módulo probablemente, de paso valido con z tmb.
export interface CreateNewMemberRequestInput {
    // Campos de member_request
    reason: string;
    // submissionDate?: Date;
    // requestState?: string;        // p. ej. "PENDING"
    // Campos de member_inclusion_request (sin el `id`)
    newMemberDocumentType: string;
    newMemberDocumentId: string;
    newMemberName:      string;
    newMemberLastName:  string;
    memberTypeName:     string;   // será usado en el LIKE para buscar “TITULAR”
  }

  //roto
export const createNewMemberRequest = async (raw: CreateNewMemberRequestInput) => {
  // 1. Validar los datos de member_request
  const baseData = memberRequestInsertSchema.parse({
    reason: raw.reason,
    submissionDate: Date(),
    requestState: requestState[0],
  });

  // 2. Validar los datos de member_inclusion_request (sin el id)
  const inclusionData = memberInclusionRequestInsertSchema.parse({
    // id lo añadiremos nosotros
    id: 0,  // temporal, lo sobrescribiremos más abajo
    newMemberDocumentType: raw.newMemberDocumentType,
    newMemberDocumentId:   raw.newMemberDocumentId,
    newMemberName:         raw.newMemberName,
    newMemberLastName:     raw.newMemberLastName,
    newMemberType:         0, // temporal, lo sobrescribiremos con el lookup
  });

  // 3. Ejecutar todo en una transacción
  return await db.transaction(async (tx) => {
    // 3.1. Insertar el registro padre
    const [ newRequestId ] = await tx
      .insert(memberRequest)
      .values(baseData)
      .$returningId();

    if (!newRequestId) {
      throw new Error("No se pudo obtener el ID de member_request");
    }

    // 3.2. Buscar el MemberType por name LIKE raw.memberTypeName
    const [ foundType ] = await tx
      .select()
      .from(memberType)
      .where(like(memberType.name, `%${raw.memberTypeName}%`));

    if (!foundType) {
      throw new Error(
        `No existe ningún MemberType con name LIKE "%${raw.memberTypeName}%"`
      );
    }
    // 3.3. Construir el payload de inclusión con los IDs correctos
    const inclusionPayload = {
      ...inclusionData,
      id: newRequestId.id,           // FK al padre
      newMemberType: foundType.id, // FK al member_type encontrado
      // newMemberBirthDate: new Date(newMemberBirthDate), // Eliminar o ajustar si es necesario
    };

    // 3.4. Insertar el hijo
    await tx.insert(memberInclusionRequest).values(inclusionPayload);

    // 4. (Opcional) Recuperar y devolver los objetos completos
    const [ createdRequest ] = await tx
      .select()
      .from(memberRequest)
      .where(eq(memberRequest.id, newRequestId.id));

    const [ createdInclusion ] = await tx
      .select()
      .from(memberInclusionRequest)
      .where(eq(memberInclusionRequest.id, newRequestId.id));

      return {
        request: createdRequest,
        inclusion: createdInclusion,
        memberType: foundType,
      };
  });
};

/**
 * DTO de entrada para una nueva solicitud de inclusión familiar.
 */
export const newFamiliarInclusionRequestSchema = z.object({
  documentType:    z.enum((documentType)), // Ajustar según enum `documentType`
  documentId:      z.string().min(1).max(50),
  birthDate:       z.coerce.date(),
  names:           z.string().min(1).max(50),
  lastnames:       z.string().min(1).max(50),
  memberTypeId:    z.number().int(),
  email:           z.string().email(),
  username:        z.string().min(1).max(100),
  password:        z.string().min(8).max(100),
  phone:           z.string().max(20).optional(),
  reason:          z.string().min(1).max(50),
});
export type NewFamiliarInclusionRequestDto = z.infer<typeof newFamiliarInclusionRequestSchema>;

/**
 * Crea una nueva solicitud de inclusión de familiar:
 * 1. Registra una cuenta (Auth + User) vía AuthService.register().
 * 2. Inserta un member_request con estado PENDING.
 * 3. Inserta un member_inclusion_request apuntando a ese member_request.id y al user.id recién creado.
 *
 * @param dto  Datos validados por Zod (véase arriba)
 * @returns    El ID del `memberRequest` recién creado.
 */
export async function newFamiliarInclusionRequest(
  dto: NewFamiliarInclusionRequestDto,
  sub: number,
): Promise<{ memberRequestId: number }> {
  // 1) Validamos el DTO
  const parsedDto = newFamiliarInclusionRequestSchema.parse(dto);
  
  // 2) Registramos la cuenta en Auth + User (fuera de la tx para aprovechar repositorios de AuthService)
  const authSvc = new AuthService();
  const { account, user } = await authSvc.register({
    auth: {
      email:    parsedDto.email,
      password: parsedDto.password,
      role:     "GUEST",
      username: parsedDto.username,
    },
    user: {
      name:              parsedDto.names,
      lastname:          parsedDto.lastnames,
      documentType:      parsedDto.documentType,
      documentID:        parsedDto.documentId,
      phoneNumber:       parsedDto.phone ?? "",
      birthDate:         parsedDto.birthDate,
      gender:            undefined,
      address:           "",
      profilePictureURL: undefined,
      //accountID:         account.id,
    },
  });

  // 3) Iniciamos la transacción para crear las solicitudes
  return await db.transaction(
    async (
      tx: MySqlTransaction<
        MySql2QueryResultHKT,
        MySql2PreparedQueryHKT,
        Record<string, never>,
        ExtractTablesWithRelations<Record<string, never>>
      >
    ) => {
      const solicitante = await getMemberByAuthId(sub);
      console.log("id usu memb: ", solicitante);
      // 3a) Insertar member_request
      const mrDto = {
        reason:         parsedDto.reason,
        submissionDate: new Date(),
        requestState:   requestState[0], // PENDING
        idRequestingMember:  solicitante.member.id,
      };
      const parsedMr = memberRequestInsertSchema.parse(mrDto);
      const [mrRec] = await tx.insert(memberRequest).values(parsedMr).$returningId();
      if (!mrRec) throw new Error("No se pudo crear MemberRequest");
      const memberRequestId = mrRec.id;

      // 3b) Verificar que el memberType existe
      const [existingMt] = await tx
        .select()
        .from(memberType)
        .where(eq(memberType.id, parsedDto.memberTypeId));
      if (!existingMt) {
        throw new Error("MemberType no encontrado");
      }

      // 3c) Insertar member_inclusion_request referenciando user.id
      const mirDto = {
        id:               memberRequestId,
        newMemberType:    parsedDto.memberTypeId,
        idUserReferenced: user.id,
      };
      const parsedMir = memberInclusionRequestInsertSchema.parse(mirDto);
      await tx.insert(memberInclusionRequest).values(parsedMir);

      return { memberRequestId };
    }
  );
}

// DTO para la nueva solicitud de exclusión
export const ExclusionDto = z.object({
  memberToExclude: z.number().int(),
  reasonToExclude: z.string().min(1).max(250),
});
export type ExclusionRequestDto = z.infer<typeof ExclusionDto>;

/**
 * Crea una nueva solicitud de exclusión de familiar:
 * 1) Inserta un member_request con estado PENDING y razón genérica.
 * 2) Inserta la fila en member_exclusion_request asociada a ese request.
 */
export async function excludeFamiliarRequest(
  dto: ExclusionRequestDto
): Promise<{ requestId: number }> {
  const parsed = ExclusionDto.parse(dto);
  return await db.transaction(async (tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>) => {
    // 1) Crear MemberRequest
    const [reqRow] = await tx
      .insert(memberRequest)
      .values({
        reason: "Solicitud de exclusión de familiar",
        submissionDate: new Date(),
        requestState: requestState[0], // PENDING
      })
      .$returningId();
    if (!reqRow) throw new Error("No se creó MemberRequest");

    const requestId = reqRow.id;

    // 2) Crear MemberExclusionRequest
    const exclusionDto = {
      id: requestId,
      memberToExclude: parsed.memberToExclude,
      reasonToExclude: parsed.reasonToExclude,
    };
    // Validar con Zod
    const parsedExcl = memberExclusionRequestInsertSchema.parse(exclusionDto);

    await tx.insert(memberExclusionRequest).values(parsedExcl);

    return { requestId };
  });
}

/**
 * Devuelve todas las solicitudes de inclusión familiar que haya generado el miembro
 * identificado por el auth ID (se infiere su member.id). Cada objeto incluye:
 *  - requestId
 *  - isForInclusion: siempre `true`
 *  - referencedFullName: nombre completo del usuario referenciado en la inclusión
 *  - submissionDate
 *  - requestState
 *  - memberTypeName (el tipo de miembro solicitado para la inclusión)
 */
export const listFamilyInclusionRequests = async (
  authId: number
): Promise<
  {
    requestId: number;
    isForInclusion: true;
    referencedFullName: string;
    submissionDate: Date | null;
    requestState: string | null;
    memberTypeName: string;
  }[]
> => {
  // 1) Obtengo el member.id del usuario que hizo login (authId)
  const memberRow = await getMemberByAuthId(authId);
  const requestingMemberId = memberRow.member.id;

  // 2) Consulto todas las member_request asociadas a ese member.id
  //    que tienen un registro en member_inclusion_request.
  const rows = await db
    .select({
      requestId:           memberRequest.id,
      submissionDate:      memberRequest.submissionDate,
      requestState:        memberRequest.requestState,
      referencedUserId:    memberInclusionRequest.idUserReferenced,
      referencedName:      user.name,
      referencedLastName:  user.lastname,
      memberTypeName:      memberType.name,
    })
    .from(memberRequest)
    .innerJoin(
      memberInclusionRequest,
      eq(memberRequest.id, memberInclusionRequest.id)
    )
    .innerJoin(user, eq(memberInclusionRequest.idUserReferenced, user.id))
    .innerJoin(memberType, eq(memberInclusionRequest.newMemberType, memberType.id))
    .where(eq(memberRequest.idRequestingMember, requestingMemberId))
    .orderBy(desc(memberRequest.submissionDate));

  // 3) Transformo cada fila al formato de salida
  return rows.map((r) => ({
    requestId:          r.requestId,
    isForInclusion:     true,
    referencedFullName: `${r.referencedName} ${r.referencedLastName}`,
    submissionDate:     r.submissionDate,
    requestState:       r.requestState,
    memberTypeName:     r.memberTypeName,
  }));
};
