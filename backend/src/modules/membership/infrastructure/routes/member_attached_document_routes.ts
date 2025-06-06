import { Hono } from 'hono'
import { createMultiple } from '../controllers/member_attached_document_controller'
import { authMiddleware } from '../../../../shared/middlewares/authMiddleware'

export const memberAttachedDocumentRouter = new Hono()

/**
 * POST /api/member-requests/:id/documents
 *   Crea varios registros de member_attached_document para la solicitud con ID = :id.
 */


export default memberAttachedDocumentRouter;

