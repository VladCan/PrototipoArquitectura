// application/membership_service.ts
import { db } from "../../../db";
import { membership, membershipInsertSchema } from "../../../db/schema/Membership";
import { and, eq, desc, like } from "drizzle-orm";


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



