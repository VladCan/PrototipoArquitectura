// services/event_service.ts
import { db } from "../../../db";
import { reservationInscription as reservationInscriptionTable, reservationInscriptionInsertSchema } from "../../../db/schema/ReservationInscription";
import { eq } from "drizzle-orm";

export const getAllReservationInscription = () => db.select().from(reservationInscriptionTable);

export const getReservationInscriptionById = (id: number) =>
  db
    .select()
    .from(reservationInscriptionTable)
    .where(eq(reservationInscriptionTable.id, id))
    .then((res) => res[0]);

export const createReservationInscription = async (data: typeof reservationInscriptionInsertSchema._input) => {
  const insertId = await db
    .insert(reservationInscriptionTable)
    .values({
        ...data,
    })
    .$returningId()
    .then((res) => res[0]);

  if (!insertId?.id) {
    throw new Error("Failed to retrieve the inserted reservation inscription ID.");
  }
  const [createdReservationInscription] = await db
    .select()
    .from(reservationInscriptionTable)
    .where(eq(reservationInscriptionTable.id, insertId.id));
  return createdReservationInscription;
};

export const updateReservationInscription = async (
  id: number,
  data: Partial<typeof reservationInscriptionInsertSchema._input>
) => {

  await db
    .update(reservationInscriptionTable)
    .set(
    {
        ...data,
    }
    ) 
    .where(eq(reservationInscriptionTable.id, id)); 
    
  const updatedReservationInscription = await db
    .select()
    .from(reservationInscriptionTable)
    .where(eq(reservationInscriptionTable.id, id));
  if (!updatedReservationInscription.length) {
    throw new Error("Failed to update the reservation inscription.");
  }

  return updatedReservationInscription[0]; 
};

export const deleteReservationInscription = (id: number) =>
  db.delete(reservationInscriptionTable).where(eq(reservationInscriptionTable.id, id));
