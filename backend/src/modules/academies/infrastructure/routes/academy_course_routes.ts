import { Hono } from "hono";
import * as academyCourseController from "../controllers/academy_course_controller";
import { authMiddleware } from "../../../../shared/middlewares/authMiddleware";
const academyCourseRouter = new Hono()
  .get("/", authMiddleware, academyCourseController.getAll)
  .get("/:id", academyCourseController.getOne)
  .get("/getCoursesByAcademyId/:id", academyCourseController.getCoursesByAcademyId)
  .post("/", academyCourseController.create)
  .post("/addCoursesByAcademyId", academyCourseController.addCoursesByAcademyId)
  .put("/editCourseById", academyCourseController.editCourseById)
  .put("/removeCourse/:id", academyCourseController.removeCourse)
  .put("/:id", academyCourseController.update)
  .delete("/:id", academyCourseController.remove)
  .post("/createCourseTimeSlot", academyCourseController.createCourseTimeSlot)
  .delete(
    "/deleteCourseWithReservations/:id",
    academyCourseController.deleteCourseWithReservations
  )
  .put(
    "/updateCourseWithReservations/:id", academyCourseController.updateCourseWithReservations)
  .get("/courseWithReservationsDetail/:id", academyCourseController.getCourseWithDetailsSimple)
  .get("/pricing/:id", academyCourseController.getCoursePricing)
  .get("/timeSlot/:id", academyCourseController.getTimeSlotsByCourseId);
export default academyCourseRouter;
