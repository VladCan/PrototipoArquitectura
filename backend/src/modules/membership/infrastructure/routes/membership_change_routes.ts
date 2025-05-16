// routes/membership_routes.ts
import { Hono } from 'hono';
import * as membershipChangeController from '../controllers/membership_change_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const eventRouter = new Hono()

.post("/suspendByMember", authMiddleware, membershipChangeController.sendSuspensionRequestByMember)
.post("/disaffiliateByMember", authMiddleware, membershipChangeController.sendAnulationRequestByMember)

.get('/', authMiddleware,membershipChangeController.getAllChangeRequests)
.get("/:id", authMiddleware, membershipChangeController.getChangeRequestDetail)
.post("/approve/:id", authMiddleware, membershipChangeController.approveChangeRequestByManager)
.post("/reject/:id", authMiddleware, membershipChangeController.rejectChangeRequestByManager)
.post("/managerRequest", authMiddleware, membershipChangeController.managerCreate);

export default eventRouter;
