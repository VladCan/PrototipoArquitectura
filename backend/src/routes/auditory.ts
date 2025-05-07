import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { z } from 'zod'

import { db } from '../db'
import { academyCourse as academyCourseTable } from '../db/schema/AcademyCourse'
import { academy as academyTable } from '../db/schema/Academy'
import { academyInscription as academyInscriptionTable } from '../db/schema/AcademyInscription'
import { inscriptionXUser as inscriptionXUserTable } from '../db/schema/InscriptionXUser'
import { auditory as auditoryTable } from '../db/schema/Auditory'   
import { auth as authTable } from '../db/schema/Auth'


import { eq } from 'drizzle-orm'
import { action } from '../shared/enums/Action'

const auditorySchema = z.object({
    id: z.number().int().positive().min(1),
    tableChanged: z.string(),
    fieldChanged: z.string(),
    previousValue: z.string(),
    postValue: z.string(),
    idRowModifiedOrCreated: z.number().int().positive(),
    dateHour: z.string(),
    action: z.enum(action),//mysqlEnum('action', Action).notNull(),
    accountId: z.number().int().positive().min(1),  
})

type Auditory = z.infer<typeof auditorySchema>

const createPostSchema = auditorySchema.omit({ id: true })

export const auditoryRoute = new Hono()
    .get('/', async (c) => {
        const academies = await db.select().from(academyInscriptionTable)
        return c.json(academies)
    })
    .post('/', zValidator("json", createPostSchema), async (c) => {
        const auditory = await c.req.valid('json')
        const account = await db.select({
            id: authTable.id
        }).from(authTable).where(eq(authTable.id, auditory.accountId)).then(res => res[0]?.id)

        if (!account) {
            return c.json({ error: 'Account not found' }, 404)
        }

        const result = await db.insert(auditoryTable).values({
            ...auditory,
            dateHour: new Date(auditory.dateHour),
        }).$returningId()
        c.status(201)
        return c.json({ id: result })
    })
    .get("/:id", async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const auditory = await db.select().from(auditoryTable).where(eq(auditoryTable.id, id)).then(res => res[0]);
        if (!auditory) {
            return c.notFound()
        }
        return c.json({ auditory })
    })
    .delete("/:id", async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const auditory = await db.select({ id: auditoryTable.id }).from(auditoryTable).where(eq(auditoryTable.id, id)).then(res => res[0]?.id);
        if (!auditory) {
            return c.notFound()
        }
        await db.delete(auditoryTable).where(eq(auditoryTable.id, id))
        return c.json({ auditory: auditory })
    })
    .put("/:id", zValidator("json", createPostSchema), async (c) => {
        const id = Number.parseInt(c.req.param("id"));
        const auditory = await db.select({ id: auditoryTable.id }).from(auditoryTable).where(eq(auditoryTable.id, id)).then(res => res[0]?.id);
        if (!auditory) {
            return c.notFound()
        }
        const updatedAuditory = await c.req.valid('json');

        const account = await db.select({
            id: authTable.id
        }).from(authTable).where(eq(authTable.id, updatedAuditory.accountId)).then(res => res[0]?.id)
        if (!account) {
            return c.json({ error: 'Account not found' }, 404)
        }


        await db.update(auditoryTable).set({
            ...updatedAuditory,
            dateHour: new Date(updatedAuditory.dateHour),
        }).where(eq(auditoryTable.id, id))
        
        return c.json({ auditory: updatedAuditory })
    })