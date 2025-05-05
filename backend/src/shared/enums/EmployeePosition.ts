export const employeePosition = ['EVENTS', 'SPORTS', 'MEMBERSHIP'] as const;
export type EmployeePosition = typeof employeePosition[number];