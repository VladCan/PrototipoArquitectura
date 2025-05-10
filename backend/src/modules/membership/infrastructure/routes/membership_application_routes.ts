// routes/member_request_routes.ts
import { Hono } from "hono";
import * as ctrl from "../controllers/membership_application_controller";
import { authMiddleware } from "../../../../shared/middlewares/authMiddleware";

const router = new Hono();

router.get("/all", authMiddleware, ctrl.getAll);
router.post("/newMemberApplication", authMiddleware, ctrl.createNew);
router.get("/", authMiddleware, ctrl.getMembershipApplications);
router.post("/:id/approve", authMiddleware, ctrl.approve);


export default router;
