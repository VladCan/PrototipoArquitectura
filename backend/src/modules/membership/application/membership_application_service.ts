// application/membership_application_service.ts
import { db } from "../../../db";
import { sql, desc, eq, like,not ,and, type ExtractTablesWithRelations, inArray,  } from "drizzle-orm";
import { user } from '../../../db/schema/User';
import { userInsertSchema } from "../../../db/schema/User";
import { memberInsertSchema } from "../../../db/schema/Member";
import { membershipState } from "../../../shared/enums/MembershipState";
import {formatMembershipCode, formatMemberSubCode} from "../../../shared/utils/formatMembershipCode";

import {
  memberRequest,
} from "../../../db/schema/MemberRequest";
import {
  memberInclusionRequest,
} from "../../../db/schema/MemberInclusionRequest";
import {
  recomendationMember,
} from "../../../db/schema/RecommendationMember";
import {
  membershipApplication,
} from "../../../db/schema/MembershipApplication";

import type {
  CreateMembershipApplicationDto,
} from "../dto/CreateMembershipApplicationDto";
import { requestState } from "../../../shared/enums/RequestState";
import { role } from "../../../shared/enums/Role";
import { memberType } from "../../../db/schema/MemberType";
import type { MySqlTransaction } from "drizzle-orm/mysql-core";
import type { MySql2QueryResultHKT, MySql2PreparedQueryHKT } from "drizzle-orm/mysql2";
import { member } from "../../../db/schema/Member";
import { membership, membershipInsertSchema } from "../../../db/schema/Membership";
import { membershipXMember, membershipXMemberInsertSchema } from "../../../db/schema/MembershipXMember";
import * as membership_application_repository from "../infrastructure//repositories/membership_application_repository";
import * as member_inclusion_request_repository from "../infrastructure//repositories/member_inclusion_request_repository";
import * as member_request_repository from "../infrastructure//repositories/member_request_repository";
import * as recommendation_member_repository from "../infrastructure//repositories/recommendation_member_repository";
import { auth } from "../../../db/schema/Auth";
import { AuthService } from "../../auth/application/AuthService";


/** Paso 1: crea un MemberRequest y devuelve su ID */
async function createMemberRequest(
  tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>,
  reason: string
): Promise<number> {
  const [id] = await tx
    .insert(memberRequest)
    .values({
      reason,
      submissionDate: new Date(),
      requestState: requestState[0], // PENDING por defecto
    })
    .$returningId();
  if (!id) throw new Error("No se creó MemberRequest");
  return id.id;
}

/** Paso 2: busca un MemberType por nombre (LIKE) y lo devuelve */
async function findMemberType(
  tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>,
  nameLike: string
) {
  const [mt] = await tx
    .select()
    .from(memberType)
    .where(like(memberType.name, `%${nameLike}%`));
  if (!mt) throw new Error(`No existe MemberType LIKE "${nameLike}"`);
  return mt;
}

/** Paso 3: inserta el MemberInclusionRequest asociado a un requestId */
async function addInclusion(
  tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>,
  requestId: number,
  inclusion: CreateMembershipApplicationDto["inclusion"],
  typeId: number
) {
  await tx.insert(memberInclusionRequest).values({
    id: requestId,
    newMemberType: typeId,
    ...inclusion,
  });
}

