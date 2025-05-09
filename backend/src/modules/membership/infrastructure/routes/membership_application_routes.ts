// routes/member_request_routes.ts
import { Hono } from "hono";
import * as ctrl from "../controllers/membership_application_controller";
import { authMiddleware } from "../../../../shared/middlewares/authMiddleware";

const router = new Hono();

router.get("/", authMiddleware, ctrl.getAll);
router.post("/newMemberApplication", authMiddleware, ctrl.createNew);
// router.get("/:id", ctrl.getOne);
// router.put("/:id", ctrl.update);
// router.delete("/:id", ctrl.remove);

export default router;
