import { hc } from 'hono/client'
import { type ApiRouteSpace } from '../../../backend/src/app'

const spaceClient = hc<ApiRouteSpace>('/')

export const apiSpace = spaceClient.api
