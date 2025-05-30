import { hc } from 'hono/client'
import { ApiBill } from '../../../../shared-types/src'

const client = hc <ApiBill>('/')
export const apiBill = client.api