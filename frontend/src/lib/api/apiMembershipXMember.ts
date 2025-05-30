import { hc } from 'hono/client'
import { ApiMembershipXMember} from '../../../../shared-types/src'

const client = hc <ApiMembershipXMember>('/')

export const apiMembershipXMember = client.api