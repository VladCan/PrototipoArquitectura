export const roles = ['admin', 'member', 'guest'] as const;

export type Role = typeof roles[number];
