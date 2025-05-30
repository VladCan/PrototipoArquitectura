// services/event_service.ts
import { db } from "../../../db";
import { academyCourse as academyCourseTable, academyCourseInsertSchema } from "../../../db/schema/AcademyCourse";
import { courseTimeSlot as courseTimeSlotTable } from "../../../db/schema/CourseTimeSlot";
import { reservation as reservationTable } from "../../../db/schema/Reservation";
import { coursepricicing, coursepricicing as coursepricicingTable } from "../../../db/schema/CoursePricing";
import { eq } from "drizzle-orm";
import { startOfDay, addDays, isBefore, isAfter } from "date-fns";
import { getDayOfWeekNumber, getNextOrSameDay, getFirstDateForDayOfWeek } from "../../../shared/utils/dayUtils";
import { createCourseWithTimeSlotsSchema } from "../domain/courseWithTimeSlots";
import { z } from "zod";
import * as reservationService from '../../reservations/application/reservation_service';
import * as coursePricingService from '../../academies/application/course_pricing_service';
export const getAllAcademyCourse = () => db.select().from(academyCourseTable);

export const getAcademyCourseById = (id: number) =>
  db
    .select()
    .from(academyCourseTable)
    .where(eq(academyCourseTable.id, id))
    .then((res) => res[0]);


export const createCourseWithReservations = async (
  input: z.infer<typeof createCourseWithTimeSlotsSchema>
) => {
  const { academyCourse, timeSlots,coursePricingList} = input;
  console.log("Creating course with reservations:", academyCourse, timeSlots);

  const courseId = await db.transaction(async (tx) => {
    // 1. Insertar curso
    const insertResult = await tx
      .insert(academyCourseTable)
      .values({
        ...academyCourse,
        startDate: new Date(academyCourse.startDate),
        endDate: new Date(academyCourse.endDate),
        isActive:
          academyCourse.isActive !== undefined
            ? academyCourse.isActive ? 1 : 0
            : 1,
      })
      .$returningId();

    const insertedCourse = insertResult?.[0];
    if (!insertedCourse?.id) {
      throw new Error("Failed to insert academy course or retrieve ID.");
    }

    const academyCourseId = insertedCourse.id;
    console.log("Inserted academy course ID:", academyCourseId);

    // 2. Insertar precios del curso
    for (const pricing of coursePricingList) {
      const pricingData = {
        ...pricing,
        academyCourseId,
      };
      await coursePricingService.createCoursePricingTransaction(pricingData, tx);
    }


    const startDate = startOfDay(new Date(academyCourse.startDate));
    const endDate = startOfDay(new Date(academyCourse.endDate));

    // 2. Procesar cada slot de horario
    for (const slot of timeSlots) {
      const dow = getDayOfWeekNumber(slot.day);
      console.log(`Processing slot for ${slot.day} (dow=${dow})`);

      let date = getFirstDateForDayOfWeek(startDate, dow);

      while (!isAfter(date, endDate)) {
        const dateStr = date.toISOString().split("T")[0];
        if (!dateStr) throw new Error("Reservation date is undefined");

        const reservationData = {
          ...slot.reservation,
          date: dateStr,
          startHour: slot.reservation.startHour,
          endHour: slot.reservation.endHour,
        };

        console.log(`Creating reservation on ${dateStr}`);
        try {
          const reservation = await reservationService.createReservationWithTransaction(reservationData, tx);

          if (!reservation) {
            throw new Error(`Failed to create reservation for ${dateStr}`);
          }

          await tx.insert(courseTimeSlotTable).values({
            day: slot.day,
            startHour: reservation.startHour,
            endHour: reservation.endHour,
            spaceUsed: slot.spaceUsed,
            academyCourseId,
            reservationId: reservation.id,
          });
        } catch (err: any) {
          console.error(`Error creating reservation on ${dateStr}:`, err.message);
          throw {
            status: 409,
            message: `No se pudo crear la reserva el ${dateStr}: ${err.message}`,
          };
        }
        date = addDays(date, 7); // salta a la próxima semana para el mismo día
      }
    }
    return academyCourseId;
  });

  return courseId;
};






