import { hc } from 'hono/client'
import { ApiReservationSpaceInscriptionUser } from '@server/src/app'

const client = hc <ApiReservationSpaceInscriptionUser>('/')
export const apiReservationSpaceInscriptionUser = client.api