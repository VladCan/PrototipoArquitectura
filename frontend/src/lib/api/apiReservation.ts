import { hc } from 'hono/client'
import { ApiReservation} from 'shared-types'

const client = hc <ApiReservation>('/')
export const apiReservation = client.api