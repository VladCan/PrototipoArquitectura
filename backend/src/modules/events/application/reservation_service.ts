import { db } from "../../../db";
import { reservation} from "../../../db/schema/Reservation";
import { createReservationSchema} from "../../events/domain/reservation"
import type { CreateReservation } from "../../events/domain/reservation";
import { eq } from "drizzle-orm";


export const getAllReservations = () => db.select().from(reservation);

export const getReservationById = (id: number) =>
    db
      .select()
      .from(reservation)
      .where(eq(reservation.id, id))
      .then((res) => res[0]);
  
  export const createReservation = async (data: unknown) => {
    // Validar con Zod
    const parsedData = createReservationSchema.parse(data);
  
    // Insertar en la base de datos
    const insertId = await db
      .insert(reservation)
      .values(parsedData)
      .$returningId()
      .then((res) => res[0]);
  
    if (!insertId) {
      throw new Error("No se pudo obtener el ID de la reserva creada.");
    }
  
    const [createdReservation] = await db
      .select()
      .from(reservation)
      .where(eq(reservation.id, insertId.id));
  
    return createdReservation;
  };
export const updateReservation = async (
    id: number,
    data: Partial<CreateReservation>
  ) => {
    if (data.date) {
      data.date = new Date(data.date);
    }
  
    await db
      .update(reservation)
      .set(data as { date?: Date })
      .where(eq(reservation.id, id));
  
    const updated = await db
      .select()
      .from(reservation)
      .where(eq(reservation.id, id));
  
    if (!updated.length) {
      throw new Error("Reserva no encontrada para actualizar.");
    }
  
    return updated[0];
  };
  
  export const deleteReservation = (id: number) =>
    db.delete(reservation).where(eq(reservation.id, id));