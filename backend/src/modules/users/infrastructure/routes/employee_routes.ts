// routes/employee_routes.ts
import { Hono } from "hono";
import * as ctrl from "../controllers/employee_controller";
import { authMiddleware } from "../../../../shared/middlewares/authMiddleware";

const router = new Hono();

router.get("/", authMiddleware, ctrl.getAll);
router.get("/:id", authMiddleware, ctrl.getOne);
router.post("/", authMiddleware, ctrl.create);
router.put("/:id", authMiddleware, ctrl.update);
router.delete("/:id", authMiddleware, ctrl.remove);

export default router;
