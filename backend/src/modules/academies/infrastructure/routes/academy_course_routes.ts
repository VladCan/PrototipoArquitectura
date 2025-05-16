import { Hono } from 'hono';
import * as academyCourseController from '../controllers/academy_course_controller';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'; 
const academyCourseRouter = new Hono();
academyCourseRouter.get('/', authMiddleware,academyCourseController.getAll);
academyCourseRouter.get('/:id', academyCourseController.getOne);
academyCourseRouter.post('/', academyCourseController.create);
academyCourseRouter.put('/:id', academyCourseController.update);
academyCourseRouter.delete('/:id', academyCourseController.remove);

export default academyCourseRouter;
