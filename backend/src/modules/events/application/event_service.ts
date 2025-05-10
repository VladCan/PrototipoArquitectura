// services/event_service.ts
import { db } from "../../../db";
import { event, eventInsertSchema } from "../../../db/schema/Event";
import { eq } from "drizzle-orm";
import { createEventSchema } from "../../events/domain/event";
import type { CreateEvent } from "../../events/domain/event";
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

export const createEvent = async (data: unknown) => {
  // Convertir la fecha de string a Date

  const parsedData = createEventSchema.parse(data);

  const convertedData = {
    ...parsedData,
    date: new Date(parsedData.date),
    startHour: new Date(parsedData.startHour),
    endHour: new Date(parsedData.endHour),
    ticketPriceMember: parsedData.ticketPriceMember.toString(),
    ticketPriceGuest: parsedData.ticketPriceGuest.toString(),
  };

  // Inserta el evento con los datos corregidos
  const insertId = await db
    .insert(event)
    .values(convertedData)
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

export const updateEvent = async (id: number,data: Partial<CreateEvent>) => {
  // Convertir la fecha de string a Date si está presente en los datos

  const parsedData = createEventSchema.parse(data);
  const convertedData = {
    ...parsedData,
    date: new Date(parsedData.date),
    startHour: new Date(parsedData.startHour),
    endHour: new Date(parsedData.endHour),
    ticketPriceMember: parsedData.ticketPriceMember.toString(),
    ticketPriceGuest: parsedData.ticketPriceGuest.toString(),
  };

  await db
    .update(event)
    .set(convertedData) // Asegura que 'date' sea del tipo correcto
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
