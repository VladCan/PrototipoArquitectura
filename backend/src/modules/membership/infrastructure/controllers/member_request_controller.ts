// controllers/member_request_controller.ts
import type { Context } from "hono";
import * as memberRequestService from "../../application/member_request_service";
import { memberRequest, memberRequestInsertSchema } from "../../../../db/schema/MemberRequest";
import { z } from "zod";
import { db } from "../../../../db";
const createSchema = z.object({
  reason: z.string().min(1).max(50),
  submissionDate: z.coerce.date().optional(),
  requestState: z.string().optional(),
  newMemberDocumentType: z.string().min(1).max(50),
  newMemberDocumentId: z.string().min(1).max(50),
  newMemberName: z.string().min(1).max(50),
  newMemberLastName: z.string().min(1).max(50),
  memberTypeName: z.string().min(1).max(50),
});

export const createNew = async (c: Context) => {
  const body = await c.req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  try {
    const result = await memberRequestService.createNewMemberRequest(
      parsed.data
    );
    return c.json(result, 201);
  } catch (err: any) {
    return c.json({ error: err.message }, 400);
  }
};

// (Opcionales: podrías exponer getAll, getOne, etc.)
export const getAll = async (c: Context) => {
  const all = await db.select().from(memberRequest); // si agregas este método en el service
  return c.json(all);
};
