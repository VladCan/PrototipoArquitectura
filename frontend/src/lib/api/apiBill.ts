import { hc } from 'hono/client'
import { ApiBill } from '@server/src/app'

const client = hc <ApiBill>('/')
export const apiBill = client.api