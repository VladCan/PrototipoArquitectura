// application/user_service.ts
import { db } from "../../../db";
import { member, memberInsertSchema, memberSelectSchema, memberUpdateSchema } from "../../../db/schema/Member";
import { createMemberSchema } from "../../users/domain/member";
import type { CreateMember } from "../../users/domain/member";
import { eq } from "drizzle-orm";

/**
 * Devuelve todos los usuarios
 */
export const getAllUsers = () => {
  return db.select().from(member);
};

/**
 * Devuelve un usuario por su ID, o null si no existe
 */
export const getUserById = async (id: number) => {
  const [row] = await db
    .select()
    .from(member)
    .where(eq(member.id, id));
  return row || null;
};

/**
 * Crea un nuevo usuario
 */
export const createUser = async (data: CreateMember) => {
  // 1) Validar y filtrar con Zod
  const parsed = createMemberSchema.parse(data);

  // 2) Insertar y obtener el nuevo ID
  
  const insertId = await db
        .insert(member)
        .values(parsed)
        .$returningId()
        .then((res) => res[0]);
    
      if (!insertId) {
        throw new Error("No se pudo obtener el ID de la reserva creada.");
      }

  // 3) Recuperar y retornar el registro completo
  const [createdMember] = await db
    .select()
    .from(member)
    .where(eq(member.id, insertId.id));
  return createdMember;
};

/**
 * Actualiza un usuario existente
 */
export const updateUser = async (
  id: number,
  data: Partial<typeof userUpdateSchema._input>
) => {
  // 1) Validar cambios permitidos
  const parsed = userUpdateSchema.parse(data);

  // 2) Ejecutar update
  await db
    .update(user)
    .set(parsed)
    .where(eq(user.id, id));
};

/**
 * Elimina un usuario por su ID
 */
export const deleteUser = async (id: number) => {
  await db
    .delete(user)
    .where(eq(user.id, id));
};
