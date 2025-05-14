import { hc } from 'hono/client'
import { ApiReservationInscription } from "../../../../backend/src/app"

const client = hc <ApiReservationInscription>('/')
export const apiReservationInscription = client.api