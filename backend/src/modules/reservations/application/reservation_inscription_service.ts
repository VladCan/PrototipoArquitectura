// services/event_service.ts
import { db } from "../../../db";
import { reservationInscription as reservationInscriptionTable, reservationInscriptionInsertSchema } from "../../../db/schema/ReservationInscription";
import { inscriptionXUser as inscription_x_userTable } from "../../../db/schema/InscriptionXUser"
import { eq, inArray } from "drizzle-orm";

export const getAllReservationInscription = () => db.select().from(reservationInscriptionTable);


////////////////////////////////////////////////////////////////////////////////////////////

export const getReservationInscriptionByUserId = async (userId: number) => {
  const inscriptions = await db
    .select({ id: inscription_x_userTable.id })
    .from(inscription_x_userTable)
    .where(eq(inscription_x_userTable.userId, userId));

  const inscriptionIds = inscriptions.map((insc) => insc.id);

  if (inscriptionIds.length === 0) return [];

  const reservations = await db
    .select()
    .from(reservationInscriptionTable)
    .where(inArray(reservationInscriptionTable.inscriptionXUser, inscriptionIds));

  return reservations;
}

////////////////////////////////////////////////////////////////////////////////////////////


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
