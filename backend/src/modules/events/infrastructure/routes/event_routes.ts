// routes/event_routes.ts
import { Hono } from 'hono';
import * as eventController from '../controllers/event_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const eventRouter = new Hono();
eventRouter.get('/', /*authMiddleware,*/eventController.getAll);
eventRouter.get('/member', eventController.getAllForMember);
eventRouter.get('/:id', eventController.getOne);
eventRouter.post('/', eventController.create);
eventRouter.put('/:id', eventController.update);
eventRouter.delete('/:id', eventController.remove);

export default eventRouter;
