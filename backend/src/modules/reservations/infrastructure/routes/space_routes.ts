import { Hono } from 'hono';
import * as spaceController from '../../../reservations/infrastructure/controllers/space_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const spaceRouterM = new Hono()
    .get('/', /*authMiddleware, */spaceController.getAll)
    .get('/getLeisureSpaces', spaceController.getAllLeisure)
    .get('/getSportsSpaces', spaceController.getAllSports)
    .get('/:id', spaceController.getOne)
    .get('/type/:type', spaceController.getByType)
    .get('/spaceReservation/:id', spaceController.getReservationsBySpaceId)
    .post('/', spaceController.create)
    .post('/create', spaceController.createNewSpace)
    .delete('/:id', spaceController.remove)
    .put('/:id', spaceController.update)

export default spaceRouterM;
