// src/middlewares/authMiddleware.ts
import { verify } from 'hono/jwt'; // Usa la de Hono para JWT
import { env } from 'hono/adapter';

export const authMiddleware = async (c: any, next: () => Promise<void>) => {
  const authorization = c.req.header('Authorization');
  if (!authorization) {
    return c.json({ message: 'No Authorization header' }, 401);
  }

  const token = authorization.replace('Bearer ', '');

  try {
    const { JWT_SECRET } = env(c); // Asumiendo que lo tienes en variables de entorno
    const payload = await verify(token, JWT_SECRET);

    // Puedes guardar los datos del usuario en c.var si quieres usarlos luego
    c.set('user', payload);

    await next();
  } catch (error) {
    console.error('Token verification failed:', error);
    return c.json({ message: 'Invalid or expired token' }, 401);
  }
};
