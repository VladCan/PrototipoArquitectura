import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'

import { db } from '../db'
import { academyCourse as academyCourseTable } from '../db/schema/AcademyCourse'
import { academy as academyTable } from '../db/schema/Academy'
import { eq } from 'drizzle-orm'

const academyCourseSchema = z.object({
    id: z.number().int().positive().min(1),
    name: z.string().min(1),
    startDate: z.string(),
    endDate: z.string(),
    description: z.string().optional(),
    academyId: z.number().int().positive().min(1),
})

type AcademyCourse = z.infer<typeof academyCourseSchema>

const createPostSchema = academyCourseSchema.omit({ id: true })

export const academyCourseRoute = new Hono()
    .get('/', async (c) => {
        const academies = await db.select().from(academyCourseTable)
        return c.json(academies)
    })
    .post('/', zValidator("json", createPostSchema), async (c) => {
        const academyCourse = await c.req.valid('json')
        const academy = await db.select({
            id: academyTable.id
        }).from(academyTable).where(eq(academyTable.id, academyCourse.academyId)).then(res => res[0]?.id)

        if (!academy) {
            return c.json({ error: 'Academy not found' }, 404)
        }

        const result = await db.insert(academyCourseTable).values({
            ...academyCourse,
            startDate: new Date(academyCourse.startDate),
            endDate: new Date(academyCourse.endDate),
        }).$returningId()
        c.status(201)
        return c.json({ id: result })
    })
    .get("/:id", async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const academyCourse = await db.select().from(academyCourseTable).where(eq(academyCourseTable.id, id)).then(res => res[0]);
        if (!academyCourse) {
            return c.notFound()
        }
        return c.json({ academyCourse })
    })
    .delete("/:id", async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const academyCourse = await db.select({ id: academyCourseTable.id }).from(academyCourseTable).where(eq(academyCourseTable.id, id)).then(res => res[0]?.id);
        if (!academyCourse) {
            return c.notFound()
        }
        await db.delete(academyCourseTable).where(eq(academyCourseTable.id, id))
        return c.json({ academyCourse: academyCourse })
    })
    .put("/:id", zValidator("json", createPostSchema), async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const academyCourse = await db.select(
            { id: academyCourseTable.id })
            .from(academyCourseTable).where(eq(academyCourseTable.id, id)).then(res => res[0]?.id);
        if (!academyCourse) {
            return c.notFound()
        }
        const updatedAcademyCourse = await c.req.valid('json');

        const academy = await db.select({
            id: academyTable.id
        }).from(academyTable).where(eq(academyTable.id, updatedAcademyCourse.academyId)).then(res => res[0]?.id)

        if (!academy) {
            return c.json({ error: 'Academy not found' }, 404)
        }

        await db.update(academyCourseTable).set({
            ...updatedAcademyCourse,
            startDate: new Date(updatedAcademyCourse.startDate),
            endDate: new Date(updatedAcademyCourse.endDate),
        }).where(eq(academyCourseTable.id, id))
        return c.json({ academyCourse: updatedAcademyCourse })
    })