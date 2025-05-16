import { Hono } from 'hono';
import * as reservationController from '../controllers/reservation_controller';
//import { authMiddleware } from '../../../../shared/middlewares/authMiddleware';

const reservationRouter = new Hono();

//reservationRouter.get('/', authMiddleware, reservationController.getAll);
reservationRouter.get('/',  reservationController.getAll);
reservationRouter.get('/:id', reservationController.getOne);
reservationRouter.post('/', reservationController.create);
reservationRouter.put('/:id', reservationController.update);
reservationRouter.delete('/:id', reservationController.remove);

export default reservationRouter;
