import { billInsertSchema } from "../../../db/schema/Bill";
import { billDetailInsertSchema } from "../../../db/schema/BillDetail";
import { inscriptionXUserInsertSchema } from "../../../db/schema/InscriptionXUser";
import { reservationInscriptionInsertSchema } from "../../../db/schema/ReservationInscription";
import { reservationInsertSchema } from "../../../db/schema/Reservation";
export declare const createInscription: (data: typeof billInsertSchema._input, dataBillDetail: Omit<typeof billDetailInsertSchema._input, "billId">, dataInscription: typeof inscriptionXUserInsertSchema._input, dataReservationInscription: typeof reservationInscriptionInsertSchema._input, dataReservation: typeof reservationInsertSchema._input) => Promise<{
    billId: number;
    billDetailId: number;
    reservationInscriptionId: number;
}>;
