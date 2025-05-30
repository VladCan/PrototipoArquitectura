import type { Context } from "hono";
export declare const getAll: (c: Context) => Promise<Response & import("hono").TypedResponse<{
    id: number;
    position: "ADMIN" | "MEMBER" | "GUEST" | "EVENTS" | "SPORTS" | "MEMBERSHIP";
    salary: number;
    active: boolean;
}[], import("hono/utils/http-status").ContentfulStatusCode, "json">>;
export declare const getOne: (c: Context) => Promise<Response>;
export declare const create: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            position?: string[] | undefined;
            salary?: string[] | undefined;
            active?: string[] | undefined;
        };
    };
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    id: number;
    position: "ADMIN" | "MEMBER" | "GUEST" | "EVENTS" | "SPORTS" | "MEMBERSHIP";
    salary: number;
    active: boolean;
}, 201, "json">)>;
export declare const update: (c: Context) => Promise<(Response & import("hono").TypedResponse<null, 204, "body">) | (Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            position?: string[] | undefined;
            salary?: string[] | undefined;
            active?: string[] | undefined;
        };
    };
}, 400, "json">)>;
export declare const remove: (c: Context) => Promise<Response & import("hono").TypedResponse<null, 204, "body">>;
