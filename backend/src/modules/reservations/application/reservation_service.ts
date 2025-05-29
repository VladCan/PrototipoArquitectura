// services/event_service.ts
import { db } from "../../../db";
import { reservation as reservationTable, reservationInsertSchema, reservation } from "../../../db/schema/Reservation";
import { eq, and } from "drizzle-orm";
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



export const createReservationWithTransaction = async (
  data: typeof reservationInsertSchema._input,
  client: any // puedes tiparlo mejor si sabes que es un `Transaction`
) => {
  return await db.transaction(async (tx) => {
    // ⚠️ Verificar si ya existe una reserva igual en esa fecha/hora y espacio
    const existing = await tx
      .select()
      .from(reservationTable)
      .where(
        and(
          eq(reservationTable.date, new Date(data.date)),
          eq(reservationTable.startHour, new Date(`${data.date}T${data.startHour}`)),
          eq(reservationTable.endHour, new Date(`${data.date}T${data.endHour}`)),
          eq(reservationTable.spaceId, data.spaceId) // Ajusta si tu campo se llama distinto
        )
      );

    if (existing.length > 0) {
      throw new Error(
        `Reservation conflict: ${data.date} ${data.startHour}-${data.endHour} in space ${data.spaceId}`
      );
    }

    // ✅ Insertar si no hay conflicto
    const insertId = await tx
      .insert(reservationTable)
      .values({
        ...data,
        date: new Date(data.date),
        startHour: new Date(`${data.date}T${data.startHour}`),
        endHour: new Date(`${data.date}T${data.endHour}`),
      })
      .$returningId()
      .then((res) => res[0]);

    if (!insertId?.id) {
      throw new Error("Failed to retrieve the inserted reservation ID.");
    }

    const [createdReservation] = await tx
      .select()
      .from(reservationTable)
      .where(eq(reservationTable.id, insertId.id));

    return createdReservation;
  });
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
