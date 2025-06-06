// src/infrastructure/routes/files.ts
import { Hono } from "hono";
import {
  uploadLocalHandler,
  downloadLocalHandler,
  deleteLocalHandler,
  uploadS3Handler,
  downloadS3Handler,
  deleteS3Handler,
  uploadDocLocalHandler,
} from "../controllers/file_controller";

const fileRoutes = new Hono()
  //hace que guardes la imagen en una carpeta llamada uploads
  .post("/upload", uploadLocalHandler)
  .post("/uploadDoc", uploadDocLocalHandler)

  //te devuelve la imagen
  .get("/download/:fileName", downloadLocalHandler)

  .delete("/delete/:fileName", deleteLocalHandler)

  .post("/upload-s3", uploadS3Handler)
  .get("/download-s3/:fileName", downloadS3Handler)
  .delete("/delete-s3/:fileName", deleteS3Handler);

export default fileRoutes;
