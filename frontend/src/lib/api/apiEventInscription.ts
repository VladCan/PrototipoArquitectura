import { hc } from 'hono/client'
import { ApiEventInscription } from '@server/src/app'

const client = hc <ApiEventInscription>('/')
export const apiEventInscription = client.api