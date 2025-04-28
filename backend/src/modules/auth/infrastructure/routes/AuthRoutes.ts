import { Hono } from 'hono';
import { AuthController } from '../controllers/AuthController';

const authController = new AuthController();
const router = new Hono();

// Definimos las rutas para login y register
router.post('/register', (c) => authController.register(c));
router.post('/login', (c) => authController.login(c));

export default router;
