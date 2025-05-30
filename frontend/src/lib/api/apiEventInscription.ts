import { hc } from 'hono/client'
import { ApiEventInscription } from '../../../../shared-types/src'

const client = hc <ApiEventInscription>('/')
export const apiEventInscription = client.api