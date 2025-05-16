// routes/event_routes.ts
import { Hono } from 'hono';
import * as eventInscriptionController from '../controllers/event_inscription_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const eventInscriptionRouter = new Hono();
eventInscriptionRouter.get('/', authMiddleware,eventInscriptionController.getAll);
eventInscriptionRouter.get('/:id', eventInscriptionController.getOne);
eventInscriptionRouter.post('/', eventInscriptionController.create);
eventInscriptionRouter.put('/:id', eventInscriptionController.update);
eventInscriptionRouter.delete('/:id', eventInscriptionController.remove);

export default eventInscriptionRouter;