/** Paso 4: inserta una recomendación y devuelve su ID */
async function addRecommendation(
  tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>,
  rec: CreateMembershipApplicationDto["recommendation1"] | CreateMembershipApplicationDto["recommendation2"]
): Promise<number> {
  
  const possibleSubCode = rec.subCodeInserted;
  let memberId: number | null = null;

  console.log("possibleSubCode: " + possibleSubCode)
  if (possibleSubCode != null) {
    const [realMember] = await tx
      .select()
      .from(member)
      .where(eq(member.subCode, possibleSubCode));
    console.log("entré, los valores son: " + member.subCode + ", " + possibleSubCode)
    if (realMember) {
      memberId = realMember.id;
    }
  }

  const [id] = await tx
    .insert(recomendationMember)
    .values({
      subCodeInserted: rec.subCodeInserted,
      memberId,
      namesAndLastNamesInserted: rec.namesAndLastNamesInserted,
    })
    .$returningId();
  if (!id) throw new Error("No se creó RecommendationMember");
  return id.id;
}
type ApplicationMeta = {
  applicantJobInfo: string;
  accountID: number;
};
/** Paso 5: inserta el registro final en membershipApplication */
async function addApplicationRecord(
  tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>,
  requestId: number,
  partnerRequestId: number | null,
  rec1Id: number,
  rec2Id: number,
   meta: ApplicationMeta
) {
  await tx.insert(membershipApplication).values({
    id: requestId,
    idPosiblyPartner: partnerRequestId ?? undefined,
    applicantJobInfo: meta.applicantJobInfo,
    accountID: meta.accountID,
    idRecommendationMember1: rec1Id,
    idRecommendationMember2: rec2Id,
  });
}

/**
 * Función principal: orquesta los pasos anteriores dentro de una transacción
 */
export const createMembershipApplication = async (
  dto: CreateMembershipApplicationDto & { accountID: number }
) => {
  return await db.transaction(async (tx) => {
    // 1) Solicitud principal
    const mainReqId = await createMemberRequest(
      tx,
      "Nueva solicitud de membresía"
    );

    // 2) Buscamos el tipo TITULAR y añadimos la inclusión
    const titularType = await findMemberType(tx, "TITULAR");
    await addInclusion(tx, mainReqId, dto.inclusion, titularType.id);

    // 3) Partner (si aplica)
    let partnerReqId: number | null = null;
    if (dto.partnerInclusion) {
      partnerReqId = await createMemberRequest(
        tx,
        "Solicitud de cónyuge adjunta"
      );
      const spouseType = await findMemberType(tx, "CÓNYUGUE");
      await addInclusion(tx, partnerReqId, dto.partnerInclusion, spouseType.id);
      if(!dto.partnerPassword && false){
          throw new Error("La contraseña debe estar si se colocan datos del cónyugue");
      }else{
        


      }

    }

    // 4) Recomendaciones
    const rec1Id = await addRecommendation(tx, dto.recommendation1);
    const rec2Id = await addRecommendation(tx, dto.recommendation2);

    // 5) Registro final de la aplicación
    await addApplicationRecord(
      tx,
      mainReqId,
      partnerReqId,
      rec1Id,
      rec2Id,
      { applicantJobInfo: dto.applicantJobInfo, accountID: dto.accountID }
    );

    // 6) Recuperar y devolver sólo el id y estado
    const [app] = await tx
      .select({
        id: membershipApplication.id,
        idPosiblyPartner: membershipApplication.idPosiblyPartner,
        applicantJobInfo: membershipApplication.applicantJobInfo,
        accountID: membershipApplication.accountID,
        idRecommendationMember1:
          membershipApplication.idRecommendationMember1,
        idRecommendationMember2:
          membershipApplication.idRecommendationMember2,
      })
      .from(membershipApplication)
      .where(eq(membershipApplication.id, mainReqId));

    return app;
  });
};

export type MembershipRequestSummary = {
  id: number;
  applicantName: string;
  applicantLastName: string;
  submissionDate: Date | null;
  requestState: string | null;
  validRecommendations: number;
};

/**
 * Devuelve un resumen de las solicitudes de membresía, con:
 * - nombre y apellido del solicitante (de memberInclusionRequest)
 * - fecha de envío y estado (de memberRequest)
 * - cuántas de las dos recomendaciones tienen memberId no nulo
 * Ordenado por fecha de envío descendente.
 */
