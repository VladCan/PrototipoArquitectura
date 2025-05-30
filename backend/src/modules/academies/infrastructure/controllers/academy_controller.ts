import type { Context } from 'hono';
import * as academyService from '../../application/academy_service';
import { academyInsertSchema } from '../../../../db/schema/Academy';
import { academyCourseSelectSchema } from '../../../../db/schema/AcademyCourse';
import { z } from 'zod';


const parseAcademyCourse = (academyCourse: any) => {
  const parsed = academyCourseSelectSchema.safeParse(academyCourse);
  if (!parsed.success) {
    console.error("Validation error:", parsed.error.flatten());
    return null;
  }
  return parsed.data;
};

const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString("es-PE", {
    //weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const processAcademyCourse = (academyCourse: any) => {
  const data = parseAcademyCourse(academyCourse);
  if (!data) return null;

  return {
    ...data,
    startDate: formatDate(typeof data.startDate === "string" ? data.startDate : data.startDate.toISOString()),
    endDate: formatDate(typeof data.endDate === "string" ? data.endDate : data.endDate.toISOString()),
  };
};

export const getAll = async (c: Context) => {
    const reservations = await academyService.getAllAcademies();
    return c.json(reservations);
  };
  export const getOne= async (c: Context) => {
    const id = Number(c.req.param('id'));
    const reservation = await academyService.getAcademyById(id);
    if (!reservation) return c.notFound();
    return c.json(reservation);
  };
  export const create = async (c: Context) => {
    const body = await c.req.json();
    const parsed = academyInsertSchema.safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    const result = await academyService.createAcademy(parsed.data);
    return c.json(result, 201);
  };
  export const update = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const body = await c.req.json();
    const parsed = academyInsertSchema.partial().safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    await academyService.updateAcademy(id, parsed.data);
    return c.body(null, 204);
  };
  export const remove = async (c: Context) => {
    const id = Number(c.req.param('id'));
    await academyService.deleteAcademy(id);
    return c.body(null, 204);
  };
        
export const getAllCourses = async (c: Context) => {
  const academyId = Number(c.req.param('id'));
  const courses = await academyService.getAllCoursesByAcademy(academyId);
  console.log('Courses:', courses);
  const parsed = courses.map(processAcademyCourse).filter(Boolean);
  console.log('Parsed Courses:', parsed);
  if (!parsed.length) {
    return c.json({ error: 'No courses found for this academy.' }, 404);
  }
  return c.json(parsed);
};
