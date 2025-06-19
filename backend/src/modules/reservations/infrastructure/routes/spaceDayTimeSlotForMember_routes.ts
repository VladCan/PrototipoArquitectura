import { Hono } from 'hono';
import * as spaceDayTimeSlotForMemberController from '../../../reservations/infrastructure/controllers/spaceDayTimeSlotForMember_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware';
import { auditMiddleware } from '../../../../shared/middlewares/auditMiddleware';
const spaceDayTimeSlotForMemberRouter = new Hono()
    .get('/', /*authMiddleware,*/ spaceDayTimeSlotForMemberController.getAll)
    .get('/getSpaceTimeById', spaceDayTimeSlotForMemberController.getTimeSlotDaySpaceIdDouble)
    .get('/getSpaceTime', spaceDayTimeSlotForMemberController.getTimeSlotDaySpaceId)
    .get('/noGetSpaceTimeById', spaceDayTimeSlotForMemberController.getNoTimeSlotDaySpaceId)
    .get('/getSpaceTimeALL',authMiddleware, spaceDayTimeSlotForMemberController.getTimeSlotDaySpaceIdALL)
    .get('/:id', spaceDayTimeSlotForMemberController.getOne)
    .post('/', spaceDayTimeSlotForMemberController.create)
    .post('/available',authMiddleware,auditMiddleware("CREATE","space_day_time_slot_for_member"), spaceDayTimeSlotForMemberController.createTwo)
    .post('/createArray', spaceDayTimeSlotForMemberController.createArray)
    .put('/:id', spaceDayTimeSlotForMemberController.update)
    .delete('/:id',authMiddleware,auditMiddleware("DELETE","space_day_time_slot_for_member"), spaceDayTimeSlotForMemberController.remove)

export default spaceDayTimeSlotForMemberRouter;