export const getMembershipApplications = async (): Promise<MembershipRequestSummary[]> => {
  return await db
    .select({
      id: memberRequest.id,
      applicantName: memberInclusionRequest.newMemberName,
      applicantLastName: memberInclusionRequest.newMemberLastName,
      submissionDate: memberRequest.submissionDate,
      requestState: memberRequest.requestState,
      // Subquery que suma dos CASEs para contar recomendaciones con memberId no nulo
      validRecommendations: sql<number>`
        (
          SELECT
            (CASE WHEN rm1.member_id IS NOT NULL THEN 1 ELSE 0 END) 
          + (CASE WHEN rm2.member_id IS NOT NULL THEN 1 ELSE 0 END)
          FROM membership_aplk AS ma
          LEFT JOIN rec_member AS rm1
            ON ma.idRecommendationMember1 = rm1.id
          LEFT JOIN rec_member AS rm2
            ON ma.idRecommendationMember2 = rm2.id
          WHERE ma.id = ${memberRequest.id}
        )
      `,
    })
    .from(memberRequest)
    // Unimos para extraer el nombre/apellido del solicitante
    .innerJoin(
      membershipApplication,
      eq(memberRequest.id, membershipApplication.id)
    )
    .innerJoin(
      memberInclusionRequest,
      eq(memberRequest.id, memberInclusionRequest.id)
    )
    .orderBy(desc(memberRequest.submissionDate));
};

export const getDetailedMembershipApplicationById = async (id: number) => {
  const app = await membership_application_repository.findById(id);
  if (!app) throw new Error("Solicitud no encontrada");

  const applicantInclusion = await member_inclusion_request_repository.findById(app.id);
  // const applicantAccount = await repo.findAccountById(app.accountID);
  const rec1 = await recommendation_member_repository.findById(app.idRecommendationMember1);
  const rec2 = await recommendation_member_repository.findById(app.idRecommendationMember2);
  const requestInfo = await member_request_repository.findById(app.id);

  let partnerInfo = null;
  if (app.idPosiblyPartner) {
    const partnerInclusion = await member_inclusion_request_repository.findById(app.idPosiblyPartner);
    const partnerRequest = await member_request_repository.findById(app.idPosiblyPartner);
    const fullnameString = partnerInclusion?.newMemberName.concat(" ").concat(partnerInclusion?.newMemberLastName) ;
    partnerInfo = {
      documentType: partnerInclusion?.newMemberDocumentType,
      documentId: partnerInclusion?.newMemberDocumentId,
      fullName:  fullnameString,
      birthDate: partnerInclusion?.newMemberBirthDate,
      email: partnerInclusion?.newMemberEmail,
      phone: partnerInclusion?.newMemberPhone,
      address: partnerInclusion?.newMemberAddress,
     // requestDate: partnerRequest?.submissionDate
    };
  }

  return {
    applicationId: app.id,
    requestDate: requestInfo?.submissionDate,

    applicant: {
      documentType: applicantInclusion?.newMemberDocumentType,
      documentId: applicantInclusion?.newMemberDocumentId,
      fullName: applicantInclusion?.newMemberName.concat(" ").concat( applicantInclusion?.newMemberName) ,
      birthDate: applicantInclusion?.newMemberBirthDate,
    },
    contact: {
      email: applicantInclusion?.newMemberEmail,
      phone: applicantInclusion?.newMemberPhone,
      address: applicantInclusion?.newMemberAddress,
    },
    jobInfo: app.applicantJobInfo,

    recommendations: [
      {
        subCodeInserted: rec1?.subCodeInserted,
        namesAndLastNamesInserted: rec1?.namesAndLastNamesInserted,
      },
      {
        subCodeInserted: rec2?.subCodeInserted,
        namesAndLastNamesInserted: rec2?.namesAndLastNamesInserted,
      },
    ],

    partner: partnerInfo,
  };
};

