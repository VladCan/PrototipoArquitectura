import { z } from "zod";
import { eventInsertSchema } from "../../../db/schema/Event"
import { createReservationSchema } from "./reservation"
export const createEventSchema = z.object({
  ...eventInsertSchema.omit({ id: true,reservationId: true}).shape, // Mantiene las otras reglas
  //reservationId: createReservationSchema, // Sobrescribe el campo date
  reservationId: z.number().int(), // Cambia a number para la validación de ID
  ticketPriceGuest: z.number().nonnegative(), // Asegura que sea un número positivo
  ticketPriceMember: z.number().nonnegative(), // Asegura que sea un número positivo
});
export type CreateEvent=z.infer<typeof createEventSchema>;