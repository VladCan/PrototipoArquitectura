import { db } from "../../../db";

import { eq, desc, and, like, sql } from "drizzle-orm";
import type { SendSuspensionRequestDto } from "../dto/SendSuspensionRequestDto";
import { requestState } from "../../../shared/enums/RequestState";
import { membershipChangeType } from "../../../shared/enums/MembershipChangeType";
import { membershipChangeRequest, membershipChangeRequestInsertSchema } from "../../../db/schema/MembershipChangeRequest";
import type { SendDisaffiliationRequestDto } from "../dto/SendDisaffiliationRequestDto";
import { membershipXMember } from "../../../db/schema/MembershipXMember";
import type { ManagerChangeRequestDto } from "../dto/ManagerChangeRequestDTO";
import type { ChangeRequestDetail } from "../dto/ChangeRequestDetail";
import { user } from "../../../db/schema/User";
import { member } from "../../../db/schema/Member";
import { memberType } from "../../../db/schema/MemberType";
import { membership } from "../../../db/schema/Membership";
import type { MemberChangeRequestInfo } from "../dto/MemberChangeRequestInfo";




/**
 * Permite a un miembro (titular o cónyuge) solicitar la suspensión de su membresía.
 * Inserta un registro en la tabla membershipChangeRequest con:
 * - requestState = PENDING
 * - type         = SUSPENSION
 * - madeByAMember = true
 * - submissionDate = ahora
 * - memberReason  = opcional
 * - changeStartDate, changeEndDate = según dto
 *
 * @param dto   Datos de la solicitud (motivo opcional, fecha inicio, fecha fin opcional)
 * @returns     El registro creado (incluye su id)
 */
export const sendSuspensionRequestByMember = async (
  dto: SendSuspensionRequestDto
) => {
  // 1) Preparamos los datos para insertar
  const now = new Date();
  const toInsert = {
    membership: dto.membership,
    requestState:    requestState[0],
    type:            membershipChangeType[0],
    madeByAMember:   true,
    memberReason:    dto.memberReason,
    submissionDate:  now,
    resolutionDate:  undefined,
    managerNotes:    undefined,
    changeStartDate: dto.changeStartDate,
    changeEndDate:   dto.changeEndDate,
  };

  // 2) Validamos con Zod
  const parsed = membershipChangeRequestInsertSchema.parse(toInsert);

  // 3) Insertamos y devolvemos el registro recién creado
  const [newId] = await db
    .insert(membershipChangeRequest)
    .values(parsed)
    .$returningId();

  if (!newId) {
    throw new Error("No se pudo crear la solicitud de suspensión");
  }

  // 4) Obtenemos y retornamos el registro completo
  const [created] = await db
    .select()
    .from(membershipChangeRequest)
    .where(eq(membershipChangeRequest.id, newId.id));

  return created;
};

/**
 * Envía una solicitud de desafiliación de membresía hecha por un miembro.
 * Inserta un registro en membershipChangeRequest con:
 * - requestState  = PENDING (0)
 * - type          = DISAFFILIATION (1)
 * - madeByAMember = true
 * - memberReason  = opcional
 * - submissionDate = ahora
 * - changeStartDate = dto.changeStartDate
 */
export const sendDisaffiliationRequestByMember = async (
  dto: SendDisaffiliationRequestDto
) => {
  const now = new Date();
  const toInsert = {
    membership: dto.membership,
    requestState:    requestState[0],                // 0
    type:            membershipChangeType[1], // 1
    madeByAMember:   true,
    memberReason:    dto.memberReason,
    submissionDate:  now,
    resolutionDate:  undefined,
    managerNotes:    undefined,
    changeStartDate: dto.changeStartDate,
    changeEndDate:   undefined,
  };

  // Validación Zod
  const parsed = membershipChangeRequestInsertSchema.parse(toInsert);

  // Insertar
  const [newId] = await db
    .insert(membershipChangeRequest)
    .values(parsed)
    .$returningId();

  if (!newId) {
    throw new Error("No se pudo crear la solicitud de desafiliación");
  }

  // Recuperar el registro recién creado
  const [created] = await db
    .select()
    .from(membershipChangeRequest)
    .where(eq(membershipChangeRequest.id, newId.id));

  return created;
};


export const getAllChangeRequests = async () => {
  return await db
    .select()
    .from(membershipChangeRequest)
    .orderBy(desc(membershipChangeRequest.submissionDate));
};

/**
 * Devuelve todas las Change Requests hechas por miembros (madeByAMember = true)
 * con información útil para el frontend:
 * - Código de la membresía
 * - SubCode y nombre completo del titular
 * - Razón dada por el miembro
 * - Campos del registro de solicitud
 */
