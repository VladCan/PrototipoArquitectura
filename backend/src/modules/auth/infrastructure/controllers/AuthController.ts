import { AuthService } from "../../application/AuthService";
import { authInsertSchema } from "../../../../db/schema/Auth"; // Corrige tu path a schema centralizado
import type { Context } from "hono";
import { setCookie } from "hono/cookie";

export class AuthController {
  private readonly authService = new AuthService();
  async me(c: Context) {
    try {
      const account = c.get("account"); // ← directamente desde el middleware
      const getUser = await this.authService.getUserByAccountID(account.sub);
      return c.json({ account: account, user: getUser }, 200);
    } catch (error) {
      return c.json({ message: (error as Error).message }, 401);
    }
  }
  async register(c: Context) {
    try {
      const body = await c.req.json();
      const validatedData = authInsertSchema.parse(body);

      const account = await this.authService.register({
        email: validatedData.email,
        username: validatedData.username ?? "",
        password: validatedData.password ?? "",
        role: validatedData.role,
      });

      return c.json(
        {
          message: "Account created",
          account: { id: account.id, email: account.email, role: account.role },
        },
        201
      );
    } catch (error) {
      console.error(error);
      return c.json({ message: (error as Error).message }, 400);
    }
  }

  async login(c: Context) {
    try {
      const body = await c.req.json();
      const { email, password } = body;

      if (!email || !password) {
        throw new Error("Email and password are required");
      }

      const result = await this.authService.login(email, password);
      const { token, account, user } = result;

      // Establecer cookie segura con HttpOnly y otras opciones
      setCookie(c, "token", token, {
        httpOnly: true,
        secure: false,
        path: "/",
        sameSite: "lax",
        maxAge: 1000,
      });
      return c.json(
        {
          message: "Login successful",
          account: { email: account.email },
          user: { id: user?.id, name: user?.name, lastname: user?.lastname },
        },
        200
      );
    } catch (error) {
      console.error(error);
      return c.json({ message: (error as Error).message }, 401);
    }
  }
  //nuevos métodos para Google OAuth
  //******************************************************************************** */
  async googleTokenLogin(c: Context) {
    try {
      const body = await c.req.json();
      console.log("Request body:", body);
      const idToken = body?.credentialResponse?.credential;
      console.log("ID Token:", idToken);
      if (!idToken) {
        return c.json({ error: "Missing idToken" }, 400);
      }
      const decoded = await this.authService.decodeGoogleToken(idToken);
      if (!decoded) {
        return c.json({ error: "Invalid ID token" }, 401);
      }
      const { account, user } =
        await this.authService.findOrCreateUserFromGoogle(decoded);

      // Generar JWT
      const token = await this.authService.createJWT(account);

      // Setear cookie
      setCookie(c, "token", token, {
        httpOnly: true,
        secure: false,
        path: "/",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7,
      });

      return c.json(
        {
          message: "Login successful",
          account: { email: account.email, role: account.role },
          user: user
            ? {
                id: user.id,
                name: user.name,
                lastname: user.lastname,
              }
            : null,
        },
        200
      );
    } catch (error) {
      console.error(error);
      return c.json(
        { message: (error as Error).message || "Error logging in" },
        500
      );
    }
  }

  async logout(c: Context) {
    c.header(
      "Set-Cookie",
      "token=; Path=/; HttpOnly; Max-Age=0; SameSite=Strict; Secure"
    );
    return c.json({ message: "Logged out successfully" });
  }
  async healthcheck(c: Context) {
    return c.json({ message: "Auth service is running" }, 200);
  }
}
