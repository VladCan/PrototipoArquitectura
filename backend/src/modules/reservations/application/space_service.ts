// services/event_service.ts
import { db } from "../../../db";
import { space as spaceTable, spaceInsertSchema } from "../../../db/schema/Space";
import { eq } from "drizzle-orm";

export const getAllSpaces = () => db.select().from(spaceTable);

export const getSpaceById = (id: number) =>
  db
    .select()
    .from(spaceTable)
    .where(eq(spaceTable.id, id))
    .then((res) => res[0]);

export const createSpace = async (data: typeof spaceInsertSchema._input) => {
  const linkUrl = data.urlImage
    ? `${process.env.BACKEND_URL}/files/download/${data.urlImage}`
    : "http://localhost:3000/files/download/Placeholder.png";

  const insertId = await db
    .insert(spaceTable)
    .values({
      ...data,
      urlImage: linkUrl
    })
    .$returningId()
    .then((res) => res[0]);

  if (!insertId?.id) {
    throw new Error("Failed to retrieve the inserted space ID.");
  }
  const [createdSpace] = await db
    .select()
    .from(spaceTable)
    .where(eq(spaceTable.id, insertId.id));
  return createdSpace;
};
export const getSpacesByType = (type: 'LEISURE' | 'SPORTS') =>
  db
    .select()
    .from(spaceTable)
    .where(eq(spaceTable.type, type))
    .then((res) => res);

export const updateSpace = async (
  id: number,
  data: Partial<typeof spaceInsertSchema._input>
) => {

  await db
    .update(spaceTable)
    .set(
      {
        ...data,
      }
    )
    .where(eq(spaceTable.id, id));

  const updatedSpace = await db
    .select()
    .from(spaceTable)
    .where(eq(spaceTable.id, id));
  if (!updatedSpace.length) {
    throw new Error("Failed to update the space.");
  }

  return updatedSpace[0];
};

export const deleteSpace = (id: number) =>
  db.delete(spaceTable).where(eq(spaceTable.id, id));
