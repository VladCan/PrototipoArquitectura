import { Hono } from 'hono';
import * as reservationController from '../controllers/reservation_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const reservationRouterM = new Hono()
    .get('/', /*authMiddleware,*/authMiddleware,reservationController.getAll)
    .get('/getSpecialReservations/:id', authMiddleware,reservationController.getSpecialReservationsBySpaceId)
    .get('/:id', authMiddleware,reservationController.getOne)
    .post('/', authMiddleware,reservationController.create)
    .post('/createNew', authMiddleware,reservationController.createNewReservationWithValidation)
    .post('/createSports', authMiddleware,reservationController.createNewSports)
    .post('/create', authMiddleware,reservationController.createNew)
    .put('/:id',authMiddleware, reservationController.update)
    .delete('/:id', authMiddleware,reservationController.remove)

export default reservationRouterM;
