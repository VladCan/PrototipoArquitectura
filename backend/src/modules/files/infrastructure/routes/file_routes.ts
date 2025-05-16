// src/infrastructure/routes/files.ts
import { Hono } from 'hono';
import {
  uploadLocalHandler,
  downloadLocalHandler,
  deleteLocalHandler,
  uploadS3Handler,
  downloadS3Handler,
  deleteS3Handler,
} from '../controllers/file_controller';

const fileRoutes = new Hono();
//hace que guardes la imagen en una carpeta llamada uploads
fileRoutes.post('/upload', uploadLocalHandler);
//te devuelve la imagen
fileRoutes.get('/download/:fileName', downloadLocalHandler);

fileRoutes.delete('/delete/:fileName', deleteLocalHandler);

fileRoutes.post('/upload-s3', uploadS3Handler);
fileRoutes.get('/download-s3/:fileName', downloadS3Handler);
fileRoutes.delete('/delete-s3/:fileName', deleteS3Handler);

export default fileRoutes;
