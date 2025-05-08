import { Hono } from 'hono';
import * as spaceDayTimeSlotForMemberController from '../../../reservations/infrastructure/controllers/spaceDayTimeSlotForMember_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 

const spaceDayTimeSlotForMemberRouter = new Hono();
spaceDayTimeSlotForMemberRouter.get('/', /*authMiddleware,*/spaceDayTimeSlotForMemberController.getAll);
spaceDayTimeSlotForMemberRouter.get('/:id', spaceDayTimeSlotForMemberController.getOne);
spaceDayTimeSlotForMemberRouter.post('/', spaceDayTimeSlotForMemberController.create);
spaceDayTimeSlotForMemberRouter.put('/:id', spaceDayTimeSlotForMemberController.update);
spaceDayTimeSlotForMemberRouter.delete('/:id', spaceDayTimeSlotForMemberController.remove);

export default spaceDayTimeSlotForMemberRouter;
