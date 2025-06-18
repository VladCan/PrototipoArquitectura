// routes/event_routes.ts
import { Hono } from 'hono';
import * as eventInscriptionController from '../controllers/event_inscription_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const eventInscriptionRouter = new Hono()
    .post('/', eventInscriptionController.createInscription)
    .get('/', authMiddleware,eventInscriptionController.getAll)
    .get('/:id', eventInscriptionController.getOne)
    .post('/', eventInscriptionController.create)
    .put('/cancelInscription/:id', eventInscriptionController.cancelEventInscriptionById)
    .put('/:id', eventInscriptionController.update)
    .delete('/:id', eventInscriptionController.remove)
    // isUserInscribedInEventByUserId
    .post('/check', eventInscriptionController.check)
    .post("/removeInscription", eventInscriptionController.removeInscription)
    .get("/historicUserId/:id",eventInscriptionController.getHistoricUserId);
export default eventInscriptionRouter;





