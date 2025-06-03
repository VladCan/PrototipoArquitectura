import type { Context } from 'hono';
import * as academyService from '../../application/academy_service';
import { academyInsertSchema } from '../../../../db/schema/Academy';
import { academyCourseGrupSelectSchema } from '../../../../db/schema/AcademyCourse';
import type { CourseWithSchedule } from '../../domain/courseWithSchedule';
import * as academyCourseService from '../../application/academy_course_service';
import { z } from 'zod';

/* -------------------- Utilidades -------------------- */

const parseAcademyCourse = (academyCourse: any) => {
  const parsed = academyCourseGrupSelectSchema.safeParse(academyCourse);
  if (!parsed.success) {
    console.error("Validation error:", parsed.error.format());
    return null;
  }
  return parsed.data;
};

const formatDate = (date: string | Date): string =>
  new Date(date).toLocaleDateString("es-PE", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const processAcademyCourse = (academyCourse: any) => {
  const processedData = {
    ...academyCourse,
    isActive: Boolean(academyCourse.isActive),
  };

  const data = parseAcademyCourse(processedData);
  if (!data) return null;

  const formatDateInput = (date: string | Date) =>
    typeof date === "string"
      ? formatDate(date)
      : date instanceof Date
        ? formatDate(date.toISOString())
        : null;

  return {
    ...data,
    startDate: formatDateInput(data.startDate),
    endDate: formatDateInput(data.endDate),
  };
};

const buildCourseBase = (row: any): CourseWithSchedule => ({
  id: row.id,
  name: row.name,
  startDate: formatDate(row.startDate),
  endDate: formatDate(row.endDate),
  description: row.description ?? '',
  capacity: row.capacity,
  allowOutsiders: row.allowOutsiders,
  isActive: !!row.isActive,
  courseType: row.courseType,
  academyName: row.academyName,
  schedule: [],
  pricing: [],
});

const addScheduleIfNotExists = (course: CourseWithSchedule, row: any) => {
  const isDuplicate = course.schedule.some(
    (s) =>
      s.day === row.day &&
      s.startTime === String(row.startTime) &&
      s.endTime === String(row.endTime)
  );

  if (!isDuplicate) {
    course.schedule.push({
      day: row.day,
      startTime: String(row.startTime),
      endTime: String(row.endTime),
    });
  }
};

/* -------------------- Controladores -------------------- */

export const getAll = async (c: Context) => {
  const academies = await academyService.getAllAcademies();
  return c.json(academies);
};

export const getOne = async (c: Context) => {
  const id = Number(c.req.param('id'));
  const academy = await academyService.getAcademyById(id);
  if (!academy) return c.notFound();
  return c.json(academy);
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

  if (isNaN(academyId)) {
    return c.json({ error: 'ID de academia inválido.' }, 400);
  }

  try {
    const rows = await academyService.getAllCoursesByAcademy(academyId);
    const coursesMap = new Map<number, CourseWithSchedule>();

    for (const row of rows) {
      if (!coursesMap.has(row.id)) {
        coursesMap.set(row.id, buildCourseBase(row));
      }

      const course = coursesMap.get(row.id)!;
      addScheduleIfNotExists(course, row);
    }

    const courses = Array.from(coursesMap.values());

    if (!courses.length) {
      return c.json({ error: 'No se encontraron cursos para esta academia.' }, 404);
    }

    // Agregar precios a cada curso
    for (const course of courses) {
      try {
        course.pricing = await academyCourseService.getCoursePricing(course.id);
      } catch (error) {
        console.error(`Error al obtener precios para el curso con ID ${course.id}:`, error);
        course.pricing = []; // O puedes dejarlo como undefined si prefieres
      }
    }

    return c.json(courses);
  } catch (error) {
    console.error('Error al obtener los cursos:', error);
    return c.json({ error: 'No se pudieron obtener los cursos.' }, 500);
  }
};
