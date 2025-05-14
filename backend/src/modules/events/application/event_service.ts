// services/event_service.ts
import { db } from "../../../db";
import { event, eventInsertSchema } from "../../../db/schema/Event";
import { eq,and,asc,desc, gte, lte } from "drizzle-orm";
import { createEventSchema,querySchemaEvents } from "../../events/domain/event";
import type { CreateEvent ,EventFilter} from "../../events/domain/event";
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



export const getFilteredPaginated = async (filter: EventFilter) => {

  const {
    page,
    size,
    orden,
    isActive,
    startDate,
    endDate,
    startHour,
    endHour,
    allowOutsiders,
  } = filter;

  // Validar con zod solo los campos necesarios
  const parsed = querySchemaEvents.safeParse({ page, size, orden, isActive });
  if (!parsed.success) {
    throw new Error(JSON.stringify(parsed.error.format()));
  }

  const offset = (page - 1) * size;
  const whereClauses = [];

  if (isActive === true) {
    whereClauses.push(eq(event.isActive, true));
  }

  // Aquí podrías aplicar filtros opcionales
  // Ejemplo:
  console.log('SstartDate',startDate)
  console.log('endDate',endDate)
  if (startDate) whereClauses.push(gte(event.date, new Date(startDate)));
  if (endDate) whereClauses.push(lte(event.date, new Date(endDate)));
   if (startHour) whereClauses.push(gte(event.startHour, new Date(startHour)));
   if (endHour) whereClauses.push(lte(event.endHour, new Date(endHour)));
   if (allowOutsiders) whereClauses.push(eq(event.allowOutsiders, true));
  // Puedes agregar más filtros según sea necesario
  // etc.
  
  const orderBy = orden === 'reciente'? [desc(event.date)] : [asc(event.date)];

  const eventos = await db
    .select()
    .from(event)
    .where(whereClauses.length > 0 ? and(...whereClauses) : undefined)
    .orderBy(...orderBy)
    .limit(size)
    .offset(offset);
   


const query = db
  .select()
  .from(event)
  .where(whereClauses.length > 0 ? and(...whereClauses) : undefined)
  .orderBy(...orderBy)
  .limit(size)
  .offset(offset);

const { sql, params } = query.toSQL();

console.log('SQL Generada:', sql);
console.log('Parámetros:', params);


  return eventos;
};


