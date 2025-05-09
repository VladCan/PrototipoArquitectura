import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'

import { db } from '../db'
import { academy as academyTable } from '../db/schema/Academy'
import { eq } from 'drizzle-orm'

const academySchema = z.object({
    id: z.number().int().positive().min(1),
    name: z.string().min(1),
    inscriptionPriceMember: z.string(),
    inscriptionPriceGuest: z.string(),
    capacity: z.number().int().min(1),
    description: z.string().optional(),
    allowOutsiders: z.boolean()
})

type Academy = z.infer<typeof academySchema>

const createPostSchema = academySchema.omit({ id: true })

export const academyRoutes = new Hono()
    .get('/', async (c) => {
        const academies = await db.select().from(academyTable)
        return c.json(academies)
    })
    .post('/', zValidator("json", createPostSchema), async (c) => {
        const academy = await c.req.valid('json');
        const result = await db.insert(academyTable).values(
            {
                ...academy,
            }
        ).$returningId()
        c.status(201)
        return c.json({ id: result })
    })
    .get("/:id", async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const academy = await db.select().from(academyTable).where(eq(academyTable.id, id)).then(res => res[0]);
        if (!academy) {
            return c.notFound()
        }
        return c.json({ academy })
    })
    .delete("/:id", async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const academy = await db.select({ id: academyTable.id }).from(academyTable).where(eq(academyTable.id, id)).then(res => res[0]?.id);
        if (!academy) {
            return c.notFound()
        }
        await db.delete(academyTable).where(eq(academyTable.id, id))
        return c.json({ academy: academy })
    })
    .put("/:id", zValidator("json", createPostSchema), async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const academy = await db.select({ id: academyTable.id }).from(academyTable).where(eq(academyTable.id, id)).then(res => res[0]?.id);
        if (!academy) {
            return c.notFound()
        }
        const updatedAcademy = await c.req.valid('json');
        await db.update(academyTable).set({
            ...updatedAcademy,
        }).where(eq(academyTable.id, id))
        return c.json({ academy: updatedAcademy })
    })