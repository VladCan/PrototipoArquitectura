import { hc } from 'hono/client'
import { ApiEvent } from "../../../../backend/src/app"

const client = hc <ApiEvent>('/')
export const apiEvent = client.api