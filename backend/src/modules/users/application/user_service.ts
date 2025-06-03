// application/user_service.ts
import { db } from "../../../db";
import { user, userInsertSchema, userSelectSchema, userUpdateSchema } from "../../../db/schema/User";
import { eq } from "drizzle-orm";

/**
 * Devuelve todos los usuarios
 */

export const getAllUsers = () => {
  return db.select().from(user);
};

/**
 * Devuelve un usuario por su ID, o null si no existe
 */
export const getUserById = async (id: number) => {
  const [row] = await db
    .select()
    .from(user)
    .where(eq(user.id, id));
  return row || null;
};

/**
 * Crea un nuevo usuario
 */
export const createUser = async (data: typeof userInsertSchema._input) => {
  // 1) Validar y filtrar con Zod
  const parsed = userInsertSchema.parse(data);

  // 2) Insertar y obtener el nuevo ID
  const [newId] = await db
    .insert(user)
    .values(parsed)
    .$returningId();

  if (!newId) {
    throw new Error("No se pudo crear el usuario");
  }

  // 3) Recuperar y retornar el registro completo
  const [created] = await db
    .select()
    .from(user)
    .where(eq(user.id, newId.id));
  return created;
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
