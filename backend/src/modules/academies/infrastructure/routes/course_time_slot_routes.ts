import { Hono } from "hono";
import * as courseTimeSlotController from "../controllers/course_time_slot_controller";
import { authMiddleware } from "../../../../shared/middlewares/authMiddleware";
const courseTimeSlotRouter = new Hono()
  .get("/", authMiddleware, courseTimeSlotController.getAll)
  .get("/:id", courseTimeSlotController.getOne)
  .post("/", courseTimeSlotController.create)
  .put("/:id", courseTimeSlotController.update)
  .delete("/:id", courseTimeSlotController.remove);

export default courseTimeSlotRouter;