/** Inserta un nuevo usuario basado en datos de inclusión */
async function insertUserFromInclusion(
  tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>,
  inc: {
    newMemberName: string;
    newMemberLastName: string;
    newMemberDocumentType: string;
    newMemberDocumentId: string;
    newMemberPhone: string;
    newMemberBirthDate: Date;
    newMemberAddress: string;
    newMemberEmail: string;
  },
  accountID: number
): Promise<number> {
  // Construimos y validamos el DTO de usuario
  const dto = {
    name:            inc.newMemberName,
    lastname:        inc.newMemberLastName,
    documentType:    inc.newMemberDocumentType,
    documentID:      inc.newMemberDocumentId,
    phoneNumber:     inc.newMemberPhone,
    birthDate:       inc.newMemberBirthDate,
    gender:          undefined,
    address:         inc.newMemberAddress,
    profilePictureURL: undefined,
    accountID,
  };
  const parsed = userInsertSchema.parse(dto);
  // Insertamos
  const [newId] = await tx.insert(user).values(parsed).$returningId();
  if (!newId) throw new Error("No se creó el usuario");
  return newId.id;
}
/** Inserta un nuevo miembro con el userId y tipo */
async function insertMemberFromUser(
  tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>,
  userId: number,
  memberTypeId: number,
   membershipCode: string,
  memberIndex: number 
): Promise<void> {
  const subCode = formatMemberSubCode(membershipCode, memberIndex);
  const dto = {
    id: userId,
    subCode,
    isActive: true,
    memberTypeId,
  };
  const parsed = memberInsertSchema.parse(dto);
  const { isActive,id, ...rest } = parsed;
  const insertPayload = {
     id,
    ...rest,
    // si no viene, asumimos 'true' o 'false' según tu lógica de negocio
    isActive: isActive ?? false,
  };
  await tx.insert(member).values(insertPayload);
}

/** Paso C: crea un registro de membership y lo devuelve */
async function createMembershipRecord(
  tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>,
): Promise<{ membershipId: number; code: string }> {
  //const code = await generateUniqueMembershipCode(tx);
  const dto = { code:"AAAAAAAAA", state: membershipState[3] /* PRE_ADMITTED, para que vea que aun debe pagar */ };
  const parsed = membershipInsertSchema.parse(dto);
  const [newId] = await tx.insert(membership).values(parsed).$returningId();

  if (!newId) throw new Error("No se creó la membresía");
  // 2) Formatear el código con el ID real
  const code = formatMembershipCode(newId.id);

  // 3) Actualizar el registro con el código final
  await tx
    .update(membership)
    .set({ code })
    .where(eq(membership.id, newId.id));
    
  return { membershipId: newId.id, code };
}
/** Paso D: vincula member y membership en membership_x_member */
async function assignMembershipToMember(
  tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>,
  memberId: number,
  membershipId: number
): Promise<void> {
  const dto = {
    memberId,
    membershipId,
    startDate: new Date(),
    endDate: undefined,
    reasonToEnd: undefined,
  };
  const parsed = membershipXMemberInsertSchema.parse(dto);
  await tx.insert(membershipXMember).values(parsed);
}
/**
 * Aprueba una MembershipApplication:
 * - Actualiza estado de member_request (padre y partner si existe)
 * - Inserta usuario(s) basados en inclusionRequest
 * - Crea member(s) para esos usuarios
 */
export const approveMembershipApplication = async (
  applicationId: number
) => {
  return await db.transaction(async (tx) => {
    // 1) Obtener aplicación
    const [app] = await tx
      .select()
      .from(membershipApplication)
      .where(eq(membershipApplication.id, applicationId));
    if (!app) throw new Error("Application no encontrada");

    const { id: reqId, idPosiblyPartner, accountID } = app;

    // 2) Obtener inclusiones
    const [incMain] = await tx
      .select()
      .from(memberInclusionRequest)
      .where(eq(memberInclusionRequest.id, reqId));
    if (!incMain) throw new Error("Inclusion principal no encontrada");

    let incPartner;
    if (idPosiblyPartner) {
      const row = await tx
        .select()
        .from(memberInclusionRequest)
        .where(eq(memberInclusionRequest.id, idPosiblyPartner));
      incPartner = row[0];
      if (!incPartner) throw new Error("Inclusion partner no encontrada");
    }

// Actualizar estado(s) a APPROVED (índice 2)
    await tx
      .update(memberRequest)
      .set({ requestState: requestState[2] }) // APPROVED
      .where(eq(memberRequest.id, reqId));
    if (idPosiblyPartner) {
      await tx
        .update(memberRequest)
        .set({ requestState: requestState[2] })
        .where(eq(memberRequest.id, idPosiblyPartner));
    }

    // Crear membership y asignar a miembros
    const { membershipId, code: membershipCode } = await createMembershipRecord(tx);
     //cambiar al auth a MEMBER oficialmente
    await tx
      .update(auth)
      .set({ role: role[1] })
      .where(eq(auth.id, accountID));
      
   // Crear usuarios y miembros
    const userIdMain = await insertUserFromInclusion(tx, incMain, accountID);
    await insertMemberFromUser(tx, userIdMain, incMain.newMemberType, membershipCode, 1);
     await assignMembershipToMember(tx, userIdMain, membershipId);
    
     let userIdPartner: number | null = null;
    if (incPartner) {
      userIdPartner = await insertUserFromInclusion(tx, incPartner, accountID);
      await insertMemberFromUser(tx, userIdPartner, incPartner.newMemberType, membershipCode, 2);
     await assignMembershipToMember(tx, userIdPartner, membershipId);
    }


    return { applicationId, membershipId };
  });
};



