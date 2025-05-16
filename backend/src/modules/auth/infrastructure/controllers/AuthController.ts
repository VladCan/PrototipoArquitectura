import { AuthService } from '../../application/AuthService';
import { authInsertSchema } from '../../../../db/schema/Auth'; // Corrige tu path a schema centralizado
import type { Context } from 'hono';

export class AuthController {
  private readonly authService = new AuthService();

  async register(c: Context) {
    try {
      const body = await c.req.json();
      const validatedData = authInsertSchema.parse(body);

      const account = await this.authService.register({
        email: validatedData.email,
        username: validatedData.username,
        password: validatedData.password,
        role: validatedData.role,
      });

      return c.json(
        { message: 'Account created', account: { id: account.id, email: account.email, role: account.role} },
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
        throw new Error('Email and password are required');
      }

      const result = await this.authService.login(email, password);
      return c.json(result, 200);
    } catch (error) {
      console.error(error);
      return c.json({ message: (error as Error).message }, 401);
    }
  }
  async healthcheck(c: Context) {
    return c.json({ message: 'Auth service is running' }, 200);
  }
}
