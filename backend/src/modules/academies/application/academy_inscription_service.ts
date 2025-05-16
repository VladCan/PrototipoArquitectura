// services/event_service.ts
import { db } from "../../../db";
import { academyInscription as academyInscriptionTable, academyInscriptionInsertSchema } from "../../../db/schema/AcademyInscription";
import { eq } from "drizzle-orm";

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

export const deleteAcademyInscription = (id: number) =>
  db.delete(academyInscriptionTable).where(eq(academyInscriptionTable.id, id));
