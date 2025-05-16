import { z } from "zod";
import { reservationInsertSchema } from "../../../db/schema/Reservation"

export const createReservationSchema = z.object({
  ...reservationInsertSchema.omit({ id: true}).shape, // Mantiene las otras reglas
});
export type CreateReservation=z.infer<typeof createReservationSchema>;