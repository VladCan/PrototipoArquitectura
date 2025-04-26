import { Hono } from 'hono'
import eventRouter from './eventos/routes/event_routes';
const app = new Hono()
app.route('/events', eventRouter);
export default app // for Cloudflare Workers or Bun