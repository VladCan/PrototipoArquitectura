// services/event_service.ts
import { db } from "../../../db";
import { eventInscription as eventInscriptionTable, eventInscriptionInsertSchema } from "../../../db/schema/EventInscription";
import { eq } from "drizzle-orm";

export const getAllEventInscription = () => db.select().from(eventInscriptionTable);

export const getEventInscriptionById = (id: number) =>
  db
    .select()
    .from(eventInscriptionTable)
    .where(eq(eventInscriptionTable.id, id))
    .then((res) => res[0]);

export const createEventInscription = async (data: typeof eventInscriptionInsertSchema._input) => {

  // Inserta el evento con los datos corregidos
  const insertId = await db
    .insert(eventInscriptionTable)
    .values({
      ...data,
    })
    .$returningId()
    .then((res) => res[0]);

  // Obtenemos el evento recién creado utilizando su ID
  if (!insertId?.id) {
    throw new Error("Failed to retrieve the inserted event inscription ID.");
  }
  const [createdEventInscription] = await db
    .select()
    .from(eventInscriptionTable)
    .where(eq(eventInscriptionTable.id, insertId.id));
  return createdEventInscription;
};

export const updateEventInscription = async (
  id: number,
  data: Partial<typeof eventInscriptionInsertSchema._input>
) => {
  
  await db
    .update(eventInscriptionTable)
    .set({
      ...data,
    }) // Asegura que 'date' sea del tipo correcto
    .where(eq(eventInscriptionTable.id, id));
    
  const updatedEventInscription = await db
    .select()
    .from(eventInscriptionTable)
    .where(eq(eventInscriptionTable.id, id));
  if (!updatedEventInscription.length) {
    throw new Error("Failed to update the event inscription.");
  }

  return updatedEventInscription[0]; 
};

export const deleteEvent = (id: number) =>
  db.delete(eventInscriptionTable).where(eq(eventInscriptionTable.id, id));
