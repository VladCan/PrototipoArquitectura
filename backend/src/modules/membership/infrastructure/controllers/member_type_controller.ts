import type { Context } from "hono";
import * as service from "../../application/member_type_service";
import {
  memberTypeInsertSchema,
  memberTypeUpdateSchema,
} from "../../../../db/schema/MemberType";

export const getAll = async (c: Context) => {
  const list = await service.getAllMemberTypes();
  return c.json(list);
};

export const getOne = async (c: Context) => {
  const id = Number(c.req.param("id"));
  const item = await service.getMemberTypeById(id);
  if (!item) return c.notFound();
  return c.json(item);
};

export const create = async (c: Context) => {
  const body = await c.req.json();
  const parsed = memberTypeInsertSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }
  const created = await service.createMemberType(parsed.data);
  return c.json(created, 201);
};

export const update = async (c: Context) => {
  const id = Number(c.req.param("id"));
  const body = await c.req.json();
  const parsed = memberTypeUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }
  await service.updateMemberType(id, parsed.data);
  return c.body(null, 204);
};

export const remove = async (c: Context) => {
  const id = Number(c.req.param("id"));
  await service.deleteMemberType(id);
  return c.body(null, 204);
};
