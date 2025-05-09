import { Hono } from 'hono';
import * as spaceController from '../../../reservations/infrastructure/controllers/space_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const spaceRouter = new Hono();
spaceRouter.get('/', /*authMiddleware, */spaceController.getAll);
spaceRouter.get('/:id', spaceController.getOne);
spaceRouter.post('/', spaceController.create);
spaceRouter.put('/:id', spaceController.update);
spaceRouter.delete('/:id', spaceController.remove);

export default spaceRouter;
