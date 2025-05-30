import { hc } from 'hono/client'
import { ApiSpace} from '@server/src/app'

const client = hc <ApiSpace>('/')
export const apiSpace = client.api