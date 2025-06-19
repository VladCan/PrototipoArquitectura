// routes/event_routes.ts
import { Hono } from 'hono';
import * as eventController from '../controllers/event_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware';
const eventRouter = new Hono()
    .get('/', authMiddleware, eventController.getAll)
    .get('/info/:id', eventController.getInfoEventInscription)
    .get('/allInscription/:id', eventController.getAllInscriptions)
    .get('/filter', eventController.getFilterPaginated)
    .get('/all', eventController.getAll)
    .get('/spaceInfo', eventController.getAllEventSpace)
    //eventRouter.get('/member', eventController.getAllMember);
    .get('/:id', eventController.getOne)
    .post('/new', eventController.createNewEvent)
    .post('/', eventController.create)
    .put('/editEvent/:id', eventController.editEvent)
    .put('/:id', eventController.update)
    .delete('/deleteEvent/:id', eventController.removeEvent)
    .delete('/:id', eventController.remove)
export default eventRouter;
 