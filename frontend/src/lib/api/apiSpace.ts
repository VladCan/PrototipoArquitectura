import { hc } from 'hono/client'
import { ApiSpace} from '../../../../shared-types/src'

const client = hc <ApiSpace>('/')
export const apiSpace = client.api