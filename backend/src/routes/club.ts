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
import { club as clubTable } from '../db/schema/Club'

const clubSchema = z.object({
    id: z.number().int().positive().min(1),
    name: z.string(),
    slogan: z.string(),
    logoUrl: z.string(),
    moratoriumRate: z.string(),
    maxMemberReservationHoursPerDayAndSpace: z.number(),
    maxMemberReservationHoursPerDay: z.number(),
    maxGuestsNumberPerMonth: z.number(),
    devolutionReservationRate: z.string(),
    devolutionEventInscriptionRate: z.string(),
    devolutionAcademyInscriptionRate: z.string(),
})

type Club = z.infer<typeof clubSchema>

const createPostSchema = clubSchema.omit({ id: true })

export const clubRoute = new Hono()
  .get('/', async (c) => {
    const clubs = await db.select().from(clubTable)
    return c.json(clubs)
  })
  .post('/', zValidator('json', createPostSchema), async (c) => {
    const newClub = await c.req.valid('json')
    const result = await db.insert(clubTable).values({...newClub}).$returningId()
    c.status(201)
    return c.json({id: result})
  })
  .get('/:id', async (c) => {
    const id = Number.parseInt(c.req.param('id'))
    const club = await db.select().from(clubTable).where(eq(clubTable.id, id)).then(res => res[0])
    if (!club) return c.notFound()
    return c.json({ club })
  })
  .delete('/:id', async (c) => {
    const id = Number.parseInt(c.req.param('id'))
    const club = await db.select({id: clubTable.id}).from(clubTable).where(eq(clubTable.id, id)).then(res => res[0]?.id)
    if (!club) return c.notFound()
    await db.delete(clubTable).where(eq(clubTable.id, id))
    return c.json({ deleted: true })
  })
  .put('/:id', zValidator('json', createPostSchema), async (c) => {
    const id = Number.parseInt(c.req.param('id'))
    const club = await db.select({id: clubTable.id}).from(clubTable).where(eq(clubTable.id, id)).then(res => res[0]?.id)
    if (!club) return c.notFound()
    const updatedClub = await c.req.valid('json')
    await db.update(clubTable).set(updatedClub).where(eq(clubTable.id, id))
    return c.json({ club: updatedClub })
  })
