import { Hono } from "hono";
import * as academyController from "../controllers/academy_controller";
import { authMiddleware } from "../../../../shared/middlewares/authMiddleware";
const academyRouter = new Hono()
  .get("/", authMiddleware, academyController.getAll)
  .get('/getInfo/:id', academyController.getContactInfo)
  .get("/allBasicInfo", academyController.getAllBasicAcademyInfo)
  .get("/all", academyController.getAllAcademies)
  .get("/inscription/:id", academyController.getAcademyInscriptionById)
  .get("/:id", academyController.getOne)
  .get("/special/:id", academyController.getOneSpecial)
  .put('/cancelInscription/:id', academyController.CancelInscription)
  .post('/createAcademySolo', academyController.createAcademySolo)
  .post('/new', academyController.createNew)
  .post("/", academyController.create)
  .put('/editAcademyById/:id', academyController.editAcademyById)
  .put("/:id", academyController.update)
  .delete("/cancel/:id", academyController.deleteAcademyById)
  .delete("/:id", academyController.remove)
  .get("/course/:id", academyController.getAllCourses);
export default academyRouter;
