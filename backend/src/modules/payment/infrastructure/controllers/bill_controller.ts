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
export const fetchAdmissionFee = async (c: Context) => {
  const jwt = c.get("account") as { sub: number };
  console.log("el jwt que llegó es, ",jwt);
  if (!jwt?.sub) return c.json({ error: "No autenticado" }, 401);

  try {
    const info = await billService.getAdmissionFee(jwt.sub);
    return c.json(info);
  } catch (err: any) {
    console.log("el problema es ", err);
    return c.json({ error: err.message }, 404);
  }
};

export const pay = async (c: Context) => {
  try {
    const body = await c.req.json();
    const result = await billService.payBill(body);
    return c.json(result, 200);
  } catch (err: any) {
    return c.json({ error: err.message }, 400);
  }
};

export const payAdmissionFee = async (c: Context) => {
  try {
    const jwt = c.get("account") as { sub: number };
  if (!jwt?.sub) return c.json({ error: "No autenticado" }, 401);
  
    const body = await c.req.json();
    const result = await billService.payAdmissionFee(body,jwt.sub);
    return c.json(result, 200);
  } catch (err: any) {
    return c.json({ error: err.message }, 400);
  }
};     