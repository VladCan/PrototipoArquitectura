// services/event_service.ts
import { db } from "../../../db";
import { academyCourse as academyCourseTable, academyCourseInsertSchema } from "../../../db/schema/AcademyCourse";
import { eq } from "drizzle-orm";

export const getAllAcademyCourse = () => db.select().from(academyCourseTable);

export const getAcademyCourseById = (id: number) =>
  db
    .select()
    .from(academyCourseTable)
    .where(eq(academyCourseTable.id, id))
    .then((res) => res[0]);

export const createAcademyCourse = async (data: typeof academyCourseInsertSchema._input) => {

  const insertId = await db
    .insert(academyCourseTable)
    .values({
      ...data,
        startDate: new Date(data.startDate), // Convierte la fecha de string a Date
        endDate: new Date(data.endDate), // Convierte la fecha de string a Date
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
