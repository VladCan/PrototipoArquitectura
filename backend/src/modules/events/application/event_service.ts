// services/event_service.ts
import { db } from "../../../config";
import { events, eventsInsertSchema } from "../../../config/schema/events";
import { eq } from "drizzle-orm";

export const getAllEvents = () => db.select().from(events);

export const getEventById = (id: number) =>
  db
    .select()
    .from(events)
    .where(eq(events.id, id))
    .then((res) => res[0]);

export const createEvent = async (data: typeof eventsInsertSchema._input) => {
  // Convertir la fecha de string a Date
  const { date, ...rest } = data;
  const parsedData = {
    ...rest,
    date: new Date(date), // Convierte la fecha de string a Date
  };

  // Inserta el evento con los datos corregidos
  const insertId = await db
    .insert(events)
    .values(parsedData)
    .$returningId()
    .then((res) => res[0]);

  // Obtenemos el evento recién creado utilizando su ID
  if (!insertId?.id) {
    throw new Error("Failed to retrieve the inserted event ID.");
  }
  const [createdEvent] = await db
    .select()
    .from(events)
    .where(eq(events.id, insertId.id));
  return createdEvent;
};

export const updateEvent = async (
  id: number,
  data: Partial<typeof eventsInsertSchema._input>
) => {
  // Convertir la fecha de string a Date si está presente en los datos
  if (data.date) {
    date: data.date ? new Date(data.date) : undefined
  }
  await db
    .update(events)
    .set(data as { date?: Date }) // Asegura que 'date' sea del tipo correcto
    .where(eq(events.id, id)); // Devuelve el evento actualizado
    
  const updatedEvent = await db
    .select()
    .from(events)
    .where(eq(events.id, id));
  if (!updatedEvent.length) {
    throw new Error("Failed to update the event.");
  }

  return updatedEvent[0]; // Retorna el primer evento actualizado
};

export const deleteEvent = (id: number) =>
  db.delete(events).where(eq(events.id, id));
