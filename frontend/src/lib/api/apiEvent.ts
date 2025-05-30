import { hc } from 'hono/client'
import { ApiEvent } from '../../../../shared-types/src'

const client = hc <ApiEvent>('/')
export const apiEvent = client.api