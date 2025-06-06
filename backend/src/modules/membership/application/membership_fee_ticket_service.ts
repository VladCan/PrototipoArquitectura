// services/membership_fee_ticket_service.ts

import { db } from "../../../db";
import type { MySqlTransaction } from "drizzle-orm/mysql-core";
import { and, eq, sql ,desc} from "drizzle-orm";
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
import { recalculateBillAmount } from "../../payment/application/bill_service";
import type { MySql2PreparedQueryHKT, MySql2QueryResultHKT } from "drizzle-orm/mysql2";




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

export type AddMemberFeeResult = {
  billId: number;
  billDetailId: number;
  //ticketId: number;
};

/**
 * Agrega la cuota de membresía de un nuevo miembro a la factura PENDING
 * existente para la misma membresía. 
 *
 * Pasos:
 * 1) Con newMemberId, obtiene su membershipId activo (endDate IS NULL).
 * 2) Busca el último membership_fee_ticket para esa membershipId (ordenado por startDate descendente).
 * 3) A partir de ese ticket, obtiene el billId desde billDetail.
 * 4) Verifica que la factura esté en estado PENDING.
 * 5) Obtiene el memberTypeId y costInMembershipFee del miembro nuevo.
 * 6) Inserta un nuevo billDetail en esa misma factura, con price=costInMembershipFee.
 * 7) Llama a recalculateBillAmount para actualizar el total de la factura.
 * 8) Inserta un nuevo membership_fee_ticket usando el nuevo billDetail.id, misma endDate del ticket de referencia,
 *    startDate = ahora, moratoriumApplied = false.
 *
 * @param newMemberId  ID del miembro recién agregado a la membresía.
 * @returns            Objeto con { billId, billDetailId, ticketId }.
 */
export async function addNewMemberFeeToMembership(
   tx: MySqlTransaction<MySql2QueryResultHKT, MySql2PreparedQueryHKT, any, any>,
  newMemberId: number
): Promise<AddMemberFeeResult> {
  //return await db.transaction(async (tx) => {
    // 1) Obtener membershipId del miembro nuevo, filtrando por endDate IS NULL
    const [mxm] = await tx
      .select({ membershipId: membershipXMember.membershipId })
      .from(membershipXMember)
      .where(
        and(
          eq(membershipXMember.memberId, newMemberId),
          sql`${membershipXMember.endDate} IS NULL`
        )
      )
      .limit(1);
    if (!mxm) {
      console.log("mxm not found " );
      throw new Error("Membresía activa no encontrada para el miembro proporcionado");
    }
    const membershipId = mxm.membershipId;
    console.log("mxm found ",mxm );
    // 2) Obtener el último membership_fee_ticket de esa membresía
    const [lastTicket] = await tx
      .select({
        billDetailId: membershipFeeTicket.id,
        endDate: membershipFeeTicket.endDate,
      })
      .from(membershipFeeTicket)
      .where(eq(membershipFeeTicket.membershipId, membershipId))
      .orderBy(desc(membershipFeeTicket.startDate))
      .limit(1);
    if (!lastTicket) {
      throw new Error("No existe ningún ticket previo para esta membresía");
    }
    const referenceBillDetailId = lastTicket.billDetailId;
    const referenceEndDate = lastTicket.endDate;
console.log("lastTicket",lastTicket );
    // 3) Obtener el billId desde billDetail
    const [refBD] = await tx
      .select({ billId: billDetail.billId })
      .from(billDetail)
      .where(eq(billDetail.id, referenceBillDetailId));
    if (!refBD) {
      throw new Error("BillDetail de referencia no encontrado");
    }
    const billId = refBD.billId;
console.log("refBD",refBD );

    // 4) Verificar que la factura esté en estado PENDING
    const [b] = await tx
      .select({ status: bill.status })
      .from(bill)
      .where(eq(bill.id, billId));
    if (!b) {
      throw new Error("Factura no encontrada");
    }
    if (b.status !== "PENDING") {
      throw new Error("La factura no está en estado PENDING");
    }

    // 5) Obtener memberTypeId y costo del miembro nuevo
    const [mRow] = await tx
      .select({ memberTypeId: member.memberTypeId })
      .from(member)
      .where(eq(member.id, newMemberId));
    if (!mRow) {
      throw new Error("Miembro no encontrado");
    }
    const newMemberTypeId = mRow.memberTypeId;

    const [mt] = await tx
      .select({
        cost: memberType.costInMembershipFee,
        name: memberType.name,
      })
      .from(memberType)
      .where(eq(memberType.id, newMemberTypeId));
    if (!mt) {
      throw new Error("MemberType no encontrado");
    }
    const cost = mt.cost;
    const typeName = mt.name;
console.log("mt",mt );
    // 6) Insertar nuevo billDetail en la misma factura
    const description = `CUOTA ADICIONAL ${typeName} - MIEMBRO ${newMemberId}`;
    const bdDto = {
      billId,
      price: cost.toFixed(2),
      discount: "0.00",
      finalPrice: cost.toFixed(2),
      description,
    };
    const [newBD] = await tx.insert(billDetail).values(bdDto).$returningId();
    if (!newBD) {
      throw new Error("No se creó el nuevo BillDetail");
    }
    const newBillDetailId = newBD.id;
console.log("bdDto",bdDto, " ",newBD  );
    // 7) Recalcular monto de la factura
    await recalculateBillAmount( tx, billId);
console.log("recalculado"  );

    // 8) Insertar nuevo membership_fee_ticket con mismo endDate de referencia
    const now = new Date();
    const ticketDto = {
      id: newBillDetailId,              // PK = billDetail.id
      membershipId,
      startDate: now,
      endDate: referenceEndDate,
      moratoriumApplied: false,
    };
console.log(" ticketDto ",ticketDto  );
    const [newTicket] = await tx
      .insert(membershipFeeTicket)
      .values(ticketDto)
      //.$returningId();
    if (!newTicket) {
      throw new Error("No se creó el MembershipFeeTicket");
    }
console.log("newTicket",newTicket, " ticketDto ",ticketDto  );

    return {
      billId,
      billDetailId: newBillDetailId,
      //ticketId: newTicket.id,
    };
  //});
}