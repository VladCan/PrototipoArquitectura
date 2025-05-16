export const action = ['CREATE', 'UPDATE', 'DELETE', 'LOGICAL_DELETE'] as const;
export type Action = typeof action[number];