import { hc } from 'hono/client'
import { ApiBill } from 'shared-types'

const client = hc <ApiBill>('/')
export const apiBill = client.api