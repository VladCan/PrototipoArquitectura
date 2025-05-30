// services/event_service.ts
import { db } from "../../../db";
import { bill as billTable, billInsertSchema, bill } from "../../../db/schema/Bill";
import { eq, sql } from "drizzle-orm";
import { billDetail } from "../../../db/schema/BillDetail";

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
            finalAmount: data.finalAmount?.toString(),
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
                finalAmount: data.finalAmount !== undefined ? data.finalAmount?.toString() : undefined,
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

export const recalculateBillAmount = async (billId: number): Promise<number> => {
  return await db.transaction(async (tx) => {
    // 1) Sumar todos los finalPrice de los detalles asociados, forzando a string
    const [row] = await tx
      .select({
        total: sql<string>`COALESCE(SUM(${billDetail.finalPrice}), 0)`,
      })
      .from(billDetail)
      .where(eq(billDetail.billId, billId));

    // row puede venir undefined si no hay resultados
    const totalStr = row?.total ?? "0";

    // Convertimos a número
    const newTotal = Number(totalStr);

    // 2) Actualizar el campo finalAmount de la factura
    await tx
      .update(bill)
      .set({ finalAmount: newTotal.toString() })
      .where(eq(bill.id, billId));

    // 3) Devolver el total calculado
    return newTotal;
  });
};