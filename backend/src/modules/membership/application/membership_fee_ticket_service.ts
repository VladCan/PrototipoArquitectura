// services/membership_fee_ticket_service.ts

import { db } from "../../../db";
import type { MySqlTransaction } from "drizzle-orm/mysql-core";
import { and, eq, sql } from "drizzle-orm";
import {
  membership,
} from "../../../db/schema/Membership";
import { membershipXMember } from "../../../db/schema/MembershipXMember";
import { member } from "../../../db/schema/Member";
import { memberType } from "../../../db/schema/MemberType";
import { bill } from "../../../db/schema/Bill";
import { billDetail } from "../../../db/schema/BillDetail";
import { membershipFeeTicket, membershipFeeTicketInsertSchema } from "../../../db/schema/MembershipFeeTicket";

import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { debtStatus } from "../../../shared/enums/DebtStatus";
import { addOneMonth } from "../../../shared/utils/dayUtils";



// --- Servicio ---
export async function generateMembershipFeeTicketFromMembership(
  membershipId: number
): Promise<{ ticketId: number; billId: number }> {
  return await db.transaction(async (tx) => {
    // 1) Obtener miembros activos de esta membresía
    const members = await tx
      .select({
        id: member.id,
        subCode:      member.subCode,
        typeName:     memberType.name,
        feeCost:      memberType.costInMembershipFee,
      })
      .from(membershipXMember)
      .innerJoin(member,     eq(member.id,         membershipXMember.memberId))
      .innerJoin(memberType, eq(memberType.id, member.memberTypeId))
      .where(
         and(
            eq(membershipXMember.membershipId, membershipId),
            // filtramos por endDate IS NULL:
            sql`${membershipXMember.endDate} IS NULL`
        )
      );

    if (members.length === 0) {
      throw new Error("No hay miembros activos en esta membresía");
    }

    // 2) Construir descripción y total
    const descParts = members.map(
      (m) => `${m.typeName}: ${m.subCode}`
    );
    const description = `CUOTA DE MEMBRESÍA (${descParts.join("; ")})`;

    const total = members.reduce((sum, m) => sum + Number(m.feeCost), 0);

    // 3) Crear Bill
    const now = new Date();
    const titular = members.find(m => m.typeName === "TITULAR");
    if (!titular) {
    throw new Error("No se encontró un miembro de tipo TITULAR en esta membresía");
    }
    const titularUserId = titular.id;
    const billDto = {
      finalAmount: String(total.toFixed(2)),
      status:      debtStatus[0],
      description,
      createdAt:   now,
      dueDate:     addOneMonth(now),
      userId:      titularUserId,
    };


    const [billRec] = await tx.insert(bill).values(billDto).$returningId();
    if (!billRec) throw new Error("No se creó el Bill");

    // 4) Crear BillDetail
    const bdDto = {
      billId:     billRec.id,
      price:      total.toFixed(2),
      discount:   "0.00",
      finalPrice: total.toFixed(2),
      description,
    };
    const [bdRec] = await tx.insert(billDetail).values(bdDto).$returningId();
    if (!bdRec) throw new Error("No se creó el BillDetail");

    // 5) Calcular fechas del ticket: hoy hasta mismo día mes siguiente
    const startDate = now;
    let endYear  = now.getFullYear();
    let endMonth = now.getMonth() + 1; // next month
    if (endMonth === 12) {
      endMonth = 0;
      endYear += 1;
    }
    const desiredDay = now.getDate();
    let candidate = new Date(endYear, endMonth, desiredDay);
    // si overflow de mes, ajustar al último día del mes
    if (candidate.getMonth() !== endMonth) {
      candidate = new Date(endYear, endMonth + 1, 0);
    }
    const endDate = candidate;

    // 6) Crear MembershipFeeTicket
    const ticketDto = {
      id:            bdRec.id,            // el mismo que el billDetail
      membershipId,
      startDate,
      endDate,
   moratoriumApplied: false,

    };
    const parsed = membershipFeeTicketInsertSchema.parse(ticketDto);
    const [ticketRec] = await tx
      .insert(membershipFeeTicket)
      .values(parsed);


    return {
      ticketId:      bdRec.id,
      billId:        billRec.id,
//      billDetailId:  bdRec.id,
    };
  });









}
