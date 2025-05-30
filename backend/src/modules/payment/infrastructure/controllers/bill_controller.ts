import type { Context } from 'hono';
import * as billService from '../../application/bill_service';
import { billInsertSchema } from '../../../../db/schema/Bill';
export const getAll = async (c: Context) => {
    const reservations = await billService.getAllBill();
    return c.json(reservations);
  };
  export const getOne= async (c: Context) => {
    const id = Number(c.req.param('id'));
    const reservation = await billService.getBillById(id);
    if (!reservation) return c.notFound();
    return c.json(reservation);
  };
  export const create = async (c: Context) => {
    const body = await c.req.json();
    const parsed = billInsertSchema.safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    const result = await billService.createBill(parsed.data);
    return c.json(result, 201);
  };
  export const update = async (c: Context) => {
    const id = Number(c.req.param('id'));
    const body = await c.req.json();
    const parsed = billInsertSchema.partial().safeParse(body);
    if (!parsed.success) {
      return c.json({ error: parsed.error.flatten() }, 400);
    }
  
    await billService.updateBill(id, parsed.data);
    return c.body(null, 204);
  };
  export const remove = async (c: Context) => {
    const id = Number(c.req.param('id'));
    await billService.deletebillTable(id);
    return c.body(null, 204);
  };

  export const recalculate = async (c: Context) => {
  const id = Number(c.req.param("id"));
  if (isNaN(id)) {
    return c.json({ error: "ID inválido" }, 400);
  }

  try {
    const finalAmount = String(await billService.recalculateBillAmount(id));
    return c.json({ billId: id, finalAmount });
  } catch (err: any) {
    return c.json({ error: err.message }, 500);
  }
};
          