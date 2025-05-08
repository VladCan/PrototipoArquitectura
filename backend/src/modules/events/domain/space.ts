import { z } from "zod";
import { spaceInsertSchema } from "../../../db/schema/Space"
import { createReservationSchema } from "./reservation"
export const createSpaceSchema = z.object({
  ...spaceInsertSchema.omit({ id: true, reservationId: true}).shape, // Mantiene las otras reglas
  reservationId: createReservationSchema, // Sobrescribe el campo date
});
export type CreateSpace=z.infer<typeof createSpaceSchema>;