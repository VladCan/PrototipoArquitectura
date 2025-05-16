import { Hono } from 'hono';
import { AuthController } from '../controllers/AuthController';

const authController = new AuthController();
const authRouter = new Hono();

// Definimos las rutas para login y register
authRouter.post('/register', (c) => authController.register(c));
authRouter.post('/login', (c) => authController.login(c));
authRouter.get('/healthcheck', authController.healthcheck);
export default authRouter;