export const getMemberChangeRequests = async (): Promise<MemberChangeRequestInfo[]> => {
  return await db
    .select({
      requestId:       membershipChangeRequest.id,
      membershipCode:  membership.code,
      membershipId:    membership.id,
      titularSubCode:  member.subCode,
      titularFullName: sql<string>`CONCAT(${user.name}, ' ', ${user.lastname})`,
      memberReason:    membershipChangeRequest.memberReason,
      requestState:    membershipChangeRequest.requestState,
      type:            membershipChangeRequest.type,
      madeByAMember:   membershipChangeRequest.madeByAMember,
      submissionDate:  membershipChangeRequest.submissionDate,
      changeStartDate: membershipChangeRequest.changeStartDate,
      changeEndDate:   membershipChangeRequest.changeEndDate,
      resolutionDate:  membershipChangeRequest.resolutionDate,
      managerNotes:    membershipChangeRequest.managerNotes,
    })
    .from(membershipChangeRequest)
    .where(eq(membershipChangeRequest.madeByAMember, true))
    .innerJoin(membership, eq(membership.id, membershipChangeRequest.membership))
    .innerJoin(membershipXMember, eq(membershipXMember.membershipId, membership.id))
    .innerJoin(member, eq(member.id, membershipXMember.memberId))
    .innerJoin(memberType, and(
      eq(memberType.id, member.memberTypeId),
      sql`${memberType.name} LIKE '%TITULAR%'`
    ))
    .innerJoin(user, eq(user.id, member.id))
    .orderBy(sql`membership_change_request.submissionDate DESC`);
};

export const getChangeRequestDetailById = async (
  requestId: number
): Promise<ChangeRequestDetail> => {
  // 1) Leer la solicitud de cambio
  const [req] = await db
    .select({
      membershipId: membershipChangeRequest.membership,
      memberReason: membershipChangeRequest.memberReason,
      changeStartDate: membershipChangeRequest.changeStartDate,
      changeEndDate: membershipChangeRequest.changeEndDate,
    })
    .from(membershipChangeRequest)
    .where(eq(membershipChangeRequest.id, requestId));
  if (!req) throw new Error("ChangeRequest no encontrada");

  const { membershipId, memberReason, changeStartDate, changeEndDate } = req;

  // 2) Leer la membership (código y estado)
  const [memb] = await db
    .select({
      code: membership.code,
      state: membership.state,
    })
    .from(membership)
    .where(eq(membership.id, membershipId));
  if (!memb) throw new Error("Membresía asociada no encontrada");

  // 3) Encontrar al miembro de tipo "TITULAR" en esa membresía
  const [titular] = await db
    .select({
      name: user.name,
      lastname: user.lastname,
    })
    .from(membershipXMember)
    .innerJoin(member, eq(member.id, membershipXMember.memberId))
    .innerJoin(memberType, eq(memberType.id, member.memberTypeId))
    .innerJoin(user, eq(user.id, member.id))
    .where(
    and(
      eq(membershipXMember.membershipId, membershipId),
      like(memberType.name, `%TITULAR%`),
    )
  )

    .limit(1);
  if (!titular) throw new Error("Titular de la membresía no encontrado");

  return {
    membershipCode:   memb.code,
    membershipState:  memb.state,
    titularName:     `${titular.name} `,
    titularLastName:      `${titular.lastname}`,
    memberReason,
    changeStartDate,
    changeEndDate,
  };
};

/** Aprueba una solicitud y, si toca, finaliza la membresía */
export const approveChangeRequest = async (requestId: number,  managerNotes?: string) => {
  return db.transaction(async (tx) => {
    const [req] = await tx
      .select()
      .from(membershipChangeRequest)
      .where(eq(membershipChangeRequest.id, requestId));
    if (!req) throw new Error("ChangeRequest no encontrada");

    const now = new Date();
    await tx
      .update(membershipChangeRequest)
      .set({
        requestState:   requestState[2],
        resolutionDate: now,
        managerNotes,
      })
      .where(eq(membershipChangeRequest.id, requestId));

    // Si la suspensión/anulación ya comienza hoy o antes, finalizamos la membresía
    if (req.changeStartDate <= now) {
      await tx
        .update(membershipXMember)
        .set({
          endDate:     req.changeStartDate,
          reasonToEnd: req.type,
        })
        .where(eq(membershipXMember.membershipId, req.membership));
    }

    return { requestId };
  });
};

/** Rechaza una solicitud */
export const rejectChangeRequest = async (requestId: number,managerNotes?: string) => {
  return db.transaction(async (tx) => {
    const [req] = await tx
      .select()
      .from(membershipChangeRequest)
      .where(eq(membershipChangeRequest.id, requestId));
    if (!req) throw new Error("ChangeRequest no encontrada");

    const now = new Date();
    await tx
      .update(membershipChangeRequest)
      .set({
        requestState:   requestState[1],
        resolutionDate: now,
         managerNotes,    
      })
      .where(eq(membershipChangeRequest.id, requestId));

    return { requestId };
  });
};

/**
 * Crea una solicitud de cambio de membresía en estado APPROVED,
 * con submissionDate y resolutionDate a ahora, y madeByAMember = false.
 */
export const createAndApproveChangeRequestByManager = async (
  dto: ManagerChangeRequestDto
) => {
  const now = new Date();
  const toInsert = {
    membership:      dto.membership,
    requestState:    requestState[2],
    type:            dto.type,
    madeByAMember:   false,
    memberReason:    undefined,
    submissionDate:  now,
    resolutionDate:  now,
    managerNotes:    dto.managerNotes,
    changeStartDate: dto.changeStartDate,
    changeEndDate:   dto.changeEndDate,
  };
  // Validar y insertar
  const parsed = membershipChangeRequestInsertSchema.parse(toInsert);
  const [newId] = await db.insert(membershipChangeRequest).values(parsed).$returningId();
  if (!newId) throw new Error("No se creó la solicitud de cambio");
  // Devolver el registro completo
  const [created] = await db
    .select()
    .from(membershipChangeRequest)
    .where(eq(membershipChangeRequest.id, newId.id));
  return created;
};