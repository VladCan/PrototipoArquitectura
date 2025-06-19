import { z } from "zod";

export const DocumentoSchema = z.object({
  nombre: z.string().min(1, "El nombre del documento es requerido"),
  descripcion: z.string().optional(),
});

export const VinculoSchema = z.object({
  nombre: z.string().min(1, "El nombre del vínculo es requerido"),
  descripcion: z.string().optional(),
  costoInclusion: z.number().min(0, "El costo debe ser mayor o igual a 0"),
  costoExclusion: z.number().min(0, "El costo debe ser mayor o igual a 0"),
  costoCuotaMembresia: z.number().min(0, "El costo debe ser mayor o igual a 0"),
  documentosSolicitados: z
    .array(DocumentoSchema)
    .min(1, "Debe incluir al menos un documento"),
});

export type VinculoInput = z.infer<typeof VinculoSchema>;
export type DocumentoInput = z.infer<typeof DocumentoSchema>;