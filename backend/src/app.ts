import { Hono } from 'hono'
import { logger } from 'hono/logger'
import eventRouter from './modules/events/infrastructure/routes/event_routes';
import  reservationRouter  from './modules/events/infrastructure/routes/reservation_routes';
import authrouter from './modules/auth/infrastructure/routes/AuthRoutes';
import { cors } from 'hono/cors';

import memberTypeRouter from './modules/membership/infrastructure/routes/member_type_routes'
import memberRequestRouter from './modules/membership/infrastructure/routes/member_request_routes'


import { academyRoute } from './routes/academy';  
import { academyCourseRoute } from './routes/academyCourse';
import { academyInscriptionRoute } from './routes/academyInscription';
import { auditoryRoute } from './routes/auditory';
// import { billRoute } from './routes/bill';
import { billDetailRoute } from './routes/billDetail';
import { clubRoute } from './routes/club';
import { reservation } from './db/schema/Reservation';





const app = new Hono()
app.use(
    '*',
    cors({
      origin: '*', // acepta solicitudes desde cualquier dominio
    })
  )
  const api = app.basePath('/api')

api.route('/auth',authrouter);
api.route('/events', eventRouter);
api.route('/member-types', memberTypeRouter)
api.route('/member-requests', memberRequestRouter)

<<<<<<< HEAD
app.route('/reservation', reservationRouter);
//app.route('/auth',authrouter);
//app.route('/events', eventRouter);
/*
const api = app.basePath('/api')
api.route('/academy', academyRoute);
api.route('/academyCourse', academyCourseRoute);
api.route('/academyInscription', academyInscriptionRoute);
api.route('/billDetail', billDetailRoute);
=======

api.route('/academies', academyRoute);
api.route('/academyCourses', academyCourseRoute);
api.route('/academyInscriptions', academyInscriptionRoute);
api.route('/billDetails', billDetailRoute);
>>>>>>> origin
api.route('/club', clubRoute)
//api.route('/bill', billRoute);
//api.route('/auditory', auditoryRoute);

*/







export default app // for Cloudflare Workers or Bun