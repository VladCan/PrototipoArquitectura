import { hc } from 'hono/client'
import { ApiEvent } from '@server/src/app'

const client = hc <ApiEvent>('/')
export const apiEvent = client.api