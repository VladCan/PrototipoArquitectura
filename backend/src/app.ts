import { Hono } from 'hono'
import { logger } from 'hono/logger'
import eventRouter from './modules/events/infrastructure/routes/event_routes';
import authrouter from './modules/auth/infrastructure/routes/AuthRoutes';
import { cors } from 'hono/cors';
import spaceRouter from './modules/space/infrastructure/routes/space_routes';
import spaceDayTimeSlotForMemberRouter from './modules/spaceDayTimeForMember/infrastructures/routes/spaceDayTimeSlotForMember_routes';


const app = new Hono()
app.use(
    '*',
    cors({
      origin: '*', // acepta solicitudes desde cualquier dominio
    })
  )


app.route('/auth',authrouter);
app.route('/events', eventRouter);
app.route('/space', spaceRouter);
app.route('/spaceDayTimeSlotForMember', spaceDayTimeSlotForMemberRouter);


export default app // for Cloudflare Workers or Bun
