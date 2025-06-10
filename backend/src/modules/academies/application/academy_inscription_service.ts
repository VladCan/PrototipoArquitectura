// services/event_service.ts
import { db } from "../../../db";
import { academyInscription as academyInscriptionTable, academyInscriptionInsertSchema } from "../../../db/schema/AcademyInscription";
import { bill as billTable, billInsertSchema, bill } from "../../../db/schema/Bill";
import { billDetail as billDetailTable, billDetailInsertSchema, billDetailStringInsertSchema, billDetail } from "../../../db/schema/BillDetail"
import { inscriptionXUser as inscriptionXUserTable, inscriptionXUserInsertSchema } from "../../../db/schema/InscriptionXUser"
import {  selectDayAcademyInscription,  selectDayAcademyInscriptionInsertSchema} from '../../../db/schema/SelectDayAcademyInscription'; // Asegúrate de que la ruta es correcta
import { academyCourse as academyCourseTable } from "../../../db/schema/AcademyCourse";
import { courseTimeSlot as courseTimeSlotTable } from "../../../db/schema/CourseTimeSlot";
import { coursepricicing as coursePricingTable } from "../../../db/schema/CoursePricing";
import { eq, sql, and, inArray } from "drizzle-orm";
import { AppError } from "../../../shared/utils/AppError";
export const getAllAcademyInscription = () => db.select().from(academyInscriptionTable);

export const getAcademyInscriptionById = (id: number) =>
  db
    .select()
    .from(academyInscriptionTable)
    .where(eq(academyInscriptionTable.id, id))
    .then((res) => res[0]);

export const createAcademyInscription = async (data: typeof academyInscriptionInsertSchema._input) => {

  const insertId = await db
    .insert(academyInscriptionTable)
    .values({
      ...data,
    })
    .$returningId()
    .then((res) => res[0]);

  if (!insertId?.id) {
    throw new Error("Failed to retrieve the inserted academy Inscription ID.");
  }
  const [createdAcademyInscription] = await db
    .select()
    .from(academyInscriptionTable)
    .where(eq(academyInscriptionTable.id, insertId.id));
  return createAcademyInscription;
};

export const updateAcademyInscription = async (
  id: number,
  data: Partial<typeof academyInscriptionInsertSchema._input>
) => {

  await db
    .update(academyInscriptionTable)
    .set({
      ...data,
    }) // Asegura que 'date' sea del tipo correcto
    .where(eq(academyInscriptionTable.id, id));

  const updatedAcademyInscription = await db
    .select()
    .from(academyInscriptionTable)
    .where(eq(academyInscriptionTable.id, id));
  if (!updateAcademyInscription.length) {
    throw new Error("Failed to update the academy Inscription.");
  }

  return updatedAcademyInscription[0];
};

export const deleteAcademyInscriptionsByCourseAndUsers = async (
  courseId: number,
  userIds: number[]
): Promise<{
  length: number;
  rowCount: number;
  deletedCount: number;
}> => {
  // Paso 1: buscar los IDs de inscripciones válidas (no canceladas)
  const inscriptionsToDelete = await db
    .select({ id: inscriptionXUserTable.id })
    .from(academyInscriptionTable)
    .innerJoin(
      inscriptionXUserTable,
      eq(academyInscriptionTable.inscriptionXUserId, inscriptionXUserTable.id)
    )
    .where(
      and(
        eq(academyInscriptionTable.academyCourseId, courseId),
        inArray(inscriptionXUserTable.userId, userIds),
        eq(inscriptionXUserTable.isCancelled, false) // Solo inscripciones activas
      )
    );

  const ids = inscriptionsToDelete.map((r) => r.id);
  console.log("IDs to delete:", ids);

  // Paso 2: Si no hay inscripciones válidas, lanzar error
  if (ids.length === 0) {
    throw new AppError("Ninguno de los usuarios está inscrito activamente en este curso.", 400);
  }

  // Paso 3: marcar como canceladas
  const deleteResult = await db
    .update(inscriptionXUserTable)
    .set({
      isCancelled: true,
    })
    .where(inArray(inscriptionXUserTable.id, ids))
    .execute();

  // Paso 4: actualizar contador del curso
  await db
    .update(academyCourseTable)
    .set({
      registerCount: sql`${academyCourseTable.registerCount} - ${ids.length}`,
    })
    .where(eq(academyCourseTable.id, courseId));

  // Paso 5: retornar resultado
  return {
    length: ids.length,
    rowCount: ids.length,
    deletedCount: ids.length,
  };
};


