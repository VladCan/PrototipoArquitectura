import { Hono } from 'hono';
import * as billController from '../../../payment/infrastructure/controllers/bill_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const billRouter = new Hono()
    .get('/', /*authMiddleware, */billController.getAll)
    .get('/:id', billController.getOne)
    .post('/', billController.create)
    .put('/:id', billController.update)
    .delete('/:id', billController.remove)
    .post("/:id/recalculate",  billController.recalculate)

export default billRouter;
