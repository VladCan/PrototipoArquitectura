import { z } from 'zod';

// Suponiendo que el esquema de tu archivo en la base de datos es algo así:
const fileSchema = z.object({
  fileName: z.string().min(1, 'El nombre del archivo es requerido'), // validación del nombre del archivo
  fileType: z.string().min(1, 'El tipo del archivo es requerido'), // validación del tipo de archivo
});

// Este esquema se puede usar para validar un archivo

export interface FileDTO {
  fileName: string;
  fileDownloadUri: string;
  contentType: string;
  size: number;
}
