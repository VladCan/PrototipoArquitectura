import type { Context } from 'hono';
export declare const getAll: (c: Context) => Promise<Response & import("hono").TypedResponse<{
    id: number;
    finalAmount: string;
    status: "PENDING" | "PAID" | "OVERDUE" | "CANCELLED";
    description: string | null;
    createdAt: string;
    dueDate: string | null;
    userId: number;
}[], import("hono/utils/http-status").ContentfulStatusCode, "json">>;
export declare const getOne: (c: Context) => Promise<Response>;
export declare const create: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            status?: string[] | undefined;
            description?: string[] | undefined;
            finalAmount?: string[] | undefined;
            createdAt?: string[] | undefined;
            dueDate?: string[] | undefined;
            userId?: string[] | undefined;
        };
    };
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    id: number;
    finalAmount: string;
    status: "PENDING" | "PAID" | "OVERDUE" | "CANCELLED";
    description: string | null;
    createdAt: string;
    dueDate: string | null;
    userId: number;
}, 201, "json">)>;
export declare const update: (c: Context) => Promise<(Response & import("hono").TypedResponse<null, 204, "body">) | (Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            status?: string[] | undefined;
            description?: string[] | undefined;
            finalAmount?: string[] | undefined;
            createdAt?: string[] | undefined;
            dueDate?: string[] | undefined;
            userId?: string[] | undefined;
        };
    };
}, 400, "json">)>;
export declare const remove: (c: Context) => Promise<Response & import("hono").TypedResponse<null, 204, "body">>;
export declare const recalculate: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: string;
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    billId: number;
    finalAmount: string;
}, import("hono/utils/http-status").ContentfulStatusCode, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 500, "json">)>;
