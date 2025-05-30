// routes/membership_routes.ts
import { Hono } from "hono";
import * as membershipChangeController from "../controllers/membership_change_controller";
import { authMiddleware } from "../../../../shared/middlewares/authMiddleware";
const membershipChangeRouter = new Hono()

  // Rutas estáticas primero
  .post(
    "/suspendByMember",
    authMiddleware,
    membershipChangeController.sendSuspensionRequestByMember
  )
  .post(
    "/disaffiliateByMember",
    authMiddleware,
    membershipChangeController.sendAnulationRequestByMember
  )

  .get("/", authMiddleware, membershipChangeController.getAllChangeRequests)

  .post(
    "/managerRequest",
    authMiddleware,
    membershipChangeController.managerCreate
  )
  .get(
    "/member-initiated",
    authMiddleware,
    membershipChangeController.listMemberInitiated
  )

  // Rutas con parámetro dinámico al final
  .get(
    "/:id",
    authMiddleware,
    membershipChangeController.getChangeRequestDetail
  )
  .post(
    "/:id/approve",
    authMiddleware,
    membershipChangeController.approveChangeRequestByManager
  )
  .post(
    "/:id/reject",
    authMiddleware,
    membershipChangeController.rejectChangeRequestByManager
  );

export default membershipChangeRouter;
