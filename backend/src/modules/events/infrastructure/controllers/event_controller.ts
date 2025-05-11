import type { Context } from "hono";
import * as eventService from "../../application/event_service";
import { eventSelectSchema } from "../../../../db/schema/Event";
import { eventInsertSchema } from "../../../../db/schema/Event";
import { createEventSchema} from "../../domain/event"
export const getAll = async (c: Context) => {
    const events = await eventService.getAllEvents();
    /*const parsedEvents = events.map((event) => {
      const parsed = eventSelectSchema.safeParse(event);
      if (!parsed.success) {
        console.error("Validation error:", parsed.error.flatten());
        return null;
      }
      return parsed.data;
    }).filter((event) => event !== null);*/

  const parsedEvents = events.map((event) => {
    const parsed = eventSelectSchema.safeParse(event);
    if (!parsed.success) {
      console.error("Validation error:", parsed.error.flatten());
      return null;
    }

    const data = parsed.data;

    // Formatear fecha y hora a formatos legibles
    const fechaOptions: Intl.DateTimeFormatOptions = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "America/Lima",
    };

    const horaOptions: Intl.DateTimeFormatOptions = {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "America/Lima",
    };

    return {
      ...data,
      date: new Date(data.date).toLocaleDateString("es-PE", fechaOptions),
      startHour: new Date(data.startHour).toLocaleTimeString("es-PE", horaOptions),
      endHour: new Date(data.endHour).toLocaleTimeString("es-PE", horaOptions),
    };
  }).filter((event) => event !== null);

    return c.json(parsedEvents);
  };
  export const getOne = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const event = await eventService.getEventById(id);
    if (!event) return c.notFound();
    return c.json(event);
  };
  export const create = async (c: Context) => {
    const body = await c.req.json();
    const parsed = createEventSchema.safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }

    
  
    const result = await eventService.createEvent(parsed.data);
    return c.json(result, 201);
  };
  export const update = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const body = await c.req.json();
    const parsed = createEventSchema.safeParse(body);
    if (!parsed.success) {
      console.error('❌ Error de validación:', parsed.error.format());
      return c.json({ error: 'Datos inválidos', detalles: parsed.error.format() }, 400);
    }
  
    await eventService.updateEvent(id, parsed.data);
    return c.body(null, 204);
  };
  export const remove = async (c: Context) => {
    const id = Number(c.req.param('id'));
    await eventService.deleteEventInscription(id);
    return c.body(null, 204);
  };
          
