import { Hono } from 'hono';
import * as reservationController from '../controllers/reservation_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const reservationRouterM = new Hono()
    .get('/', /*authMiddleware,*/reservationController.getAll)
    .get('/:id', reservationController.getOne)
    .post('/', reservationController.create)
    .put('/:id', reservationController.update)
    .delete('/:id', reservationController.remove)

export default reservationRouterM;
