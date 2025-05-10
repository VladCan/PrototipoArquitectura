import { Hono } from 'hono';
import * as reservationInscriptionController from '../controllers/reservation_inscription_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const reservationInscriptionRouter = new Hono();
reservationInscriptionRouter.get('/', authMiddleware,reservationInscriptionController.getAll);
reservationInscriptionRouter.get('/:id', reservationInscriptionController.getOne);
reservationInscriptionRouter.post('/', reservationInscriptionController.create);
reservationInscriptionRouter.put('/:id', reservationInscriptionController.update);
reservationInscriptionRouter.delete('/:id', reservationInscriptionController.remove);

export default reservationInscriptionRouter;
