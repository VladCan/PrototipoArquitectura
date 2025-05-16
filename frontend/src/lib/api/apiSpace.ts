import { hc } from 'hono/client'
import { ApiSpace} from "../../../../backend/src/app"

const client = hc <ApiSpace>('/')
export const apiSpace = client.api