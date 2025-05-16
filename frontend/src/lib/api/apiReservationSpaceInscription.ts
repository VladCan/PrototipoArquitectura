import { hc } from 'hono/client'
import { ApiReservationSpaceInscriptionUser } from "../../../../backend/src/app"

const client = hc <ApiReservationSpaceInscriptionUser>('/')
export const apiReservationSpaceInscriptionUser = client.api