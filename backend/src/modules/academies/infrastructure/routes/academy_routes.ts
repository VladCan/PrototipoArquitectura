import { Hono } from 'hono';
import * as academyController from '../controllers/academy_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const academyRouter = new Hono();
academyRouter.get('/', authMiddleware,academyController.getAll);
academyRouter.get('/:id', academyController.getOne);
academyRouter.post('/', academyController.create);
academyRouter.put('/:id', academyController.update);
academyRouter.delete('/:id', academyController.remove);

export default academyRouter;
