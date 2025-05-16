import { Hono } from 'hono';
import * as courseTimeSlotController from '../controllers/course_time_slot_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const courseTimeSlotRouter = new Hono();
courseTimeSlotRouter.get('/', authMiddleware,courseTimeSlotController.getAll);
courseTimeSlotRouter.get('/:id', courseTimeSlotController.getOne);
courseTimeSlotRouter.post('/', courseTimeSlotController.create);
courseTimeSlotRouter.put('/:id', courseTimeSlotController.update);
courseTimeSlotRouter.delete('/:id', courseTimeSlotController.remove);

export default courseTimeSlotRouter;
