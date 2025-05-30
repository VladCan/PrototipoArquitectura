import type { Context } from 'hono';
import * as academyCourseService from '../../application/academy_course_service';
import { academyCourseInsertSchema } from '../../../../db/schema/AcademyCourse';
import { academyCourseSelectSchema } from '../../../../db/schema/AcademyCourse';
import { parse } from 'hono/utils/cookie';
import { createCourseWithTimeSlotsSchema } from '../../domain/courseWithTimeSlots';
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
  const courses = await academyCourseService.getAllAcademyCourse();
  const parsed = courses.map(processAcademyCourse).filter(Boolean);
  return c.json(parsed);
};
export const getOne = async (c: Context) => {
  const id = Number(c.req.param('id'));
  const courses = await academyCourseService.getAcademyCourseById(id);
  const parsed = processAcademyCourse(courses);
  if (!parsed) return c.notFound();
  return c.json(parsed);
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

export const createCourseTimeSlot = async (c: Context) => {
  const body = await c.req.json();
  console.log('createCourseTimeSlot body', body);
  const parsed = createCourseWithTimeSlotsSchema.safeParse(body);
  console.log('createCourseTimeSlot parsed', parsed);
  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }
  const { academyCourse, timeSlots, coursePricingList } = parsed.data;
  try {
    const result = await academyCourseService.createCourseWithReservations({
      academyCourse,
      timeSlots,
      coursePricingList
    });
    return c.json(result, 201);
  } catch (err: any) {
    console.error("Error creating course with reservations:", err);

    const status = err.status ?? 500;
    const message = err.message ?? "Internal server error";

    return c.json({ error: message }, status);
  }
}

export const deleteCourseWithReservations = async (c: Context) => {
  const id = Number(c.req.param('id'));
  try {
    await academyCourseService.deleteCourseWithReservations(id);
    return c.body(null, 204);
  } catch (err: any) {
    console.error("Error deleting course with reservations:", err);

    const status = err.status ?? 500;
    const message = err.message ?? "Internal server error";

    return c.json({ error: message }, status);
  }
}


export const getCoursePricing = async (c: Context) => {
  const id = Number(c.req.param('id'));
  try {
    const pricing = await academyCourseService.getCoursePricing(id);
    return c.json(pricing);
  } catch (err: any) {
    console.error("Error getting course pricing:", err);

    const status = err.status ?? 500;
    const message = err.message ?? "Internal server error";

    return c.json({ error: message }, status);
  }
}

export const getTimeSlotsByCourseId = async (c: Context) => {
  const id = Number(c.req.param('id'));
  try {
    const timeSlots = await academyCourseService.getTimeSlotsByCourseId(id);
    return c.json(timeSlots);
  } catch (err: any) {
    console.error("Error getting time slots by course ID:", err);

    const status = err.status ?? 500;
    const message = err.message ?? "Internal server error";

    return c.json({ error: message }, status);
  }
}