import type { Context } from "hono";
import * as eventService from "../../application/event_service";
import { eventInsertSchema } from "../../../../db/schema/Event";
export const getAll = async (c: Context) => {
    const events = await eventService.getAllEvents();
    return c.json(events);
  };
  export const getOne = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const event = await eventService.getEventById(id);
    if (!event) return c.notFound();
    return c.json(event);
  };
  export const create = async (c: Context) => {
    const body = await c.req.json();
    const parsed = eventInsertSchema.safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    const result = await eventService.createEvent(parsed.data);
    return c.json(result, 201);
  };
  export const update = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const body = await c.req.json();
    const parsed = eventInsertSchema.partial().safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    await eventService.updateEvent(id, parsed.data);
    return c.body(null, 204);
  };
  export const remove = async (c: Context) => {
    const id = Number(c.req.param('id'));
    await eventService.deleteEventInscription(id);
    return c.body(null, 204);
  };
          
export const getAllForMember = async (c: Context) => {
    const events = await eventService.getAllEventsMember();
    return c.json(events);
  };
