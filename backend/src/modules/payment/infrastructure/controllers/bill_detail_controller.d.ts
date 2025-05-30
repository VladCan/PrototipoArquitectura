import type { Context } from 'hono';
export declare const getAll: (c: Context) => Promise<Response & import("hono").TypedResponse<{
    id: number;
    billId: number;
    price: string;
    discount: string | null;
    finalPrice: string;
    description: string | null;
}[], import("hono/utils/http-status").ContentfulStatusCode, "json">>;
export declare const getOne: (c: Context) => Promise<Response>;
export declare const create: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            description?: string[] | undefined;
            billId?: string[] | undefined;
            price?: string[] | undefined;
            discount?: string[] | undefined;
            finalPrice?: string[] | undefined;
        };
    };
}, 400, "json">) | (Response & import("hono").TypedResponse<{}, 201, "json">)>;
export declare const update: (c: Context) => Promise<(Response & import("hono").TypedResponse<null, 204, "body">) | (Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            description?: string[] | undefined;
            billId?: string[] | undefined;
            price?: string[] | undefined;
            discount?: string[] | undefined;
            finalPrice?: string[] | undefined;
        };
    };
}, 400, "json">)>;
export declare const remove: (c: Context) => Promise<Response & import("hono").TypedResponse<null, 204, "body">>;
