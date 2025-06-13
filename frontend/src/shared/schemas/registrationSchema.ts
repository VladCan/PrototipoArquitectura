// src/schemas/registrationSchema.ts
import { z } from "zod";

// Definimos los tipos de documento como enum
const DocType = z.enum(["DNI", "PASSPORT", "CE"]);

export const registrationSchema = z.object({
  /* datos personales */
  docType: DocType,
  docNumber: z.string().min(1, "Número de documento es obligatorio"),
  birthDate: z.string().min(1, "Fecha de nacimiento es obligatoria"),
  names: z.string().min(1, "Nombres son obligatorios"),
  surnames: z.string().min(1, "Apellidos son obligatorios"),
  address: z.string().min(1, "Dirección es obligatoria"),
  workInfo: z.string().min(1, "Información laboral es obligatoria"),

  /* contacto */
  contactEmail: z.string().email("Correo electrónico inválido"),
  contactPhone: z.string().min(1, "Teléfono es obligatorio"),

  /* cónyuge (opcional) */
  spouseDocType: DocType.optional(),
  spouseDocNumber: z.string().optional(),
  spouseBirthDate: z.string().optional(),
  spouseNames: z.string().optional(),
  spouseSurnames: z.string().optional(),
  spouseEmail: z.string().email("Correo electrónico inválido").optional().or(z.literal("")),
  spousePhone: z.string().optional(),
  spouseUsername: z.string().optional(),
  spousePassword: z.string().optional(),

  /* socios */
  sponsor1Id: z.string().min(1, "ID del socio 1 es obligatorio"),
  sponsor1Name: z.string().min(1, "Nombre del socio 1 es obligatorio"),
  sponsor2Id: z.string().min(1, "ID del socio 2 es obligatorio"),
  sponsor2Name: z.string().min(1, "Nombre del socio 2 es obligatorio"),

  /* términos */
  acceptTerms: z.boolean().default(false).refine(value => value === true, {
    message: "Debes aceptar los términos y condiciones"
  }),

  /* archivos dinámicos */
  dynamicFiles: z.record(z.any()).optional(),
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;