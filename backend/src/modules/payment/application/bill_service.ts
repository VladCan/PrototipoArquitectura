// services/event_service.ts
import { db } from "../../../db";
import { bill as billTable, billInsertSchema } from "../../../db/schema/Bill";
import { eq } from "drizzle-orm";

export const getAllBill = () => db.select().from(billTable);

export const getBillById = (id: number) =>
    db
        .select()
        .from(billTable)
        .where(eq(billTable.id, id))
        .then((res) => res[0]);

export const createBill = async (data: typeof billInsertSchema._input) => {
    const insertId = await db
        .insert(billTable)
        .values({
            ...data,
            createdAt: new Date(data.createdAt),
            dueDate: new Date(data.dueDate),
        })
        .$returningId()
        .then((res) => res[0]);

    if (!insertId?.id) {
        throw new Error("Failed to retrieve the inserted billTable ID.");
    }
    const [createBill] = await db
        .select()
        .from(billTable)
        .where(eq(billTable.id, insertId.id));
    return createBill;
};

export const updateBill = async (
    id: number,
    data: Partial<typeof billInsertSchema._input>
) => {

    await db
        .update(billTable)
        .set(
            {
                ...data,
                createdAt: data.createdAt ? new Date(data.createdAt) : undefined,
                dueDate: data.dueDate ? new Date(data.dueDate) : undefined
            }
        )
        .where(eq(billTable.id, id));

    const updatedBillTable = await db
        .select()
        .from(billTable)
        .where(eq(billTable.id, id));
    if (!updatedBillTable.length) {
        throw new Error("Failed to update the billTable.");
    }

    return updatedBillTable[0];
};

export const deletebillTable = (id: number) =>
    db.delete(billTable).where(eq(billTable.id, id));
