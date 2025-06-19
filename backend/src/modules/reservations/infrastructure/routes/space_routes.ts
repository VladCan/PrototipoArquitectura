import { Hono } from 'hono';
import * as spaceController from '../../../reservations/infrastructure/controllers/space_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const spaceRouterM = new Hono()
    .get('/', /*authMiddleware, */authMiddleware,spaceController.getAll)
    .get('/getLeisureSpaces',authMiddleware, spaceController.getAllLeisure)
    .get('/getSportsSpaces', authMiddleware,spaceController.getAllSports)
    .get('/:id',authMiddleware, spaceController.getOne)
    .get('/type/:type', authMiddleware,spaceController.getByType)
    .get('/spaceReservation/:id', authMiddleware,spaceController.getReservationsBySpaceId)
    .post('/',authMiddleware, spaceController.create)
    .post('/create', authMiddleware,spaceController.createNewSpace)
    .delete('/:id', authMiddleware,spaceController.remove)
    .put('/:id', authMiddleware,spaceController.update)

export default spaceRouterM;
