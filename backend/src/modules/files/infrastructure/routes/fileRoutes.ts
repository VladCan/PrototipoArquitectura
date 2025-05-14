import { Hono } from 'hono';
import { uploadFromDriveHandler } from '../controllers/DriveController';
import {
  uploadLocalHandler,
  downloadLocalHandler,
  uploadS3Handler,
  downloadS3Handler,
} from '../controllers/FileController';
const fileRoutes = new Hono();

fileRoutes.post('/drive', uploadFromDriveHandler);
fileRoutes.put('/', uploadLocalHandler);
fileRoutes.get('/:fileName', downloadLocalHandler);
fileRoutes.put('/s3', uploadS3Handler);
fileRoutes.get('/s3/:fileName', downloadS3Handler);

export default fileRoutes;
