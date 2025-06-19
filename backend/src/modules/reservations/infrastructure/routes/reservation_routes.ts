import { Hono } from 'hono';
import * as reservationController from '../controllers/reservation_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const reservationRouterM = new Hono()
    .get('/', /*authMiddleware,*/reservationController.getAll)
    .get('/getSpecialReservations/:id', reservationController.getSpecialReservationsBySpaceId)
    .get('/:id', reservationController.getOne)
    .post('/', reservationController.create)
    .post('/createNew', reservationController.createNewReservationWithValidation)
    .post('/createSports', reservationController.createNewSports)
    .post('/create', reservationController.createNew)
    .put('/:id', reservationController.update)
    .delete('/:id', reservationController.remove)

export default reservationRouterM;
