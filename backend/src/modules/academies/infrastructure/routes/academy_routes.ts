import { Hono } from "hono";
import * as academyController from "../controllers/academy_controller";
import { authMiddleware } from "../../../../shared/middlewares/authMiddleware";
const academyRouter = new Hono()
  .get("/", authMiddleware, academyController.getAll)
  .get("/all", academyController.getAllAcademies)
  .get("/:id", academyController.getOne)
  .post('/new', academyController.createNew)
  .post("/", academyController.create)
  .put("/:id", academyController.update)
  .delete("/:id", academyController.remove)
  .get("/course/:id", academyController.getAllCourses);
export default academyRouter;
