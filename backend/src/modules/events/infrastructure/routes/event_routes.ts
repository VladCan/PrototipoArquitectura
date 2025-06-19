// routes/event_routes.ts
import { Hono } from 'hono';
import * as eventController from '../controllers/event_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware';
const eventRouter = new Hono()
    .get('/', authMiddleware, eventController.getAll)
    .get('/info/:id', authMiddleware, eventController.getInfoEventInscription)
    .get('/allInscription/:id', authMiddleware, eventController.getAllInscriptions)
    .get('/filter', authMiddleware, eventController.getFilterPaginated)
    .get('/all', authMiddleware, eventController.getAll)
    .get('/spaceInfo', authMiddleware, eventController.getAllEventSpace)
    //eventRouter.get('/member', eventController.getAllMember);
    .get('/:id', authMiddleware, eventController.getOne)
    .post('/new', authMiddleware, eventController.createNewEvent)
    .post('/', authMiddleware, eventController.create)
    .put('/editEvent/:id', authMiddleware, eventController.editEvent)
    .put('/:id', authMiddleware, eventController.update)
    .delete('/deleteEvent/:id', authMiddleware, eventController.removeEvent)
    .delete('/:id', authMiddleware, eventController.remove)
export default eventRouter;
