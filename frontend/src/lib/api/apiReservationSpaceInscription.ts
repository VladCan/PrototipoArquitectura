import { hc } from 'hono/client'
import { ApiReservationSpaceInscriptionUser } from 'shared-types'

const client = hc <ApiReservationSpaceInscriptionUser>('/')
export const apiReservationSpaceInscriptionUser = client.api