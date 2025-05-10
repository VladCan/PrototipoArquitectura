import { Hono } from 'hono'
import { logger } from 'hono/logger'
import { cors } from 'hono/cors';


import authrouter from './modules/auth/infrastructure/routes/AuthRoutes';

// MEMBERSHIP
import memberTypeRouter from './modules/membership/infrastructure/routes/member_type_routes'
import memberRequestRouter from './modules/membership/infrastructure/routes/member_request_routes'
import membershipApplicationRouter from './modules/membership/infrastructure/routes/membership_application_routes'
import memberRouter from "./modules/membership/infrastructure/routes/member_routes";


// RESERVATIONS
import reservationInscriptionRouter from './modules/reservations/infrastructure/routes/reservation_inscription_routes';
import reservationRouter  from './modules/reservations/infrastructure/routes/reservation_routes';
import spaceRouter from './modules/reservations/infrastructure/routes/space_routes';
import spaceDayTimeSlotForMemberRouter from './modules/reservations/infrastructure/routes/spaceDayTimeSlotForMember_routes';

// EVENTS
import eventRouter from './modules/events/infrastructure/routes/event_routes';
import eventInscriptionRouter from './modules/events/infrastructure/routes/event_inscription_routes';

// ACADEMIES
import academyRouter from './modules/academies/infrastructure/routes/academy_routes';
import academyInscriptionRouter from './modules/academies/infrastructure/routes/academy_inscription_routes';
import academyCourseRouter from './modules/academies/infrastructure/routes/academy_course_routes';
import courseTimeSlotRouter from './modules/academies/infrastructure/routes/course_time_slot_routes';

import { academyRoutes } from './routes/academy';
import userRouter from './modules/users/infrastructure/routes/user_routes';
import employeeRouter from './modules/users/infrastructure/routes/employee_routes';


const app = new Hono()
app.use(
    '*',
    cors({
      origin: '*', // acepta solicitudes desde cualquier dominio
    })
  )


//app.route('/auth',authrouter);
//app.route('/events', eventRouter);


//const api = app.basePath('/api')
const apiRouteSpace = app.basePath('/api').route('/space', spaceRouter);
//api.route('/member-types', memberTypeRouter)
//api.route('/member-requests', memberRequestRouter)
//api.route('/reservation', reservationRouter);

const api = app.basePath('/api')
api.route('/space', spaceRouter);
api.route('/member-types', memberTypeRouter)
//ignorar a este
api.route('/member-requests', memberRequestRouter)
//usar este para la soli de membresía, recibe todo lo que la compone
api.route('/membership-applications', membershipApplicationRouter)
api.route("/members", memberRouter);
api.route('/users', userRouter);
api.route('/employees', employeeRouter);

api.route('/space', spaceRouter);
api.route('/reservation', reservationRouter);

//app.route('/auth',authrouter);
//app.route('/events', eventRouter);
/*
const api = app.basePath('/api')
api.route('/academy', academyRoute);
api.route('/academyCourse', academyCourseRoute);
api.route('/academyInscription', academyInscriptionRoute);
api.route('/billDetail', billDetailRoute);
api.route('/club', clubRoute)
//api.route('/bill', billRoute);
//api.route('/auditory', auditoryRoute);
api.route('/event', eventRouter);
api.route('/reservation-inscription', reservationInscriptionRouter);
api.route('/reservation', reservationRouter);
api.route('/academy', academyRouter);

*/



export default app // for Cloudflare Workers or Bun
export type ApiRouteSpace = typeof apiRouteSpace // for Bun