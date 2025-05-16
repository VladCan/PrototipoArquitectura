import { hc } from 'hono/client'
import { ApiBillDetail } from "../../../../backend/src/app"

const client = hc <ApiBillDetail>('/')
export const apiBillDetail = client.api