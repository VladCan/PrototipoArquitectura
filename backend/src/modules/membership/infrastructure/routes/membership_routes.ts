// routes/membership_routes.ts
import { Hono } from 'hono';
import * as membershipController from '../controllers/membership_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const eventRouter = new Hono()

.get('/', authMiddleware,membershipController.getAll)
.get('/:id', membershipController.getOne)
.post('/', membershipController.create)
.put('/:id', membershipController.update)
.delete('/:id', membershipController.remove)
.post("/suspendByMember", authMiddleware, membershipController.sendSuspensionRequestByMember)
.post("/disaffiliateByMember", authMiddleware, membershipController.sendAnulationRequestByMember)

.get('/changeRequests', authMiddleware,membershipController.getAllChangeRequests)
.get("/changeRequests/:id", authMiddleware, membershipController.getChangeRequestDetail)
.post("/approveChange/:id", authMiddleware, membershipController.approveChangeRequestByManager)
.post("/rejectChange/:id", authMiddleware, membershipController.rejectChangeRequestByManager)
.post("/managerChangeRequest", authMiddleware, membershipController.managerCreate);

export default eventRouter;
