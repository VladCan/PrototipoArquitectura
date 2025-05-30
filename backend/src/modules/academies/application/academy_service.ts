// services/event_service.ts
import { db } from "../../../db";
import { academy as academyTable, academyInsertSchema } from "../../../db/schema/Academy";
import { academyCourse as academyCourseTable } from "../../../db/schema/AcademyCourse";
import { eq } from "drizzle-orm";

export const getAllAcademies = () => db.select().from(academyTable);

export const getAcademyById = (id: number) =>
  db
    .select()
    .from(academyTable)
    .where(eq(academyTable.id, id))
    .then((res) => res[0]);

export const createAcademy = async (data: typeof academyInsertSchema._input) => {

  const insertId = await db
    .insert(academyTable)
    .values({
      ...data,
    })
    .$returningId()
    .then((res) => res[0]);

  if (!insertId?.id) {
    throw new Error("Failed to retrieve the inserted academy ID.");
  }
  const [createdAcademy] = await db
    .select()
    .from(academyTable)
    .where(eq(academyTable.id, insertId.id));
  return createdAcademy;
};

export const updateAcademy = async (
  id: number,
  data: Partial<typeof academyInsertSchema._input>
) => {
  
  await db
    .update(academyTable)
    .set({
      ...data,
    }) // Asegura que 'date' sea del tipo correcto
    .where(eq(academyTable.id, id)); 
    
  const updatedAcademy = await db
    .select()
    .from(academyTable)
    .where(eq(academyTable.id, id));
  if (!updatedAcademy.length) {
    throw new Error("Failed to update the academy.");
  }

  return updatedAcademy[0]; 
};

export const deleteAcademy = (id: number) =>
  db.delete(academyTable).where(eq(academyTable.id, id));

export const getAllCoursesByAcademy = (academyId: number) =>
  db
    .select({
      id: academyCourseTable.id,
      name: academyCourseTable.name,
      startDate: academyCourseTable.startDate,
      endDate: academyCourseTable.endDate,
      capacity: academyCourseTable.capacity,
      allowOutsiders: academyCourseTable.allowOutsiders,
      isActive: academyCourseTable.isActive,
      courseType: academyCourseTable.courseType,
      description: academyCourseTable.description,
      academyId: academyCourseTable.academyId,
    })
    .from(academyCourseTable)
    .innerJoin(academyTable, eq(academyCourseTable.academyId, academyTable.id))
    .where(eq(academyTable.id, academyId));
