// services/event_service.ts
import { db } from "../../../db";
import { reservation as reservationTable, reservationInsertSchema, reservation } from "../../../db/schema/Reservation";
import { eq } from "drizzle-orm";

export const getAllReservations = () => db.select().from(reservationTable);

export const getReservationById = (id: number) =>
  db
    .select()
    .from(reservationTable)
    .where(eq(reservationTable.id, id))
    .then((res) => res[0]);

export const createReservation = async (data: typeof reservationInsertSchema._input) => {
  const insertId = await db
    .insert(reservationTable)
    .values({
        ...data,
        date: new Date(data.date), // Convierte la fecha de string a Date
        startHour: new Date(data.startHour), // Convierte la fecha de string a Date
        endHour: new Date(data.endHour), // Convierte la fecha de string a Date
    })
    .$returningId()
    .then((res) => res[0]);

  if (!insertId?.id) {
    throw new Error("Failed to retrieve the inserted reservation ID.");
  }
  const [createdReservation] = await db
    .select()
    .from(reservationTable)
    .where(eq(reservationTable.id, insertId.id));
  return createdReservation;
};

export const updateReservation = async (
  id: number,
  data: Partial<typeof reservationInsertSchema._input>
) => {

  await db
    .update(reservationTable)
    .set(
    {
        ...data,
        date: data.date ? new Date(data.date) : undefined, // Convierte la fecha de string a Date
        startHour: data.startHour ? new Date(data.startHour) : undefined, // Convierte la fecha de string a Date
        endHour: data.endHour ? new Date(data.endHour) : undefined, // Convierte la fecha de string a Date
    }
    ) 
    .where(eq(reservationTable.id, id)); 
    
  const updatedReservation = await db
    .select()
    .from(reservationTable)
    .where(eq(reservationTable.id, id));
  if (!updatedReservation.length) {
    throw new Error("Failed to update the reservation.");
  }

  return updatedReservation[0]; 
};

export const deleteReservation = (id: number) =>
  db.delete(reservationTable).where(eq(reservationTable.id, id));
