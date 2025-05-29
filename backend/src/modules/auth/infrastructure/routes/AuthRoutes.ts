import { Hono } from 'hono';
import { AuthController } from '../controllers/AuthController';
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware';

const authController = new AuthController();
const authRouter = new Hono();

// Definimos las rutas para login y register
authRouter.post('/register', /*authMiddleware,*/(c) => authController.register(c)); // por qué estaba eso?
authRouter.post('/login', (c) => authController.login(c));
authRouter.get('/healthcheck', authController.healthcheck);
authRouter.post('/google', (c) => authController.googleTokenLogin(c));
authRouter.get('/me',authMiddleware ,(c) => authController.me(c));
authRouter.get('/logout', (c) => authController.logout(c));
export default authRouter;
