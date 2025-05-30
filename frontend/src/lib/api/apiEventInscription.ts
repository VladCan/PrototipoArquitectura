import { hc } from 'hono/client'
import { ApiEventInscription } from 'shared-types'

const client = hc <ApiEventInscription>('/')
export const apiEventInscription = client.api