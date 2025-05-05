export const membershipState = ['ENDED', 'ACTIVE', 'ON_REVISION'] as const;
export type MembershipState = typeof membershipState[number];