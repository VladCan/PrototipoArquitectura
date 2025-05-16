import { hc } from 'hono/client'
import { ApiReservation} from "../../../../backend/src/app"

const client = hc <ApiReservation>('/')
export const apiReservation = client.api