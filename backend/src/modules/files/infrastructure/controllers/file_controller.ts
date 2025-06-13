import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import type { Context } from "hono";
import {
  uploadFileLocal,
  downloadFileLocal,
  deleteFileLocal,
  uploadFileS3,
  downloadFileS3,
  deleteFileS3,
  uploadDocLocal,
} from "../../application/file_service";

// Local: Subir archivo
export const uploadLocalHandler = async (c: Context) => {
  // Validación con zValidator
  const formData = await c.req.formData();
  const file = formData.get("file") as File;
  const fileName = await uploadFileLocal(file);
  return c.json({ fileName });
};

export const uploadDocLocalHandler = async (c: Context) => {
  // Validación con zValidator
  const formData = await c.req.formData();
  const file = formData.get("file") as File;
  const { fileName, filePath } = await uploadDocLocal(file);
  return c.json({ fileName, filePath });
};
// Local: Descargar archivo
export const downloadLocalHandler = async (c: Context) => {
  const fileName = c.req.param("fileName");
  const file = await downloadFileLocal(fileName);
  return file;
};

// Local: Eliminar archivo
export const deleteLocalHandler = async (c: Context) => {
  const fileName = c.req.param("fileName");
  await deleteFileLocal(fileName);
  return c.text("File deleted");
};

// S3: Subir archivo
export const uploadS3Handler = async (c: Context) => {
  const formData = await c.req.formData();
  const file = formData.get("file") as File;
  // ✅ Validaciones
  if (!file || !(file instanceof File)) {
    return c.json({ error: "Archivo inválido" }, 400);
  }

  if (file.size > 10 * 1024 * 1024) {
    // 10 MB
    return c.json({ error: "Archivo muy grande" }, 400);
  }
  const fileName = await uploadFileS3(file);
  return c.json({ fileName });
};

// S3: Descargar archivo
export const downloadS3Handler = async (c: Context) => {
  const fileName = c.req.param("fileName");
  const file = await downloadFileS3(fileName);
  return file;
};

// S3: Eliminar archivo
export const deleteS3Handler = async (c: Context) => {
  const fileName = c.req.param("fileName");
  await deleteFileS3(fileName);
  return c.text("File deleted from S3");
};
