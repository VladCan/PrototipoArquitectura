import { hc } from 'hono/client'
import { ApiMembershipXMember} from "../../../../backend/src/app"

const client = hc <ApiMembershipXMember>('/')

export const apiMembershipXMember = client.api