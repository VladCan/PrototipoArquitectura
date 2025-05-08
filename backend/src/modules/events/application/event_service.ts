// services/event_service.ts
import { db } from "../../../db";
import { event, eventInsertSchema } from "../../../db/schema/Event";
import { eq } from "drizzle-orm";

export const getAllEvents = () => db.select().from(event);

export const getAllEventsMember = () => db.select(
{
  id: event.id,
  name: event.name,
  date: event.date,
  startHour: event.startHour,
  endHour: event.endHour,
  allowOutsiders: event.allowOutsiders,
}

).from(event);

export const getEventById = (id: number) =>
  db
    .select()
    .from(event)
    .where(eq(event.id, id))
    .then((res) => res[0]);

export const createEvent = async (data: typeof eventInsertSchema._input) => {
  // Convertir la fecha de string a Date
  const { date, ...rest } = data;
  const parsedData = {
    ...rest,
    date: new Date(date), // Convierte la fecha de string a Date
    ticketPriceMember: String(rest.ticketPriceMember), // Convierte ticketPrice a string
    ticketPriceGuest: String(rest.ticketPriceGuest), // Convierte ticketPrice a string
  };

  // Inserta el evento con los datos corregidos
  const insertId = await db
    .insert(event)
    .values(parsedData)
    .$returningId()
    .then((res) => res[0]);

  // Obtenemos el evento recién creado utilizando su ID
  if (!insertId?.id) {
    throw new Error("Failed to retrieve the inserted event ID.");
  }
  const [createdEvent] = await db
    .select()
    .from(event)
    .where(eq(event.id, insertId.id));
  return createdEvent;
};

export const updateEvent = async (
  id: number,
  data: Partial<typeof eventInsertSchema._input>
) => {
  // Convertir la fecha de string a Date si está presente en los datos
  if (data.date) {
    date: data.date ? new Date(data.date) : undefined
  }
  await db
    .update(event)
    .set(data as { date?: Date }) // Asegura que 'date' sea del tipo correcto
    .where(eq(event.id, id)); // Devuelve el evento actualizado
    
  const updatedEvent = await db
    .select()
    .from(event)
    .where(eq(event.id, id));
  if (!updatedEvent.length) {
    throw new Error("Failed to update the event.");
  }

  return updatedEvent[0]; // Retorna el primer evento actualizado
};

export const deleteEventInscription = (id: number) =>
  db.delete(event).where(eq(event.id, id));
