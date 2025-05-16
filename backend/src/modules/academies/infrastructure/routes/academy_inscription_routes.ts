import { Hono } from 'hono';
import * as academyInscriptionController from '../controllers/academy_inscription_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const academyInscriptionRouter = new Hono();
academyInscriptionRouter.get('/', authMiddleware,academyInscriptionController.getAll);
academyInscriptionRouter.get('/:id', academyInscriptionController.getOne);
academyInscriptionRouter.post('/', academyInscriptionController.create);
academyInscriptionRouter.put('/:id', academyInscriptionController.update);
academyInscriptionRouter.delete('/:id', academyInscriptionController.remove);

export default academyInscriptionRouter;
