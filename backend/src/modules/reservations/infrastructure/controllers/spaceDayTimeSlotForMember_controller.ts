import type { Context } from 'hono';
import * as spaceDayTimeSlotForMemberService from '../../application/spaceDayTimeSlotForMember_service';
import { spaceDayTimeSlotForMemberInsertSchema } from '../../../../db/schema/SpaceDayTimeSlotForMember';

export const getAll = async (c: Context) => {
    const spaces = await spaceDayTimeSlotForMemberService.getAllSpaceDayTimeSlotForMember();
    return c.json(spaces);
  };
  export const getOne= async (c: Context) => {
    const id = Number(c.req.param('id'));
    const space = await spaceDayTimeSlotForMemberService.getAllSpaceDayTimeSlotForMemberById(id);
    if (!space) return c.notFound();
    return c.json(space);
  };
  export const create = async (c: Context) => {
    const body = await c.req.json();
    const parsed = spaceDayTimeSlotForMemberInsertSchema.safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    const result = await spaceDayTimeSlotForMemberService.createAllSpaceDayTimeSlotForMember(parsed.data);
    return c.json(result, 201);
  };
  export const update = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const body = await c.req.json();
    const parsed = spaceDayTimeSlotForMemberInsertSchema.partial().safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    await spaceDayTimeSlotForMemberService.updateSpaceDayTimeSlotForMember(id, parsed.data);
    return c.body(null, 204);
  };
  export const remove = async (c: Context) => {
    const id = Number(c.req.param('id'));
    await spaceDayTimeSlotForMemberService.deleteSpaceDayTimeSlotForMember(id);
    return c.body(null, 204);
  };
          