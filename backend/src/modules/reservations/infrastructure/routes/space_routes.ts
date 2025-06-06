import { Hono } from 'hono';
import * as spaceController from '../../../reservations/infrastructure/controllers/space_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const spaceRouterM = new Hono()
    .get('/', /*authMiddleware, */spaceController.getAll)
    .get('/:id', spaceController.getOne)
    .get('/type/:type', spaceController.getByType)
    .get('/spaceReservation/:id', spaceController.getReservationsBySpaceId)
    .post('/', spaceController.create)
    .post('/create', spaceController.createNewSpace)
    .put('/:id', spaceController.update)
    .delete('/:id', spaceController.remove)

export default spaceRouterM;
