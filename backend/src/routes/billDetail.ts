import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'

import { db } from '../db'
import { academyCourse as academyCourseTable } from '../db/schema/AcademyCourse'
import { academy as academyTable } from '../db/schema/Academy'
import { academyInscription as academyInscriptionTable } from '../db/schema/AcademyInscription'
import { inscriptionXUser as inscriptionXUserTable } from '../db/schema/InscriptionXUser'
import { billDetail as billDetailTable } from '../db/schema/BillDetail' 
import { eq } from 'drizzle-orm'

const billDetailSchema = z.object({
    id: z.number().int().positive().min(1),
    billId: z.number().int().positive().min(1),
    price: z.string(),
    discount: z.string(),
    finalPrice: z.string(),
    description: z.string().optional(),
})

type billDetail = z.infer<typeof billDetailSchema>

const createPostSchema = billDetailSchema.omit({ id: true })

export const academyInscriptionRoute = new Hono()
    .get('/', async (c) => {
        const academies = await db.select().from(academyInscriptionTable)
        return c.json(academies)
    })
    .post('/', zValidator("json", createPostSchema), async (c) => {
        const academyInscription = await c.req.valid('json')
        const academy = await db.select({
            id: academyTable.id
        }).from(academyTable).where(eq(academyTable.id, academyInscription.academyId)).then(res => res[0]?.id)

        if (!academy) {
            return c.json({ error: 'Academy not found' }, 404)
        }

        const inscriptionXUser = await db.select({
            id: inscriptionXUserTable.id
        }).from(inscriptionXUserTable).where(eq(inscriptionXUserTable.id, academyInscription.inscriptionXUserId)).then(res => res[0]?.id)
        if (!inscriptionXUser) {
            return c.json({ error: 'InscriptionXUser not found' }, 404)
        }

        const result = await db.insert(academyInscriptionTable).values({
            ...academyInscription,
        }).$returningId()
        c.status(201)
        return c.json({ id: result })
    })
    .get("/:id", async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const academyInscription = await db.select().from(academyInscriptionTable).where(eq(academyInscriptionTable.id, id)).then(res => res[0]);
        if (!academyInscription) {
            return c.notFound()
        }
        return c.json({ academyInscription })
    })
    .delete("/:id", async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const academyInscription = await db.select({ id: academyInscriptionTable.id }).from(academyInscriptionTable).where(eq(academyInscriptionTable.id, id)).then(res => res[0]?.id);
        if (!academyInscription) {
            return c.notFound()
        }
        await db.delete(academyInscriptionTable).where(eq(academyInscriptionTable.id, id))
        return c.json({ academyInscription: academyInscription })
    })
    .put("/:id", zValidator("json", createPostSchema), async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const academyInscription = await db.select({ id: academyInscriptionTable.id }).from(academyInscriptionTable).where(eq(academyInscriptionTable.id, id)).then(res => res[0]?.id);
        if (!academyInscription) {
            return c.notFound()
        }
        const updatedAcademyInscription = await c.req.valid('json');

        const academy = await db.select({
            id: academyTable.id
        }).from(academyTable).where(eq(academyTable.id, updatedAcademyInscription.academyId)).then(res => res[0]?.id)
        if (!academy) {
            return c.json({ error: 'Academy not found' }, 404)
        }

        const inscriptionXUser = await db.select({
            id: inscriptionXUserTable.id
        }).from(inscriptionXUserTable).where(eq(inscriptionXUserTable.id, updatedAcademyInscription.inscriptionXUserId)).then(res => res[0]?.id)
        if (!inscriptionXUser) {
            return c.json({ error: 'InscriptionXUser not found' }, 404)
        }


        await db.update(academyInscriptionTable).set({
            ...updatedAcademyInscription,
        }).where(eq(academyInscriptionTable.id, id))
        
        return c.json({ academyInscription: updatedAcademyInscription })
    })