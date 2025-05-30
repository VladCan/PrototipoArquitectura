import type { Hono } from 'hono'
import type {
  apiSpace,
  apiReservation,
  apiSpaceDayTimeSlotForMember,
  apiReservationInscription,
  apiBill,
  apiBillDetail,
  apiInscriptionXUser,
  apiReservationSpaceInscriptionUser,
  apiEvent,
  apiEventInscription,
  apiMembershipXMember,
  apiMembershipApplications,
  apiMembershipOperations,
  apiUsers,
  apiMembers,
  apiEmployees,
} from '../../backend/src/app'

export type ApiSpace = typeof apiSpace
export type ApiReservation = typeof apiReservation
export type ApiSpaceDayTimeSlotForMember = typeof apiSpaceDayTimeSlotForMember
export type ApiReservationInscription = typeof apiReservationInscription

export type ApiBill = typeof apiBill
export type ApiBillDetail = typeof apiBillDetail
export type ApiInscriptionXUser = typeof apiInscriptionXUser
export type ApiReservationSpaceInscriptionUser = typeof apiReservationSpaceInscriptionUser

export type ApiEvent = typeof apiEvent
export type ApiEventInscription = typeof apiEventInscription

export type ApiMembershipXMember = typeof apiMembershipXMember

export type ApiMembershipApplications = typeof apiMembershipApplications
export type ApiMembershipOperations = typeof apiMembershipOperations

export type ApiUsers = typeof apiUsers
export type ApiMembers = typeof apiMembers
export type ApiEmployees = typeof apiEmployees
