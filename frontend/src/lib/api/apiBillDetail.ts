import { hc } from 'hono/client'
import { ApiBillDetail } from '../../../../shared-types/src'

const client = hc <ApiBillDetail>('/')
export const apiBillDetail = client.api