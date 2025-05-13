import { db } from "../../../db";
import { bill as billTable, billInsertSchema } from "../../../db/schema/Bill";
import { billDetail as billDetailTable, billDetailInsertSchema } from "../../../db/schema/BillDetail"
import { inscriptionXUser as inscriptionXUserTable, inscriptionXUserInsertSchema } from "../../../db/schema/InscriptionXUser"
import { reservationInscription as reservationInscriptionTable, reservationInscriptionInsertSchema } from "../../../db/schema/ReservationInscription"
import { eq } from "drizzle-orm";


export const createInscription = async (
  data: typeof billInsertSchema._input,
  dataBillDetail: typeof billDetailInsertSchema._input,
  dataInscription: typeof inscriptionXUserInsertSchema._input,
  dataReservation: typeof reservationInscriptionInsertSchema._input
) => {
  return await db.transaction(async (tx) => {
    const insertId = await tx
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

    const billDetailInsertId = await tx
      .insert(billDetailTable)
      .values({
        ...dataBillDetail,
        billId: insertId.id,
      })
      .$returningId()
      .then((res) => res[0]);

    if (!billDetailInsertId?.id) {
      throw new Error("Error insertando BillDetail");
    }

    await tx.insert(inscriptionXUserTable)
      .values({
        ...dataInscription,
        id: billDetailInsertId.id,
      })
      .execute();

    const reservationInscriptionId = await tx
      .insert(reservationInscriptionTable)
      .values({
        ...dataReservation,
        inscriptionXUser: billDetailInsertId.id,
      })
      .$returningId()
      .then((res) => res[0]);

    if (!reservationInscriptionId?.id) {
      throw new Error("Error insertando reservationInscription");
    }

    // Todo bien, retorna si deseas
    return {
      billId: insertId.id,
      billDetailId: billDetailInsertId.id,
      reservationInscriptionId: reservationInscriptionId.id,
    };
  });
};
