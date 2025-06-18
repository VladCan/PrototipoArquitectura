import { db } from "../../../db";
import { bill as billTable, billInsertSchema } from "../../../db/schema/Bill";
import { billDetail as billDetailTable, billDetailInsertSchema } from "../../../db/schema/BillDetail"
import { inscriptionXUser as inscriptionXUserTable, inscriptionXUserInsertSchema } from "../../../db/schema/InscriptionXUser"
import { reservationInscription as reservationInscriptionTable, reservationInscriptionInsertSchema } from "../../../db/schema/ReservationInscription"
import { reservation as reservationTable, reservationInsertSchema } from "../../../db/schema/Reservation";
import { eq } from "drizzle-orm";
import { spaceDayTimeSlotForMember as spaceDayTimeSlotForMemberTable } from "../../../db/schema/SpaceDayTimeSlotForMember";


export const createInscription = async (
    data: typeof billInsertSchema._input,
    dataBillDetail: Omit<typeof billDetailInsertSchema._input, "billId">,
    dataInscription: typeof inscriptionXUserInsertSchema._input,
    dataReservationInscription: typeof reservationInscriptionInsertSchema._input,
    dataReservation: typeof reservationInsertSchema._input,
) => {

    return await db.transaction(async (tx) => {
        const insertId = await tx
            .insert(billTable)
            .values({
                ...data,
                finalAmount: data.finalAmount.toString(),
                createdAt: new Date(data.createdAt),
                dueDate: new Date(data.dueDate),
            })
            .$returningId()
            .then((res) => res[0]);

        if (!insertId?.id) {
            throw new Error("Failed to retrieve the inserted billTable ID.");
        }
        const fullBillDetail = billDetailInsertSchema.parse({
            ...dataBillDetail,
            billId: insertId.id,
        });


        const billDetailInsertId = await tx
            .insert(billDetailTable)
            .values({
                billId: fullBillDetail.billId,
                price: String(fullBillDetail.price),
                finalPrice: String(fullBillDetail.finalPrice),
                discount: fullBillDetail.discount !== undefined ? String(fullBillDetail.discount) : undefined,
                description: fullBillDetail.description,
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

        const reservationInsertId = await tx
            .insert(reservationTable)
            .values({
                ...dataReservation,
                date: new Date(dataReservation.date), // Convierte la fecha de string a Date
                startHour: new Date(dataReservation.startHour), // Convierte la fecha de string a Date
                endHour: new Date(dataReservation.endHour), // Convierte la fecha de string a Date
            })
            .$returningId()
            .then((res) => res[0]);

        if (!reservationInsertId?.id) {
            throw new Error("Failed to retrieve the inserted reservation ID.");
        }

        const reservationInscriptionId = await tx
            .insert(reservationInscriptionTable)
            .values({
                ...dataReservationInscription,
                inscriptionXUser: billDetailInsertId.id,
                reservationId: reservationInsertId.id,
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
