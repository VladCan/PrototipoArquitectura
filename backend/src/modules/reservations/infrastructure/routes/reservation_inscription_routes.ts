import { Hono } from 'hono';
import * as reservationInscriptionController from '../controllers/reservation_inscription_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware';
const reservationInscriptionRouter = new Hono()
    .get('/', reservationInscriptionController.getAll)
    .get('/getInfo/:id', reservationInscriptionController.getInfoReservationInscriptionById)
    .get('/:id', reservationInscriptionController.getOne)
    .put('/:id', reservationInscriptionController.update)
    .delete('/:id', reservationInscriptionController.remove)
export default reservationInscriptionRouter;
