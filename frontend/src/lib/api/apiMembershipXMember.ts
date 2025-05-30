import { hc } from 'hono/client'
import { ApiMembershipXMember} from 'shared-types'

const client = hc <ApiMembershipXMember>('/')

export const apiMembershipXMember = client.api