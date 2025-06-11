import { Hono } from "hono";
import * as academyInscriptionController from "../controllers/academy_inscription_controller";
import { authMiddleware } from "../../../../shared/middlewares/authMiddleware";
const academyInscriptionRouter = new Hono()
  .post('/', academyInscriptionController.createInscription)
  .get("/", authMiddleware, academyInscriptionController.getAll)
  .get("/:id", academyInscriptionController.getOne)
  .post("/", academyInscriptionController.create)
  .put("/:id", academyInscriptionController.update)
  .post("/removeInscription", academyInscriptionController.removeInscription)
  .post("/check", academyInscriptionController.areUsersInscribedInAcademyCourse)
  .post("/inscriptions", academyInscriptionController.getInscriptionDetailsForUsers);
export default academyInscriptionRouter;
