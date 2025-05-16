import { Hono } from 'hono';
import * as spaceController from '../controllers/space_controller';
//import { authMiddleware } from '../../../../shared/middlewares/authMiddleware';

const spaceRouter = new Hono();

//spaceRouter.get('/', authMiddleware, spaceController.getAll);
spaceRouter.get('/',  spaceController.getAll);
spaceRouter.get('/:id', spaceController.getOne);
spaceRouter.post('/', spaceController.create);
spaceRouter.put('/:id', spaceController.update);
spaceRouter.put('/:id', spaceController.updateSpaceAvailabilityStatus);

export default spaceRouter;