/** Paso A: actualiza una MemberRequest a REJECTED */
async function markRequestRejected(
  tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, Record<string, never>, ExtractTablesWithRelations<Record<string, never>>>,
  requestId: number
): Promise<void> {
  await tx
    .update(memberRequest)
    .set({ requestState: requestState[1] /* REJECTED */ })
    .where(eq(memberRequest.id, requestId));
}

/**
 * Rechaza una MembershipApplication:
 * - Marca la solicitud principal y, si existe, la del cónyuge, como REJECTED
 */
export const rejectMembershipApplication = async (
  applicationId: number
): Promise<{ applicationId: number }> => {
  return await db.transaction(async (tx) => {
    // 1) Leer la aplicación
    const [app] = await tx
      .select()
      .from(membershipApplication)
      .where(eq(membershipApplication.id, applicationId));
    if (!app) throw new Error("Application no encontrada");

    const { id: reqId, idPosiblyPartner } = app;

    // 2) Rechazar la solicitud principal
    await markRequestRejected(tx, reqId);

    // 3) Rechazar la del cónyuge si existe
    if (idPosiblyPartner) {
      await markRequestRejected(tx, idPosiblyPartner);
    }

    return { applicationId };
  });
};

/**
 * Verifica si el usuario con accountID tiene alguna solicitud de membresía
 * con al menos una inclusión NO rechazada.
 *
 * - Si no hay aplicaciones, devuelve false.
 * - Para cada aplicación existente, toma sus `id` y `idPosiblyPartner`,
 *   y comprueba en memberRequest si alguno está EN PENDING o APPROVED.
 * - Si encuentra al menos uno en estado distinto de REJECTED, devuelve true.
 * - Si todos están REJECTED, devuelve false.
 */
export const hasExistingMembershipApplication = async (
  accountID: number
): Promise<boolean> => {
  // 1) Traer todas las aplicaciones de este usuario
  const apps = await db
    .select({
      reqId:       membershipApplication.id,
      partnerReqId: membershipApplication.idPosiblyPartner,
    })
    .from(membershipApplication)
    .where(eq(membershipApplication.accountID, accountID));

  if (apps.length === 0) {
    // No existen aplicaciones
    return false;
  }

  // 2) Recopilar todos los IDs de memberRequest a verificar
  const requestIds = apps.flatMap((app) =>
    [app.reqId, app.partnerReqId].filter((id): id is number => typeof id === "number")
  );
  if (requestIds.length === 0) {
    // Aplicaciones sin inclusiones (improbable)
    return false;
  }

  // 3) Buscar si hay al menos un memberRequest cuyo estado NO sea REJECTED
  const [openReq] = await db
    .select({ id: memberRequest.id })
    .from(memberRequest)
    .where(
      and(
        inArray(memberRequest.id, requestIds),
        not( eq(memberRequest.requestState, "REJECTED") )
      )
    )
    .limit(1);

  // Si existe openReq, hay una inclusión pendiente o aprobada
  return !!openReq;
};




