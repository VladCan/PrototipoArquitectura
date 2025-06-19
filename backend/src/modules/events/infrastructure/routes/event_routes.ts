// routes/event_routes.ts
import { Hono } from 'hono';
import * as eventController from '../controllers/event_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware';
import { auditMiddleware } from '../../../../shared/middlewares/auditMiddleware';
const eventRouter = new Hono()
  .get('/', authMiddleware, eventController.getAll)
  .get('/allInscription/:id', eventController.getAllInscriptions)
  .get('/filter', eventController.getFilterPaginated)
  .get('/all', eventController.getAll)
  .get('/spaceInfo', eventController.getAllEventSpace)
  .get('/:id', eventController.getOne)

  .post(
    '/new',
    authMiddleware,
    auditMiddleware("CREATE", "event"), // 👈 aquí
    eventController.createNewEvent
  )

  .post(
    '/',
    authMiddleware,
    auditMiddleware("CREATE", "event"),
    
    eventController.create
  )

  .put(
    '/:id',
    authMiddleware,
    auditMiddleware("UPDATE", "event"),
    eventController.update
  )

  .delete(
    '/:id',
    authMiddleware,
    auditMiddleware("DELETE", "event"),
    eventController.remove
  )
export default eventRouter;
 