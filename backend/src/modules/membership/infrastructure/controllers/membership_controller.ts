// controllers/membership_controller.ts
import type { Context } from 'hono';
import * as membershipService from '../../application/membership_service';
import { membershipInsertSchema } from '../../../../db/schema/Membership';
  export const getAll = async (c: Context) => {
    const event = await membershipService.getAllMemberships();
    if (!event) return c.notFound();
    return c.json(event);
  };

  export const getOne = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const event = await membershipService.getMembershipById(id);
    if (!event) return c.notFound();
    return c.json(event);
  };
  export const create = async (c: Context) => {
    const body = await c.req.json();
    const parsed = membershipInsertSchema.safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    const result = await membershipService.createMembership(parsed.data);
    return c.json(result, 201);
  };
  export const update = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const body = await c.req.json();
    const parsed = membershipInsertSchema.partial().safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    await membershipService.updateMembership(id, parsed.data);
    return c.body(null, 204);
  };
  export const remove = async (c: Context) => {
    const id = Number(c.req.param('id'));
    await membershipService.deleteMembership(id);
    return c.body(null, 204);
  };

// POST /membership-change-requests/suspend
export const sendSuspensionRequestByMember = async (c: Context) => {
  const body = await c.req.json();
  try {
    const created = await membershipService.sendSuspensionRequestByMember(body);
    return c.json(created, 201);
  } catch (err: any) {
    return c.json({ error: err.message }, 400);
  }
};

// POST /membership-change-requests/disaffiliate
export const sendAnulationRequestByMember = async (c: Context) => {
  const body = await c.req.json();
  try {
    const created = await membershipService.sendDisaffiliationRequestByMember(body);
    return c.json(created, 201);
  } catch (err: any) {
    return c.json({ error: err.message }, 400);
  }
};
/** Devuelve todas las solicitudes de cambio de membresía */
  export const getAllChangeRequests = async (c: Context) => {
    try {
      const list = await membershipService.getAllChangeRequests();
      return c.json(list);
    } catch (err: any) {
      return c.json({ error: err.message }, 500);
    }
  };

  export const getChangeRequestDetail = async (c: Context) => {
  const id = Number(c.req.param("id"));
  if (isNaN(id)) {
    return c.json({ error: "ID inválido" }, 400);
  }
  try {
    const detail = await membershipService.getChangeRequestDetailById(id);
    return c.json(detail);
  } catch (err: any) {
    return c.json(
      { error: err.message },
      err.message === "ChangeRequest no encontrada" ? 404 : 500
    );
  }
};

// POST /:id/approve
export const approveChangeRequestByManager = async (c: Context) => {
  const id = Number(c.req.param("id"));
  try {
    const res = await membershipService.approveChangeRequest(id);
    return c.json(res);
  } catch (e: any) {
    return c.json({ error: e.message }, 400);
  }
};

// POST /:id/reject
export const rejectChangeRequestByManager = async (c: Context) => {
  const id = Number(c.req.param("id"));
  try {
    const res = await membershipService.rejectChangeRequest(id);
    return c.json(res);
  } catch (e: any) {
    return c.json({ error: e.message }, 400);
  }
};
/**
 * Handler para que el responsable cree y apruebe un cambio de membresía
 * POST /membership-change-requests/manager
 */
export const managerCreate = async (c: Context) => {
  const body = await c.req.json();
  try {
    const created = await membershipService.createAndApproveChangeRequestByManager(body);
    return c.json(created, 201);
  } catch (err: any) {
    return c.json({ error: err.message }, 400);
  }
};

  
          