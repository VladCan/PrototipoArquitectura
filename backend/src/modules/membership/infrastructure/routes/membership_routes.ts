// routes/membership_routes.ts
import { Hono } from 'hono';
import * as membershipController from '../controllers/membership_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const eventRouter = new Hono();
eventRouter.get('/', authMiddleware,membershipController.getAll);
eventRouter.get('/:id', membershipController.getOne);
eventRouter.post('/', membershipController.create);
eventRouter.put('/:id', membershipController.update);
eventRouter.delete('/:id', membershipController.remove);

export default eventRouter;
