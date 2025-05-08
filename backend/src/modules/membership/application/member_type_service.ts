// application/member_type_service.ts
import { db } from "../../../db";
import { memberType } from "../../../db/schema/MemberType";
import {
  memberTypeInsertSchema,
 // memberTypeSelectSchema,
  memberTypeUpdateSchema,
} from "../../../db/schema/MemberType";
import { eq } from "drizzle-orm";

export const getAllMemberTypes = () =>
  db.select().from(memberType);

export const getMemberTypeById = (id: number) =>
  db
    .select()
    .from(memberType)
    .where(eq(memberType.id, id))
    .then((rows) => rows[0] || null);

export const createMemberType = async (data: typeof memberTypeInsertSchema._input) => {
  // valida y filtra según Zod
  const parsed = memberTypeInsertSchema.parse(data);

  // inserta y devuelve el objeto completo
  const newId = await db
    .insert(memberType)
    .values(parsed)
    .$returningId()
    .then((res) => res[0]);
    if (!newId?.id) {
        throw new Error("Failed to retrieve the inserted event ID.");
      }
  const [created] = await db
    .select()
    .from(memberType)
    .where(eq(memberType.id, newId.id));
  return created;
};

export const updateMemberType = async (
  id: number,
  data: Partial<typeof memberTypeUpdateSchema._input>
) => {
  const parsed = memberTypeUpdateSchema.parse(data);
  await db
    .update(memberType)
    .set(parsed)
    .where(eq(memberType.id, id));
};

export const deleteMemberType = (id: number) =>
  db
    .delete(memberType)
    .where(eq(memberType.id, id));
