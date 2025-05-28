import { AuthService } from '../../application/AuthService';
import { authInsertSchema } from '../../../../db/schema/Auth'; // Corrige tu path a schema centralizado
import type { Context } from 'hono';
import { setCookie } from 'hono/cookie';

export class AuthController {
  private readonly authService = new AuthService();
  async me(c: Context) {
    try {
      const account = c.get('account'); // ← directamente desde el middleware
      const getUser = await this.authService.getUserByAccountID(account.sub);
      return c.json({account:account,user:getUser}, 200);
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
        username: validatedData.username ?? '',
        password: validatedData.password ?? '',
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
      const { token, account, user } = result;

      // Establecer cookie segura con HttpOnly y otras opciones
      setCookie(c,'token', token, {
        httpOnly: true,
        secure: false,
        path: '/',
        sameSite: 'lax',
        maxAge: 1000,
      });
      return c.json(
        {
          message: 'Login successful',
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
  async googleLoginRedirect(c: Context) {
    const params = new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID!,
      redirect_uri: process.env.GOOGLE_REDIRECT_URI!,
      response_type: 'code',
      scope: 'openid email profile',
      access_type: 'offline',
      prompt: 'consent',
    });

    return c.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
  }

  async googleCallback(c: Context) {
    const code = c.req.query('code');
    if (!code) return c.json({ message: 'Code not provided' }, 400);

    // Intercambiar código por token
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI!,
        grant_type: 'authorization_code',
      }),
    });

    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text();
      return c.json({ message: `Token exchange failed: ${errorText}` }, 400);
    }

    const tokenData = await tokenResponse.json() as { id_token?: string };

    // Decodificar id_token para obtener info usuario
    const idToken = tokenData.id_token;
    if (!idToken) return c.json({ message: 'No id_token in response' }, 400);

    // Decodificamos el id_token sin validar con jose (para simplicidad)
    const base64Payload = idToken.split('.')[1];
    if (!base64Payload) {
      return c.json({ message: 'Invalid id_token format' }, 400);
    }
    const payload = JSON.parse(Buffer.from(base64Payload, 'base64').toString());

    // Extraemos info
    const email: string = payload.email;
    const username: string = payload.name || '';
    const googleId: string = payload.sub;

    if (!email || !googleId) {
      return c.json({ message: 'Invalid token payload' }, 400);
    }

    // Buscar o crear usuario según tu lógica
    const userAccount = await this.authService.findOrCreateGoogleUser({
      email,
      username,
      googleId,
      oauthProvider: 'google',
    });

    // Generar JWT con tu método actual (usando hono/jwt)
    const token = await this.authService.createJWT({
      id: userAccount.id,
      email: userAccount.email,
      role: userAccount.role,
    });

    // Set cookie seguro con httpOnly y redirigir al frontend
    setCookie(c, 'token', token, {
      httpOnly: true,
      secure: false,
      path: '/',
      sameSite: 'lax',
      maxAge: 3600,
    });

    return c.redirect(process.env.FRONTEND_URL!);
  }
  async logout(c: Context) {
    c.header(
      'Set-Cookie',
      'token=; Path=/; HttpOnly; Max-Age=0; SameSite=Strict; Secure'
    );
    return c.json({ message: 'Logged out successfully' });
  }
  async healthcheck(c: Context) {
    return c.json({ message: 'Auth service is running' }, 200);
  }
}
