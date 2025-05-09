// services/member_service.ts
import { db } from "../../../db";
import { member, memberInsertSchema, memberSelectSchema, memberUpdateSchema } from "../../../db/schema/Member";
import { eq } from "drizzle-orm";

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
