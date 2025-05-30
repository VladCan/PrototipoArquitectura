// application/member_service.ts
import { db } from "../../../db";
import { member, memberInsertSchema, memberSelectSchema, memberUpdateSchema } from "../../../db/schema/Member";
import { eq, like,and, sql } from "drizzle-orm";
import type { SearchMembersDto } from "../dto/SearchMembersDto";
import type { MemberSummary } from "../dto/MemberSumaryForOp";
import { memberType } from "../../../db/schema/MemberType";
import { user } from "../../../db/schema/User";
import { auth } from "../../../db/schema/Auth";
import { membership } from "../../../db/schema/Membership";
import { membershipXMember } from "../../../db/schema/MembershipXMember";

/** Devuelve todos los miembros */
export const getAllMembers = () => {
  return db.select().from(member);
};

/** Devuelve un miembro por su ID (usuario.id), o null si no existe */
export const getMemberById = async (id: number) => {
  const [row] = await db
    .select()
    .from(member)
    .where(eq(member.id, id));
  return row || null;
};

/** Crea un nuevo miembro */
export const createMember = async (data: typeof memberInsertSchema._input) => {
  // 1) Validar y filtrar
  const parsed = memberInsertSchema.parse(data);

    // 2) Normalizar el campo isActive para que nunca sea undefined
  const { isActive,id, ...rest } = parsed;
  const insertPayload = {
     id,
    ...rest,
    // si no viene, asumimos 'true' o 'false' según tu lógica de negocio
    isActive: isActive ?? false,
  };

  // 3) Insertar; no necesitamos returningId porque 'id' ya lo conocemos
  await db.insert(member).values(insertPayload);

  // 3) Recuperar y devolver
  const [created] = await db
    .select()
    .from(member)
    .where(eq(member.id, id));
  return created;
};

/** Actualiza un miembro existente */
export const updateMember = async (
  id: number,
  data: Partial<typeof memberUpdateSchema._input>
) => {
  // 1) Validar cambios
  const parsed = memberUpdateSchema.parse(data);

  // 2) Ejecutar update
  await db
    .update(member)
    .set(parsed)
    .where(eq(member.id, id));
};

/** Elimina un miembro por su ID */
export const deleteMember = async (id: number) => {
  await db
    .delete(member)
    .where(eq(member.id, id));
};


/**
 * Busca miembros de tipo "TITULAR" según criterios opcionales.
 * Cada campo se usa con LIKE '%valor%' si se provee.
 * Además devuelve el ID de la membresía activa (endDate IS NULL).
 */
export const searchTitularMembers = async (
  criteria: SearchMembersDto
): Promise<MemberSummary[]> => {
  
  // `Parameters<typeof and>` es un tuple type [cond1, cond2, ...]
  const conds: Parameters<typeof and> = [
    eq(memberType.name, "TITULAR"),
    sql`membership_x_member.end_date IS NULL`,
  ];

  if (criteria.lastName) {
    conds.push(like(user.lastname, `%${criteria.lastName}%`));
  }
  if (criteria.name) {
    conds.push(like(user.name, `%${criteria.name}%`));
  }
  if (criteria.subCode) {
    conds.push(like(member.subCode, `%${criteria.subCode}%`));
  }
  if (criteria.email) {
    conds.push(like(auth.email, `%${criteria.email}%`));
  }
  if (criteria.documentType) {
    conds.push(like(user.documentType, `%${criteria.documentType}%`));
  }
  if (criteria.documentId) {
    conds.push(like(user.documentID, `%${criteria.documentId}%`));
  }

  return await db
    .select({
      membershipId: membership.id,
      subCode:      member.subCode,
      fullName:     sql<string>`CONCAT(${user.name}, ' ', ${user.lastname})`,
      documentType: user.documentType,
      documentId:   user.documentID,
      email:        auth.email,
    })
    .from(member)
    .innerJoin(memberType,   eq(memberType.id, member.memberTypeId))
    .innerJoin(user,         eq(user.id, member.id))
    .innerJoin(auth,         eq(auth.id, user.accountID))
    .innerJoin(
      membershipXMember,
      eq(membershipXMember.memberId, member.id)
    )
    .innerJoin(
      membership,
      eq(membership.id, membershipXMember.membershipId)
    )
    // Pasamos un solo argumento and(...conds)
    .where(and(...conds));
};

/**
 * Dado el accountID (Auth.sub del JWT), verifica si el miembro
 * asociado ya pagó la cuota de ingreso.
 *
 * - Si la membresía está en PRE_ADMITTED, retorna false (no pagó).
 * - En cualquier otro estado (ACTIVE, ON_REVISION, ENDED), retorna true.
 */
export const checkFirstPaymentPending = async (
  accountID: number
): Promise<boolean> => {
  // 1) Leer el usuario por accountID
  const [usrRow] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.accountID, accountID));

  // Si no existe user o el id no es un número válido → no pagó
  const userId = usrRow?.id;
  if (typeof userId !== "number") {
    return false;
  }

  // 2) Leer el membershipXMember activo (endDate IS NULL)
  const [mxmRow] = await db
    .select({ membershipId: membershipXMember.membershipId })
    .from(membershipXMember)
    .where(
      sql`${membershipXMember.memberId} = ${userId} AND ${membershipXMember.endDate} IS NULL`
    );

  const membershipId = mxmRow?.membershipId;
  if (typeof membershipId !== "number") {
    return false;
  }

  // 3) Leer el estado de esa membresía
  const [membRow] = await db
    .select({ state: membership.state })
    .from(membership)
    .where(eq(membership.id, membershipId));

  const state = membRow?.state;
  if (typeof state !== "string") {
    return false;
  }

  // 4) Si está PRE_ADMITTED → todavía no pagó; en otro caso sí
  return state !== "PRE_ADMITTED";
};