export const deleteCourseWithReservations = async (academyCourseId: number) => {
  try {
    await db.transaction(async (tx) => {
      // 1. Obtener los timeSlots vinculados al curso
      const timeSlots = await tx
        .select()
        .from(courseTimeSlotTable)
        .where(eq(courseTimeSlotTable.academyCourseId, academyCourseId));

      // 2. Eliminar reservas relacionadas
      for (const slot of timeSlots) {
        await tx.delete(reservationTable).where(
          eq(reservationTable.id, slot.reservationId)
        );
      }

      // 3. Eliminar los timeSlots
      await tx.delete(courseTimeSlotTable).where(
        eq(courseTimeSlotTable.academyCourseId, academyCourseId)
      );

      // 4. Eliminar los precios del curso
       await tx.delete(coursepricicingTable).where(
        eq(coursepricicingTable.academyCourseId, academyCourseId)
      );

      // 5. Eliminar el curso
      await tx.delete(academyCourseTable).where(
        eq(academyCourseTable.id, academyCourseId)
      );
    });
  } catch (error: any) {
    console.error(`Error deleting course with ID ${academyCourseId}:`, error.message);
    throw {
      status: 500,
      message: `Error al eliminar el curso con ID ${academyCourseId}: ${error.message}`,
    };
  }
};

















export const createAcademyCourse = async (data: typeof academyCourseInsertSchema._input) => {

  const insertId = await db
    .insert(academyCourseTable)
    .values({
      ...data,
      startDate: new Date(data.startDate), // Convierte la fecha de string a Date
      endDate: new Date(data.endDate), // Convierte la fecha de string a Date
      isActive: data.isActive !== undefined ? (data.isActive ? 1 : 0) : 1, // Convierte boolean a number
    })
    .$returningId()
    .then((res) => res[0]);

  if (!insertId?.id) {
    throw new Error("Failed to retrieve the inserted academy course ID.");
  }
  const [createdAcademyCourse] = await db
    .select()
    .from(academyCourseTable)
    .where(eq(academyCourseTable.id, insertId.id));
  return createdAcademyCourse;
};

export const updateAcademyCourse = async (
  id: number,
  data: Partial<typeof academyCourseInsertSchema._input>
) => {

  await db
    .update(academyCourseTable)
    .set({
      ...data,
      startDate: data.startDate ? new Date(data.startDate) : undefined, // Convierte la fecha de string a Date
      endDate: data.endDate ? new Date(data.endDate) : undefined, // Convierte la fecha de string a Date
      isActive: data.isActive !== undefined ? (data.isActive ? 1 : 0) : undefined, // Convierte boolean a number solo si está definido
    }) // Asegura que 'date' sea del tipo correcto
    .where(eq(academyCourseTable.id, id));

  const updatedAcademyCourse = await db
    .select()
    .from(academyCourseTable)
    .where(eq(academyCourseTable.id, id));
  if (!updatedAcademyCourse.length) {
    throw new Error("Failed to update the academy course.");
  }

  return updatedAcademyCourse[0];
};

export const deleteAcademyCourse = (id: number) =>
  db.delete(academyCourseTable).where(eq(academyCourseTable.id, id));





export const getCoursePricing = (id: number) =>
   db
      .select({
        id: coursepricicingTable.id,
        numberDays: coursepricicingTable.numberDays,
        inscriptionPriceMember: coursepricicingTable.inscriptionPriceMember,
        inscriptionPriceGuest: coursepricicingTable.inscriptionPriceGuest,
      })
      .from(coursepricicingTable)
      .innerJoin(academyCourseTable, eq(academyCourseTable.id, coursepricicingTable.academyCourseId))
      .where(eq(academyCourseTable.id, id));


export const getTimeSlotsByCourseId = (id: number) =>
  db
    .select({
      id: courseTimeSlotTable.id,
      day: courseTimeSlotTable.day,
      startHour: courseTimeSlotTable.startHour,
      endHour: courseTimeSlotTable.endHour,
      spaceUsed: courseTimeSlotTable.spaceUsed,
      reservationId: courseTimeSlotTable.reservationId,
    })
    .from(courseTimeSlotTable)
    .innerJoin(academyCourseTable, eq(academyCourseTable.id, courseTimeSlotTable.academyCourseId))
    .where(eq(courseTimeSlotTable.academyCourseId, id));