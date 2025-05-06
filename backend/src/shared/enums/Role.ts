export const roles = ['ADMIN', 'MEMBER', 'GUEST','ADMIN'] as const;

export type Role = typeof roles[number];
