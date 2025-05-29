import { Hono } from 'hono'
import { ClubController } from '../controllers/ClubController'
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'

const clubController = new ClubController()
const clubRouter = new Hono()

// GET /config/club → Obtener datos generales del club
clubRouter.get('/club', (c) => clubController.getConfig(c))

// PUT /config/club → Actualizar datos del club
clubRouter.put('/club', authMiddleware, (c) => clubController.updateConfig(c))

export default clubRouter
