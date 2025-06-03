import { Hono } from "hono";
import { AuthController } from "../controllers/AuthController";
import { authMiddleware } from "../../../../shared/middlewares/authMiddleware";

const authController = new AuthController();
const authRouter = new Hono()
  // Definimos las rutas para login y register
  .post("/register", authMiddleware, (c) => authController.register(c)) // por qué estaba eso
  .post("/login", (c) => authController.login(c))
  .get("/healthcheck", authController.healthcheck)
  .post("/google", (c) => authController.googleTokenLogin(c))
  .get("/me", authMiddleware, (c) => authController.me(c))
  .get("/logout", (c) => authController.logout(c))
  .get("/accounts", authMiddleware, (c) => authController.getAccounts(c))
  .get("/:id", authMiddleware, (c) => authController.getAccountById(c));

export default authRouter;
