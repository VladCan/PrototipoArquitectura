import { Hono } from 'hono'
import { logger } from 'hono/logger'
import { cors } from 'hono/cors';

import eventRouter from './modules/events/infrastructure/routes/event_routes';
import authrouter from './modules/auth/infrastructure/routes/AuthRoutes';
import spaceRouter from './modules/reservations/infrastructure/routes/space_routes';
import memberTypeRouter from './modules/membership/infrastructure/routes/member_type_routes'
import memberRequestRouter from './modules/membership/infrastructure/routes/member_request_routes'



const app = new Hono()
app.use(
    '*',
    cors({
      origin: '*', // acepta solicitudes desde cualquier dominio
    })
  )

app.route('/auth',authrouter);
app.route('/events', eventRouter);

const api = app.basePath('/api')
api.route('/space', spaceRouter);
api.route('/member-types', memberTypeRouter)
api.route('/member-requests', memberRequestRouter)







export default app // for Cloudflare Workers or Bun
