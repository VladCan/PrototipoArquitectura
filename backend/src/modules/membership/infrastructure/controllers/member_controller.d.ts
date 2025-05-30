import type { Context } from "hono";
export declare const getAll: (c: Context) => Promise<Response & import("hono").TypedResponse<{
    id: number;
    subCode: string;
    isActive: boolean;
    memberTypeId: number;
}[], import("hono/utils/http-status").ContentfulStatusCode, "json">>;
export declare const getOne: (c: Context) => Promise<Response>;
export declare const create: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            isActive?: string[] | undefined;
            subCode?: string[] | undefined;
            memberTypeId?: string[] | undefined;
        };
    };
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    id: number;
    subCode: string;
    isActive: boolean;
    memberTypeId: number;
}, 201, "json">)>;
export declare const update: (c: Context) => Promise<(Response & import("hono").TypedResponse<null, 204, "body">) | (Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            isActive?: string[] | undefined;
            subCode?: string[] | undefined;
            memberTypeId?: string[] | undefined;
        };
    };
}, 400, "json">)>;
export declare const remove: (c: Context) => Promise<Response & import("hono").TypedResponse<null, 204, "body">>;
export declare const searchTitular: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    membershipId: number | undefined | null;
    subCode: string | undefined | null;
    fullName: string | undefined | null;
    documentType: import("../../../../shared/enums/DocumentType").DocumentType | string | undefined | null;
    documentId: string | undefined | null;
    email: string | undefined | null;
}[], import("hono/utils/http-status").ContentfulStatusCode, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 500, "json">)>;
/**
 * GET /members/first-payment
 * Retorna JSON { paid: boolean }
 */
export declare const checkFirstPayment: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: string;
}, 401, "json">) | (Response & import("hono").TypedResponse<{
    paid: boolean;
}, import("hono/utils/http-status").ContentfulStatusCode, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 500, "json">)>;
