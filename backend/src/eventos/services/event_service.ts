// services/event_service.ts
import { db } from '../../db';
import { events, eventsInsertSchema } from '../../db/schema/events';
import { eq } from 'drizzle-orm';

export const getAllEvents = () => db.select().from(events);

export const getEventById = (id: number) =>
  db.select().from(events).where(eq(events.id, id)).then(res => res[0]);

export const createEvent = (data: typeof eventsInsertSchema._input) =>
  db.insert(events).values(data);

export const updateEvent = (id: number, data: Partial<typeof eventsInsertSchema._input>) =>
  db.update(events).set(data).where(eq(events.id, id));

export const deleteEvent = (id: number) =>
  db.delete(events).where(eq(events.id, id));
