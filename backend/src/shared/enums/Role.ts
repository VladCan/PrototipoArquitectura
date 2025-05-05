export const roles = ['ADMIN', 'MEMBER', 'GUEST'] as const;

export type Role = typeof roles[number];
