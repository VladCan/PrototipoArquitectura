// services/event_service.ts
import { db } from "../../../db";
import { academyInscription as academyInscriptionTable, academyInscriptionInsertSchema } from "../../../db/schema/AcademyInscription";
import { bill as billTable, billInsertSchema, bill } from "../../../db/schema/Bill";
import { billDetail as billDetailTable, billDetailInsertSchema, billDetailStringInsertSchema, billDetail } from "../../../db/schema/BillDetail"
import { inscriptionXUser as inscriptionXUserTable, inscriptionXUserInsertSchema } from "../../../db/schema/InscriptionXUser"
import { academyCourse as academyCourseTable } from "../../../db/schema/AcademyCourse";
import { eq, sql } from "drizzle-orm";

export const getAllAcademyInscription = () => db.select().from(academyInscriptionTable);

export const getAcademyInscriptionById = (id: number) =>
  db
    .select()
    .from(academyInscriptionTable)
    .where(eq(academyInscriptionTable.id, id))
    .then((res) => res[0]);

export const createAcademyInscription = async (data: typeof academyInscriptionInsertSchema._input) => {

  const insertId = await db
    .insert(academyInscriptionTable)
    .values({
      ...data,
    })
    .$returningId()
    .then((res) => res[0]);

  if (!insertId?.id) {
    throw new Error("Failed to retrieve the inserted academy Inscription ID.");
  }
  const [createdAcademyInscription] = await db
    .select()
    .from(academyInscriptionTable)
    .where(eq(academyInscriptionTable.id, insertId.id));
  return createAcademyInscription;
};

export const updateAcademyInscription = async (
  id: number,
  data: Partial<typeof academyInscriptionInsertSchema._input>
) => {
  
  await db
    .update(academyInscriptionTable)
    .set({
      ...data,
    }) // Asegura que 'date' sea del tipo correcto
    .where(eq(academyInscriptionTable.id, id)); 
    
  const updatedAcademyInscription = await db
    .select()
    .from(academyInscriptionTable)
    .where(eq(academyInscriptionTable.id, id));
  if (!updateAcademyInscription.length) {
    throw new Error("Failed to update the academy Inscription.");
  }

  return updatedAcademyInscription[0]; 
};

export const deleteAcademyInscription = (id: number) =>
  db.delete(academyInscriptionTable).where(eq(academyInscriptionTable.id, id));


export const createInscription = async (
  data: typeof billInsertSchema._input,
  dataBillDetails: Omit<typeof billDetailInsertSchema._input, "billId">[],
  dataInscriptions: Omit<typeof inscriptionXUserInsertSchema._input, "id">[],
  dataAcademyCourseInscriptions: Omit<
    typeof academyInscriptionInsertSchema._input,
    "inscriptionXUser" | "id"
  >[],
) => {
  return await db.transaction(async (tx) => {
    try {
      // — 1. Insertar la factura —
      console.log("Datos de la factura:", data);
      const { id: billId } = await tx
        .insert(billTable)
        .values({
          ...data,
          finalAmount: bill.finalAmount.toString(),
          createdAt: data.createdAt ? new Date(data.createdAt) : new Date(),
          dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
        })
        .$returningId()
        .then((r) => r[0]!);

      // — 2. Validar longitudes —
      if (
        dataBillDetails.length !== dataInscriptions.length ||
        dataBillDetails.length !== dataAcademyCourseInscriptions.length
      ) {
        throw new Error("Los arrays deben tener la misma longitud");
      }

      const details: { billDetailId: number; eventInscriptionId: number }[] = [];

      console.log("Antes de insertar los detalles de la factura");
      console.log("Datos de los detalles de la factura:", dataBillDetails);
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
        console.log("Input a insertar en billDetail:", input);
        const parsed = billDetailStringInsertSchema.parse(input);
        console.log("Parsed billDetail:", parsed);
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

        //const inscriptionXUserParsed = inscriptionXUserInsertSchema.parse(rawInscriptionXUser);
        //NO FUNCIONABA
        const item = dataInscriptions[i];
        if (!item) throw new Error(`dataInscriptions[${i}] es undefined`);

        const rawInscriptionXUser = {
          ...item,
          id: billDetailId,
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
        console.log("EventInscription a insertar:", dataAcademyCourseInscriptions[i]);
        const { id: eventInscriptionId } = await tx
          .insert(academyInscriptionTable)
          .values(
            academyInscriptionInsertSchema.parse({
              ...dataAcademyCourseInscriptions[i],
              inscriptionXUser: billDetailId,
            }),
          )
          .$returningId()
          .then((r) => r[0]!);

        if (!dataAcademyCourseInscriptions[i]) {
          throw new Error(`dataAcademyCourseInscriptions[${i}] is undefined`);
        }
        const eventId = dataAcademyCourseInscriptions[i]?.academyCourseId;
        if (eventId === undefined) {
          throw new Error(`dataAcademyCourseInscriptions[${i}].eventId is undefined`);
        }
        await tx
          .update(academyCourseTable)
          .set({
            registerCount: sql`${academyCourseTable.registerCount} + 1`,
          })
          .where(eq(academyCourseTable.id, eventId));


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

