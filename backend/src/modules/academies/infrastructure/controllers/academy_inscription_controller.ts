import type { Context } from 'hono';
import * as academyInscriptionService from '../../application/academy_inscription_service';
import { academyInscriptionInsertSchema } from '../../../../db/schema/AcademyInscription';
import { billInsertSchema } from '../../../../db/schema/Bill';
import { billDetailInsertSchema } from '../../../../db/schema/BillDetail';
import { inscriptionXUserInsertSchema } from '../../../../db/schema/InscriptionXUser';
import { eventInscriptionInsertSchema } from '../../../../db/schema/EventInscription';
import { z } from 'zod';
import * as eventInscriptionService from '../../../events/application/event_inscription_service';
import { AppError } from '../../../../shared/utils/AppError';
export const getAll = async (c: Context) => {
  const reservations = await academyInscriptionService.getAllAcademyInscription();
  return c.json(reservations);
};
export const getOne = async (c: Context) => {
  const id = Number(c.req.param('id'));
  const reservation = await academyInscriptionService.getAcademyInscriptionById(id);
  if (!reservation) return c.notFound();
  return c.json(reservation);
};
export const create = async (c: Context) => {
  const body = await c.req.json();
  const parsed = academyInscriptionInsertSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  const result = await academyInscriptionService.createAcademyInscription(parsed.data);
  return c.json(result, 201);
};
export const update = async (c: Context) => {
  const id = Number(c.req.param('id'));
  const body = await c.req.json();
  const parsed = academyInscriptionInsertSchema.partial().safeParse(body);
  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  await academyInscriptionService.updateAcademyInscription(id, parsed.data);
  return c.body(null, 204);
};


export const removeInscription = async (c: Context) => {
  try {
    const body = await c.req.json();
    console.log("Body received in removeInscription:", body);
    const parsed = z.object({
      userIds: z.array(z.number()),
      academyCourseId: z.number(),
    }).safeParse(body);
    if (!parsed.success) {
      throw new AppError("Debe proporcionar un ID de curso y al menos un usuario.", 400);
    }

    const result = await academyInscriptionService.deleteAcademyInscriptionsByCourseAndUsers(parsed.data.academyCourseId, parsed.data.userIds);

    const deletedCount = result?.rowCount ?? result?.length ?? 0;

    return c.json(
      {
        message: "Inscripciones eliminadas correctamente.",
        deletedCount,
      },
      200
    );
  } catch (error) {
  if (error instanceof AppError) {
      return c.json({ error: error.message }, { status: error.status as any }); // <- hack para status numérico
    }
  console.error("Unexpected error:", error);
  return c.json({ error: "Error interno del servidor." }, 500);
}
};

export const createInscription = async (c: Context) => {
  const body = await c.req.json();
  console.log("Body", body);
  console.log("Body Bill", body.bill);
  const billParse = billInsertSchema.safeParse(body.bill);
  console.log("Bill", billParse.error);
  console.log("Bill Detail", body.billDetails);
  const detailParse = z.array(billDetailInsertSchema.omit({ billId: true })).safeParse(body.billDetails);
  console.log("Bill Detail", detailParse);
  //mostrar errores de validación en consola
  console.log("Bill Detail Error", detailParse.error);
  const inscriptionParse = z.array(inscriptionXUserInsertSchema).safeParse(body.inscriptions); // Array de inscripciones
  console.log("Inscription", inscriptionParse);
  const academyCourseInscriptionParse = z.array(academyInscriptionInsertSchema.omit({ inscriptionXUserId: true, id: true })).safeParse(body.eventInscriptions); // Array de event inscriptions
  console.log("AcademyCourse Inscription", academyCourseInscriptionParse);
  const dataDaySelectionsParse = z.array(z.array(z.number())).safeParse(body.dataDaySelections);
  console.log("Data Day Selections", dataDaySelectionsParse);
  if (!billParse.success || !detailParse.success || !inscriptionParse.success || !academyCourseInscriptionParse.success || !dataDaySelectionsParse.success) {
    return c.json({
      error: {
        bill: billParse.success ? null : billParse.error.flatten(),
        billDetail: detailParse.success ? null : detailParse.error.flatten(),
        inscription: inscriptionParse.success ? null : inscriptionParse.error.flatten(),
        academyCourseInscription: academyCourseInscriptionParse.success ? null : academyCourseInscriptionParse.error.flatten(),
      }
    }, 400);
  }
  console.log("Antes de crear la inscripción");
  try {
    const result = await academyInscriptionService.createInscription(
      billParse.data,
      detailParse.data,
      inscriptionParse.data,
      academyCourseInscriptionParse.data,
      dataDaySelectionsParse.data // <-- Add this fifth argument, ensure it's present in the request body
    );
    return c.json(result, 201);
  } catch (error) {
    console.error("Error al crear la inscripción:", error);
    return c.json(
      { error: "Error al crear la inscripción", details: error instanceof Error ? error.message : error },
      500
    );
  }
};


export const areUsersInscribedInAcademyCourse = async (c: Context) => {
  const body = await c.req.json();
  const parsed = z.object({
    userIds: z.array(z.number()),
    academyCourseId: z.number(),
  }).safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  try {
    const result = await academyInscriptionService.areUsersInscribedInAcademyCourse(
      parsed.data.userIds,
      parsed.data.academyCourseId
    );
    return c.json(result, 200);
  } catch (error) {
    console.error("Error checking inscriptions:", error);
    return c.json(
      { error: "Error checking inscriptions", details: error instanceof Error ? error.message : error },
      500
    );
  }
}

export const getInscriptionDetailsForUsers = async (c: Context) => {
  const body = await c.req.json();
  const parsed = z.object({
    userIds: z.array(z.number()),
    academyCourseId: z.number(),
  }).safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  try {
    const result = await academyInscriptionService.getInscriptionDetailsForUsers(
      parsed.data.userIds,
      parsed.data.academyCourseId
    );
    return c.json(result, 200);
  } catch (error) {
    console.error("Error fetching inscription details:", error);
    return c.json(
      { error: "Error fetching inscription details", details: error instanceof Error ? error.message : error },
      500
    );
  }
};
