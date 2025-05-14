import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { uploadFromDriveHandler } from '../controllers/DriveController';
import {
  uploadLocalHandler,
  downloadLocalHandler,
  uploadS3Handler,
  downloadS3Handler,
} from '../controllers/FileController';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware';
const fileRoutes = new Hono();

fileRoutes.post('/local',authMiddleware,uploadLocalHandler);
fileRoutes.get('/local/:fileName',authMiddleware,downloadLocalHandler);

fileRoutes.post('/s3',authMiddleware,uploadS3Handler);
fileRoutes.get('/s3/:fileName',authMiddleware,downloadS3Handler);

fileRoutes.post('/drive',authMiddleware,uploadFromDriveHandler);

export default fileRoutes;
