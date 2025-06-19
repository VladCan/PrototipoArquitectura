import { Hono } from 'hono';
import * as spaceDayTimeSlotForMemberController from '../../../reservations/infrastructure/controllers/spaceDayTimeSlotForMember_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware';

const spaceDayTimeSlotForMemberRouter = new Hono()
    .get('/', authMiddleware, spaceDayTimeSlotForMemberController.getAll)
    .get('/getSpaceTimeById', authMiddleware, spaceDayTimeSlotForMemberController.getTimeSlotDaySpaceIdDouble)
    .get('/getSpaceTime', authMiddleware, spaceDayTimeSlotForMemberController.getTimeSlotDaySpaceId)
    .get('/noGetSpaceTimeById', authMiddleware, spaceDayTimeSlotForMemberController.getNoTimeSlotDaySpaceId)
    .get('/getSpaceTimeALL', authMiddleware, spaceDayTimeSlotForMemberController.getTimeSlotDaySpaceIdALL)
    .get('/:id', authMiddleware, spaceDayTimeSlotForMemberController.getOne)
    .post('/', authMiddleware, spaceDayTimeSlotForMemberController.create)
    .post('/available', authMiddleware, spaceDayTimeSlotForMemberController.createTwo)
    .post('/createArray', authMiddleware, spaceDayTimeSlotForMemberController.createArray)
    .put('/:id', authMiddleware, spaceDayTimeSlotForMemberController.update)
    .delete('/:id', authMiddleware, spaceDayTimeSlotForMemberController.remove)

export default spaceDayTimeSlotForMemberRouter;