export const createInscription = async (
  data: typeof billInsertSchema._input,
  dataBillDetails: Omit<typeof billDetailInsertSchema._input, "billId">[],
  dataInscriptions: Omit<typeof inscriptionXUserInsertSchema._input, "id">[],
  dataAcademyCourseInscriptions: Omit<
    typeof academyInscriptionInsertSchema._input,
    "inscriptionXUserId" | "id"
  >[],
  dataDaySelections: (number[] | undefined)[],
): Promise<{
  billId: number;
  details: { billDetailId: number; academyCourseInscriptionId: number }[];
}> => {
  return await db.transaction(async (tx) => {
    try {
      // 1. Validaciones básicas
      if (
        dataBillDetails.length === 0 ||
        dataInscriptions.length === 0 ||
        dataAcademyCourseInscriptions.length === 0
      ) {
        throw new Error("No se recibieron datos para la inscripción.");
      }

      if (
        dataBillDetails.length !== dataInscriptions.length ||
        dataBillDetails.length !== dataAcademyCourseInscriptions.length,
        dataBillDetails.length !== dataDaySelections.length
      ) {
        throw new Error("Los arrays deben tener la misma longitud.");
      }

      // 2. Insertar la factura
      const { id: billId } = await tx
        .insert(billTable)
        .values({
          ...data,
          finalAmount: data.finalAmount.toString(),
          createdAt: data.createdAt ? new Date(data.createdAt) : new Date(),
          dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
        })
        .$returningId()
        .then((r) => r[0]!);

      const details: { billDetailId: number; academyCourseInscriptionId: number }[] = [];

      // 3. Procesar los detalles, inscripciones y registros asociados
      for (let i = 0; i < dataBillDetails.length; i++) {
        const billDetailItem = dataBillDetails[i];
        if (!billDetailItem) {
          throw new Error(`dataBillDetails[${i}] is undefined`);
        }
        const billDetailInput = billDetailStringInsertSchema.parse({
          ...billDetailItem,
          billId,
          price: String(billDetailItem.price),
          finalPrice: String(billDetailItem.finalPrice),
          discount: billDetailItem.discount !== undefined
            ? String(billDetailItem.discount)
            : undefined,
        });



        const { id: billDetailId } = await tx
          .insert(billDetailTable)
          .values(billDetailInput)
          .$returningId()
          .then((r) => r[0]!);

        const inscriptionInput = inscriptionXUserInsertSchema.parse({
          ...dataInscriptions[i],
          id: billDetailId,
        });

        await tx
          .insert(inscriptionXUserTable)
          .values({
            ...inscriptionInput,
            id: billDetailId,
          })
          .execute();

        const academyInscriptionData = dataAcademyCourseInscriptions[i];
        if (!academyInscriptionData) {
          throw new Error(`dataAcademyCourseInscriptions[${i}] es undefined`);
        }

        const parsedAcademyInscription = academyInscriptionInsertSchema.parse({
          ...academyInscriptionData,
          inscriptionXUserId: billDetailId,
        });

        const { id: academyCourseInscriptionId } = await tx
          .insert(academyInscriptionTable)
          .values(parsedAcademyInscription)
          .$returningId()
          .then((r) => r[0]!);


        const daySelections = dataDaySelections[i];
        if (daySelections && Array.isArray(daySelections)) {
          for (const day of daySelections) {
            const parsed = selectDayAcademyInscriptionInsertSchema.parse({
              academyInscriptionId: academyCourseInscriptionId,
              daySelection: day,
            });

            await tx.insert(selectDayAcademyInscription).values(parsed);
          }
        }  

        const courseId = academyInscriptionData.academyCourseId;
        if (courseId === undefined) {
          throw new Error(`dataAcademyCourseInscriptions[${i}].academyCourseId es undefined`);
        }



        const eventData = await tx
          .select({ registerCount: academyCourseTable.registerCount, capacity: academyCourseTable.capacity })
          .from(academyCourseTable)
          .where(eq(academyCourseTable.id, courseId))
          .then((rows) => rows[0]);

        if (!eventData) throw new AppError(`Evento con id ${courseId} no encontrado`, 404);


        await tx
          .update(academyCourseTable)
          .set({
            registerCount: sql`${academyCourseTable.registerCount} + 1`,
          })
          .where(eq(academyCourseTable.id, courseId));

        details.push({ billDetailId, academyCourseInscriptionId });
      }

      return { billId, details };
    } catch (err) {
      console.error("Error en createInscription:", err);
      throw err;
    }
  });
};


export const areUsersInscribedInAcademyCourse = async (
  userIds: number[],
  academyCourseId: number
) => {
  const results = await db
    .select({ userId: inscriptionXUserTable.userId })
    .from(academyInscriptionTable)
    .innerJoin(
      inscriptionXUserTable,
      eq(academyInscriptionTable.inscriptionXUserId, inscriptionXUserTable.id)
    )
    .where(
      and(
        eq(academyInscriptionTable.academyCourseId, academyCourseId),
        inArray(inscriptionXUserTable.userId, userIds)
      )
    );

  // Convertimos el array de resultados a un objeto tipo { [userId]: true/false }
  const resultMap: Record<number, boolean> = {};
  for (const id of userIds) {
    resultMap[id] = results.some((r) => r.userId === id);
  }

  return resultMap;
};


export const getInscriptionDetailsForUsers = async (
  userIds: number[],
  academyCourseId: number
) => {
  const results = await db
    .selectDistinct({
      userId: inscriptionXUserTable.userId,
      day: courseTimeSlotTable.day,
      startHour: sql`CAST(${courseTimeSlotTable.startHour} AS TIME)`.as('start_hour'),
      endHour: sql`CAST(${courseTimeSlotTable.endHour} AS TIME)`.as('end_hour'),
      priceMember: coursePricingTable.inscriptionPriceMember,
      priceGuest: coursePricingTable.inscriptionPriceGuest,
    })
    .from(academyInscriptionTable)
    .innerJoin(
      inscriptionXUserTable,
      eq(academyInscriptionTable.inscriptionXUserId, inscriptionXUserTable.id)
    )
    .innerJoin(
      courseTimeSlotTable,
      eq(academyInscriptionTable.academyCourseId, courseTimeSlotTable.academyCourseId)
    )
    .innerJoin(
      coursePricingTable,
      eq(academyInscriptionTable.academyCourseId, coursePricingTable.academyCourseId)
    )
    .where(
      and(
        eq(academyInscriptionTable.academyCourseId, academyCourseId),
        inArray(inscriptionXUserTable.userId, userIds)
      )
    );
    
  return results;
};
