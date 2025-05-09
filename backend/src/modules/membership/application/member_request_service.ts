// services/member_request_service.ts
import { db } from "../../../db";
import { membership, membershipInsertSchema } from "../../../db/schema/Membership";
import { memberRequest, memberRequestInsertSchema } from "../../../db/schema/MemberRequest";
import { memberInclusionRequest, memberInclusionRequestInsertSchema } from "../../../db/schema/MemberInclusionRequest";
import { memberExclusionRequest, memberExclusionRequestInsertSchema } from "../../../db/schema/MemberExclusionRequest";
import { memberType } from "../../../db/schema/MemberType";
import { requestState } from '../../../shared/enums/RequestState';

import { eq, like } from "drizzle-orm";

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
    const { newMemberBirthDate, ...rest } = inclusionData;
    // 3.3. Construir el payload de inclusión con los IDs correctos
    const inclusionPayload = {
      ...rest ,
      id: newRequestId.id,           // FK al padre
      newMemberType: foundType.id, // FK al member_type encontrado
      newMemberBirthDate: new Date(newMemberBirthDate),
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

// export const updateMembership = async (
//   id: number,
//   data: Partial<typeof membershipInsertSchema._input>
// ) => {
//   await db
//     .update(membership)
//     .set(data) 
//     .where(eq(membership.id, id)); 
    
//   const updatedMembership = await db
//     .select()
//     .from(membership)
//     .where(eq(membership.id, id));
//   if (!updatedMembership.length) {
//     throw new Error("Failed to update the event.");
//   }

//   return updatedMembership[0]; // Retorna la primer membresia actualizada
// };

// export const deleteMembership = (id: number) =>
//   db.delete(membership).where(eq(membership.id, id));
