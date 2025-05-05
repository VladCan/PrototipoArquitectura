export const Action = ['CREATE', 'UPDATE', 'DELETE', 'LOGICAL_DELETE'] as const;
export type Action = typeof Action[number];