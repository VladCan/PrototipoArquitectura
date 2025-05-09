import type { Context } from 'hono';
import * as membership_application_service from '../../application/membership_application_service';
import { membershipApplication, membershipApplicationInsertSchema } from '../../../../db/schema/MembershipApplication';
import { createMembershipApplicationSchema } from '../../dto/CreateMembershipApplicationDto';

import { z } from "zod";
import { db } from "../../../../db";


export const createNew = async (c: Context) => {
  const body = await c.req.json();
  const parsed = createMembershipApplicationSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  try {
    const result = await membership_application_service.createMembershipApplication(
      parsed.data
    );
    return c.json(result, 201);
  } catch (err: any) {
    return c.json({ error: err.message }, 400);
  }
};

// (Opcionales: podrías exponer getAll, getOne, etc.)
export const getAll = async (c: Context) => {
  const all = await db.select().from(membershipApplication); // si agregas este método en el service
  return c.json(all);
};

export const getMembershipApplications = async (c: Context) => {
  try {
    const list: membership_application_service.MembershipRequestSummary[] = await membership_application_service.getMembershipApplications();
    return c.json(list);
  } catch (err: any) {
    return c.json({ error: err.message }, 500);
  }
};
export const approve = async (c: Context) => {
  const id = Number(c.req.param("id"));
  try {
    const app = await membership_application_service.approveMembershipApplication(id);
    return c.json(app);
  } catch (err: any) {
    return c.json({ error: err.message }, 400);
  }
};