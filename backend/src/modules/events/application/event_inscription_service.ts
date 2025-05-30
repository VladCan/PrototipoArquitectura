// services/event_service.ts
import { db } from "../../../db";
import { bill as billTable, billInsertSchema, bill } from "../../../db/schema/Bill";
import { billDetail as billDetailTable, billDetailInsertSchema, billDetail } from "../../../db/schema/BillDetail"
import { inscriptionXUser as inscriptionXUserTable, inscriptionXUserInsertSchema } from "../../../db/schema/InscriptionXUser"
import { eventInscription as eventInscriptionTable, eventInscriptionInsertSchema } from "../../../db/schema/EventInscription";
import { eq } from "drizzle-orm";

export const getAllEventInscription = () => db.select().from(eventInscriptionTable);

export const getEventInscriptionById = (id: number) =>
  db
    .select()
    .from(eventInscriptionTable)
    .where(eq(eventInscriptionTable.id, id))
    .then((res) => res[0]);

export const createEventInscription = async (data: typeof eventInscriptionInsertSchema._input) => {

  // Inserta el evento con los datos corregidos
  const insertId = await db
    .insert(eventInscriptionTable)
    .values({
      ...data,
    })
    .$returningId()
    .then((res) => res[0]);

  // Obtenemos el evento recién creado utilizando su ID
  if (!insertId?.id) {
    throw new Error("Failed to retrieve the inserted event inscription ID.");
  }
  const [createdEventInscription] = await db
    .select()
    .from(eventInscriptionTable)
    .where(eq(eventInscriptionTable.id, insertId.id));
  return createdEventInscription;
};

export const updateEventInscription = async (
  id: number,
  data: Partial<typeof eventInscriptionInsertSchema._input>
) => {

  await db
    .update(eventInscriptionTable)
    .set({
      ...data,
    }) // Asegura que 'date' sea del tipo correcto
    .where(eq(eventInscriptionTable.id, id));

  const updatedEventInscription = await db
    .select()
    .from(eventInscriptionTable)
    .where(eq(eventInscriptionTable.id, id));
  if (!updatedEventInscription.length) {
    throw new Error("Failed to update the event inscription.");
  }

  return updatedEventInscription[0];
};

export const deleteEvent = (id: number) =>
  db.delete(eventInscriptionTable).where(eq(eventInscriptionTable.id, id));


//====================================================================

export const createInscription = async (
  data: typeof billInsertSchema._input,
  dataBillDetails: Omit<typeof billDetailInsertSchema._input, "billId">[],
  dataInscriptions: Omit<typeof inscriptionXUserInsertSchema._input, "id">[],
  dataEventInscriptions: Omit<
    typeof eventInscriptionInsertSchema._input,
    "inscriptionXUser" | "id"
  >[],
) => {
  return await db.transaction(async (tx) => {
    try {
      // — 1. Insertar la factura —
      const { id: billId } = await tx
        .insert(billTable)
        .values({
          ...data,
          finalAmount: String(data.finalAmount),
          // Only include createdAt and dueDate if they are defined in the schema
        })
        .$returningId()
        .then((r) => r[0]!);

      // — 2. Validar longitudes —
      if (
        dataBillDetails.length !== dataInscriptions.length ||
        dataBillDetails.length !== dataEventInscriptions.length
      ) {
        throw new Error("Los arrays deben tener la misma longitud");
      }

      const details: { billDetailId: number; eventInscriptionId: number }[] = [];

      // — 3. Insertar cada conjunto de datos —
      for (let i = 0; i < dataBillDetails.length; i++) {
        // 3.1. bill_detail
        const input = {
          ...dataBillDetails[i],
          billId,
          price: String(dataBillDetails[i]?.price),
          finalPrice: String(dataBillDetails[i]?.finalPrice),
          discount: dataBillDetails[i]?.discount !== undefined ? String(dataBillDetails[i]?.discount) : undefined,
        };
        const parsed = billDetailInsertSchema.parse(input);
        const { id: billDetailId } = await tx
          .insert(billDetailTable)
          .values({
            ...parsed,
            price: String(parsed.price),
            finalPrice: String(parsed.finalPrice),
            discount: parsed.discount !== undefined ? String(parsed.discount) : undefined,
          })
          .$returningId()
          .then((r) => r[0]!);



        // 3.2. inscription_x_user (usando billDetailId como PK=FK)

        //Tube que forsar el billDetailId ya que no lo estaba tomando

        //el const inscriptionXUserParsed = inscriptionXUserInsertSchema.parse(rawInscriptionXUser);
        //NO FUNCIONABA
        const rawInscriptionXUser = {
          ...dataInscriptions[i],
          id: billDetailId, // <- este debe venir del insert previo en bill_detail
        };
        const inscriptionXUserParsed = inscriptionXUserInsertSchema.parse(rawInscriptionXUser);
        console.log("InscriptionXUser a insertar:", inscriptionXUserParsed);
        console.log("BillDetailId:", billDetailId);
        console.log("RawInscriptionXUser:", rawInscriptionXUser);
        await tx
          .insert(inscriptionXUserTable)
          .values(rawInscriptionXUser)
          .execute();

        // 3.3. event_inscription
        console.log("EventInscription a insertar:", dataEventInscriptions[i]);
        const { id: eventInscriptionId } = await tx
          .insert(eventInscriptionTable)
          .values(
            eventInscriptionInsertSchema.parse({
              ...dataEventInscriptions[i],
              inscriptionXUser: billDetailId,
            }),
          )
          .$returningId()
          .then((r) => r[0]!);

        details.push({ billDetailId, eventInscriptionId });
      }

      // — 4. Si llegamos aquí, todo OK: Drizzle hará COMMIT automáticamente —
      return { billId, details };
    } catch (err) {
      // opcional: loguear
      console.error("Error en createInscription:", err);
      // al lanzar de nuevo, Drizzle hará ROLLBACK
      throw err;
    }
  });
};
