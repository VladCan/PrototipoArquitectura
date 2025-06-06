import { Hono } from 'hono';
import * as spaceDayTimeSlotForMemberController from '../../../reservations/infrastructure/controllers/spaceDayTimeSlotForMember_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware';

const spaceDayTimeSlotForMemberRouter = new Hono()
    .get('/', /*authMiddleware,*/ spaceDayTimeSlotForMemberController.getAll)
    .get('/getSpaceTime', spaceDayTimeSlotForMemberController.getTimeSlotDaySpaceId)
    .get('/getSpaceTimeALL', spaceDayTimeSlotForMemberController.getTimeSlotDaySpaceIdALL)
    .get('/:id', spaceDayTimeSlotForMemberController.getOne)
    .get('/getSpaceTimeById', spaceDayTimeSlotForMemberController.getTimeSlotDaySpaceIdDouble)
    .post('/', spaceDayTimeSlotForMemberController.create)
    .post('/available', spaceDayTimeSlotForMemberController.createTwo)
    .post('/createArray', spaceDayTimeSlotForMemberController.createArray)
    .put('/:id', spaceDayTimeSlotForMemberController.update)
    .delete('/:id', spaceDayTimeSlotForMemberController.remove)

export default spaceDayTimeSlotForMemberRouter;
