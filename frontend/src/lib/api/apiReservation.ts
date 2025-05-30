import { hc } from 'hono/client'
import { ApiReservation} from '../../../../shared-types/src'

const client = hc <ApiReservation>('/')
export const apiReservation = client.api