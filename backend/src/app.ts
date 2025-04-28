import { Hono } from 'hono'
import { logger } from 'hono/logger'
import eventRouter from './modules/events/infrastructure/routes/event_routes';
import authrouter from './modules/auth/infrastructure/routes/auth_routes';
const app = new Hono()
app.use('*', logger())
app.route('/auth',authrouter);
app.route('/events', eventRouter);
export default app // for Cloudflare Workers or Bun