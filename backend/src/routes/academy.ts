import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'

import { db } from '../db'
import { academy as academyTable } from '../db/schema/Academy'

const academySchema = z.object({
        id: z.number().int().positive().min(1),
        name: z.string().min(1),
        inscriptionPrice: z.string(),
        capacity: z.number().int().min(1),
        description: z.string().optional(),
        allowOutsiders: z.boolean()
})

type Academy = z.infer<typeof academySchema>

const createPostSchema = academySchema.omit({ id: true })

export const academyRoute = new Hono()
    .get('/academy', async (c) => {
        const academies = await db.select().from(academyTable)
        return c.json(academies)
    })
    .post('/insert-academy', zValidator("json", createPostSchema), async (c) => {
        const academy = await c.req.valid('json');  
        const result = await db.insert(academyTable).values(
            {
                ...academy,
            }
        ).$returningId()
        c.status(201)
        return c.json({ id: result })
    })