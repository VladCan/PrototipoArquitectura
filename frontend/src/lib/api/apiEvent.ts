import { hc } from 'hono/client'
import { ApiEvent } from 'shared-types'
const client = hc <ApiEvent>('/')
export const apiEvent = client.api