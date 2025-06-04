import { db } from "../../../db";
import { spaceDayTimeSlotForMember as spaceDayTimeSlotForMemberTable, spaceDayTimeSlotForMemberInsertSchema } from "../../../db/schema/SpaceDayTimeSlotForMember";
import { eq } from "drizzle-orm";

export const getAllSpaceDayTimeSlotForMember = () => db.select().from(spaceDayTimeSlotForMemberTable);

export const getAllSpaceDayTimeSlotForMemberById = (id: number) =>
  db
    .select()
    .from(spaceDayTimeSlotForMemberTable)
    .where(eq(spaceDayTimeSlotForMemberTable.spaceUsed, id))

export const createAllSpaceDayTimeSlotForMember = async (data: typeof spaceDayTimeSlotForMemberInsertSchema._input) => {

    const insertId = await db
    .insert(spaceDayTimeSlotForMemberTable)
    .values(
    {
        ...data,
        day: new Date(data.day), // Convierte la fecha de string a Date
        startHour: new Date(data.startHour), // Convierte la fecha de string a Date
        endHour: new Date(data.endHour), // Convierte la fecha de string a Date
        isUsed: true
    })
    .$returningId()
    .then((res) => res[0]);

  if (!insertId?.id) {
    throw new Error("Failed to retrieve the inserted space time slot... ID.");
  }
  const [createdSpaceDayTimeSlotForMember] = await db
    .select()
    .from(spaceDayTimeSlotForMemberTable)
    .where(eq(spaceDayTimeSlotForMemberTable.id, insertId.id));
  return createdSpaceDayTimeSlotForMember;
};

export const updateSpaceDayTimeSlotForMember = async (
  id: number,
  data: Partial<typeof spaceDayTimeSlotForMemberInsertSchema._input>
) => {
  
  await db
    .update(spaceDayTimeSlotForMemberTable)
    .set({
        ...data,
        day: data.day ? new Date(data.day) : undefined, // Convierte la fecha de string a Date
        startHour: data.startHour ? new Date(data.startHour) : undefined, // Convierte la fecha de string a Date
        endHour: data.endHour ? new Date(data.endHour) : undefined, // Convierte la fecha de string a Date
    }) 
    .where(eq(spaceDayTimeSlotForMemberTable.id, id)); 
    
  const updatedSpaceDayTimeSlotForMember = await db
    .select()
    .from(spaceDayTimeSlotForMemberTable)
    .where(eq(spaceDayTimeSlotForMemberTable.id, id));
  if (!updatedSpaceDayTimeSlotForMember.length) {
    throw new Error("Failed to update the space time slot....");
  }

  return updatedSpaceDayTimeSlotForMember[0]; 
};

export const deleteSpaceDayTimeSlotForMember = (id: number) =>
  db.delete(spaceDayTimeSlotForMemberTable).where(eq(spaceDayTimeSlotForMemberTable.id, id));
