import { Hono } from "hono";
import * as ctrl from "../controllers/member_type_controller";
import { authMiddleware } from "../../../../shared/middlewares/authMiddleware";

const router = new Hono()

.get(  "/:id/document-formats",  authMiddleware,  ctrl.getDocumentFormatsByMemberType)

  .get("/", authMiddleware, ctrl.getAll)
  .get("/:id", authMiddleware, ctrl.getOne)
  .post("/", authMiddleware, ctrl.create)
  .put("/:id", authMiddleware, ctrl.update)
  .delete("/:id", authMiddleware, ctrl.remove)

export default router;
