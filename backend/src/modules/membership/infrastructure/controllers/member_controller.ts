// controllers/member_controller.ts
import type { Context } from "hono";
import * as memberService from "../../application/member_service";
import { memberInsertSchema, memberUpdateSchema } from "../../../../db/schema/Member";

export const getAll = async (c: Context) => {
  const list = await memberService.getAllMembers();
  return c.json(list);
};

export const getOne = async (c: Context) => {
  const id = Number(c.req.param("id"));
  const item = await memberService.getMemberById(id);
  if (!item) return c.notFound();
  return c.json(item);
};

export const create = async (c: Context) => {
  const body = await c.req.json();
  const parsed = memberInsertSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }
  const created = await memberService.createMember(parsed.data);
  return c.json(created, 201);
};

export const update = async (c: Context) => {
  const id = Number(c.req.param("id"));
  const body = await c.req.json();
  const parsed = memberUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }
  await memberService.updateMember(id, parsed.data);
  return c.body(null, 204);
};

export const remove = async (c: Context) => {
  const id = Number(c.req.param("id"));
  await memberService.deleteMember(id);
  return c.body(null, 204);
};
