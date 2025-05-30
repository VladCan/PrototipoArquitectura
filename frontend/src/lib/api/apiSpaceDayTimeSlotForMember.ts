import { hc } from 'hono/client'
import { ApiSpaceDayTimeSlotForMember } from '@server/src/app'

const client = hc <ApiSpaceDayTimeSlotForMember>('/')
export const apiSpaceDayTimeSlotForMember = client.api