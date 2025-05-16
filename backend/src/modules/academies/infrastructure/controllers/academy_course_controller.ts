import type { Context } from 'hono';
import * as academyCourseService from '../../application/academy_course_service';
import { academyCourseInsertSchema } from '../../../../db/schema/AcademyCourse';
export const getAll = async (c: Context) => {
    const reservations = await academyCourseService.getAllAcademyCourse();
    return c.json(reservations);
  };
  export const getOne= async (c: Context) => {
    const id = Number(c.req.param('id'));
    const reservation = await academyCourseService.getAcademyCourseById(id);
    if (!reservation) return c.notFound();
    return c.json(reservation);
  };
  export const create = async (c: Context) => {
    const body = await c.req.json();
    const parsed = academyCourseInsertSchema.safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    const result = await academyCourseService.createAcademyCourse(parsed.data);
    return c.json(result, 201);
  };
  export const update = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const body = await c.req.json();
    const parsed = academyCourseInsertSchema.partial().safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    await academyCourseService.updateAcademyCourse(id, parsed.data);
    return c.body(null, 204);
  };
  export const remove = async (c: Context) => {
    const id = Number(c.req.param('id'));
    await academyCourseService.deleteAcademyCourse(id);
    return c.body(null, 204);
  };
          