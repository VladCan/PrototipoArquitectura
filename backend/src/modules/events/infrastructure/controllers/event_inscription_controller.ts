import type { Context } from 'hono';
import * as eventInscriptionService from '../../application/event_inscription_service';
import { eventInscriptionInsertSchema } from '../../../../db/schema/EventInscription';
export const getAll = async (c: Context) => {
    const events = await eventInscriptionService.getAllEventInscription();
    return c.json(events);
  };
  export const getOne = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const event = await eventInscriptionService.getEventInscriptionById(id);
    if (!event) return c.notFound();
    return c.json(event);
  };
  export const create = async (c: Context) => {
    const body = await c.req.json();
    const parsed = eventInscriptionInsertSchema.safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    const result = await eventInscriptionService.createEventInscription(parsed.data);
    return c.json(result, 201);
  };
  export const update = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const body = await c.req.json();
    const parsed = eventInscriptionInsertSchema.partial().safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    await eventInscriptionService.updateEventInscription(id, parsed.data);
    return c.body(null, 204);
  };
  export const remove = async (c: Context) => {
    const id = Number(c.req.param('id'));
    await eventInscriptionService.deleteEvent(id);
    return c.body(null, 204);
  };
          