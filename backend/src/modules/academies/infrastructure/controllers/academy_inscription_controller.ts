import type { Context } from 'hono';
import * as academyInscriptionService from '../../application/academy_inscription_service';
import { academyInscriptionInsertSchema } from '../../../../db/schema/AcademyInscription';
export const getAll = async (c: Context) => {
    const reservations = await academyInscriptionService.getAllAcademyInscription();
    return c.json(reservations);
  };
  export const getOne= async (c: Context) => {
    const id = Number(c.req.param('id'));
    const reservation = await academyInscriptionService.getAcademyInscriptionById(id);
    if (!reservation) return c.notFound();
    return c.json(reservation);
  };
  export const create = async (c: Context) => {
    const body = await c.req.json();
    const parsed = academyInscriptionInsertSchema.safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    const result = await academyInscriptionService.createAcademyInscription(parsed.data);
    return c.json(result, 201);
  };
  export const update = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const body = await c.req.json();
    const parsed = academyInscriptionInsertSchema.partial().safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    await academyInscriptionService.updateAcademyInscription(id, parsed.data);
    return c.body(null, 204);
  };
  export const remove = async (c: Context) => {
    const id = Number(c.req.param('id'));
    await academyInscriptionService.deleteAcademyInscription(id);
    return c.body(null, 204);
  };
          