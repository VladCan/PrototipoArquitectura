import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'

import { db } from '../db'
import { academyCourse as academyCourseTable } from '../db/schema/AcademyCourse'
import { academy as academyTable } from '../db/schema/Academy'
import { academyInscription as academyInscriptionTable } from '../db/schema/AcademyInscription'
import { inscriptionXUser as inscriptionXUserTable } from '../db/schema/InscriptionXUser'
import { billDetail, billDetail as billDetailTable } from '../db/schema/BillDetail' 
import { eq } from 'drizzle-orm'
import { bill as billTable } from '../db/schema/Bill'


const billDetailSchema = z.object({
    id: z.number().int().positive().min(1),
    billId: z.number().int().positive().min(1),
    price: z.string(),
    discount: z.string(),
    finalPrice: z.string(),
    description: z.string().optional(),
})

type BillDetail = z.infer<typeof billDetailSchema>

const createPostSchema = billDetailSchema.omit({ id: true })

export const billDetailRoute = new Hono()
    .get('/', async (c) => {
        const academies = await db.select().from(billDetailTable)
        return c.json(academies)
    })
    .post('/', zValidator("json", createPostSchema), async (c) => {
        const billDetail = await c.req.valid('json')
        const bill = await db.select({
            id: billTable.id
        }).from(billTable).where(eq(billTable.id, billDetail.billId)).then(res => res[0]?.id)

        if (!bill) {
            return c.json({ error: 'Bill not found' }, 404)
        }

        const result = await db.insert(billDetailTable).values({
            ...billDetail,
        }).$returningId()
        c.status(201)
        return c.json({ id: result })
    })
    .get("/:id", async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const billDetail = await db.select().from(billDetailTable).where(eq(billDetailTable.id, id)).then(res => res[0]);
        if (!billDetail) {
            return c.notFound()
        }
        return c.json({ billDetail })
    })
    .delete("/:id", async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const billDetail = await db.select({ id: billDetailTable.id }).from(billDetailTable).where(eq(billDetailTable.id, id)).then(res => res[0]?.id);
        if (!billDetail) {
            return c.notFound()
        }
        await db.delete(billDetailTable).where(eq(billDetailTable.id, id))
        return c.json({ billDetail: billDetail })
    })
    .put("/:id", zValidator("json", createPostSchema), async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const billDetail = await db.select({ id: billDetailTable.id }).from(billDetailTable).where(eq(billDetailTable.id, id)).then(res => res[0]?.id);
        if (!billDetail) {
            return c.notFound()
        }
        const updatedBillDetail = await c.req.valid('json');

        const bill = await db.select({
            id: billTable.id
        }).from(billTable).where(eq(billTable.id, updatedBillDetail.billId)).then(res => res[0]?.id)
        if (!bill) {
            return c.json({ error: 'Bill not found' }, 404)
        }

        await db.update(billDetailTable).set({
            ...updatedBillDetail,
        }).where(eq(billDetailTable.id, id))
        
        return c.json({ billDetail: updatedBillDetail })
    })