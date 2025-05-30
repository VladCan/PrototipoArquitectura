import { hc } from 'hono/client'
import { ApiBillDetail } from 'shared-types'

const client = hc <ApiBillDetail>('/')
export const apiBillDetail = client.api