import { z } from "zod";
import { eventInsertSchema } from "../../../db/schema/Event"
import { createReservationSchema } from "./reservation"
export const createEventSchema = z.object({
  ...eventInsertSchema.omit({ id: true,reservationId: true}).shape, // Mantiene las otras reglas
  reservationId: createReservationSchema, // Sobrescribe el campo date
});
export type CreateEvent=z.infer<typeof createEventSchema>;