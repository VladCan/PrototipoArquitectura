import { hc } from 'hono/client'
import { ApiSpaceDayTimeSlotForMember } from '../../../../shared-types/src'

const client = hc <ApiSpaceDayTimeSlotForMember>('/')
export const apiSpaceDayTimeSlotForMember = client.api