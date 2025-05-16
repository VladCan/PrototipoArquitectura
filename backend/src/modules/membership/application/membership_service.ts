// application/membership_service.ts
import { db } from "../../../db";
import { membership, membershipInsertSchema } from "../../../db/schema/Membership";
import { and, eq, desc, like } from "drizzle-orm";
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

export const getAllMemberships = () => db.select().from(membership);

//work in progress export const getAllMembershipsPerMember = (idMember) => db.select().from(membership).where(eq(membership.id, idMember));

export const getMembershipById = (id: number) =>
  db
    .select()
    .from(membership)
    .where(eq(membership.id, id))
    .then((res) => res[0]);

export const createMembership = async (data: typeof membershipInsertSchema._input) => {

//   const insertPayload = {
//     ...data,
//     //damos explícitamente el estado activo
//     code: String(data.code),
    
//     id: undefined, //????
//   };

  const insertId = await db
  .insert(membership)
  .values(data)
  .$returningId()
  .then((res) => res[0]);

  // Obtenemos el evento recién creado utilizando su ID
  if (!insertId?.id) {
    throw new Error("Failed to retrieve the inserted event ID.");
  }
  const [createdEvent] = await db
    .select()
    .from(membership)
    .where(eq(membership.id, insertId.id));
  return createdEvent;
};

export const updateMembership = async (
  id: number,
  data: Partial<typeof membershipInsertSchema._input>
) => {
  await db
    .update(membership)
    .set(data) 
    .where(eq(membership.id, id)); 
    
  const updatedMembership = await db
    .select()
    .from(membership)
    .where(eq(membership.id, id));
  if (!updatedMembership.length) {
    throw new Error("Failed to update the event.");
  }

  return updatedMembership[0]; // Retorna la primer membresia actualizada
};

export const deleteMembership = (id: number) =>
  db.delete(membership).where(eq(membership.id, id));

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
export const approveChangeRequest = async (requestId: number) => {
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
export const rejectChangeRequest = async (requestId: number) => {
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


