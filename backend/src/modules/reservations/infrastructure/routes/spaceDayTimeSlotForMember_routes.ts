import { Hono } from 'hono';
import * as spaceDayTimeSlotForMemberController from '../../../reservations/infrastructure/controllers/spaceDayTimeSlotForMember_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware';

const spaceDayTimeSlotForMemberRouter = new Hono()
    .get('/', /*authMiddleware,*/ spaceDayTimeSlotForMemberController.getAll)
    .get('/getSpaceTimeById', spaceDayTimeSlotForMemberController.getTimeSlotDaySpaceIdDouble)
    .get('/getSpaceTime', spaceDayTimeSlotForMemberController.getTimeSlotDaySpaceId)
    .get('/noGetSpaceTimeById', spaceDayTimeSlotForMemberController.getNoTimeSlotDaySpaceId)
    .get('/getSpaceTimeALL', spaceDayTimeSlotForMemberController.getTimeSlotDaySpaceIdALL)
    .get('/:id', spaceDayTimeSlotForMemberController.getOne)
    .post('/', spaceDayTimeSlotForMemberController.create)
    .post('/available', spaceDayTimeSlotForMemberController.createTwo)
    .post('/createArray', spaceDayTimeSlotForMemberController.createArray)
    .put('/:id', spaceDayTimeSlotForMemberController.update)
    .delete('/:id', spaceDayTimeSlotForMemberController.remove)

export default spaceDayTimeSlotForMemberRouter;
