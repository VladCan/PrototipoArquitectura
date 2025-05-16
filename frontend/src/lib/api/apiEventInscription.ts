import { hc } from 'hono/client'
import { ApiEventInscription } from "../../../../backend/src/app"

const client = hc <ApiEventInscription>('/')
export const apiEventInscription = client.api