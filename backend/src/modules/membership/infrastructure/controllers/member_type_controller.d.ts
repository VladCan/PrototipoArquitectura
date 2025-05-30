import type { Context } from "hono";
export declare const getAll: (c: Context) => Promise<Response & import("hono").TypedResponse<{
    id: number;
    name: string;
    description: string;
    inclusionCost: number;
    exclusionCost: number;
    canPayAndRegister: boolean;
    costInMembershipFee: number;
}[], import("hono/utils/http-status").ContentfulStatusCode, "json">>;
export declare const getOne: (c: Context) => Promise<Response>;
export declare const create: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            name?: string[] | undefined;
            description?: string[] | undefined;
            inclusionCost?: string[] | undefined;
            exclusionCost?: string[] | undefined;
            canPayAndRegister?: string[] | undefined;
            costInMembershipFee?: string[] | undefined;
        };
    };
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    id: number;
    name: string;
    description: string;
    inclusionCost: number;
    exclusionCost: number;
    canPayAndRegister: boolean;
    costInMembershipFee: number;
}, 201, "json">)>;
export declare const update: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            name?: string[] | undefined;
            description?: string[] | undefined;
            inclusionCost?: string[] | undefined;
            exclusionCost?: string[] | undefined;
            canPayAndRegister?: string[] | undefined;
            costInMembershipFee?: string[] | undefined;
        };
    };
}, 400, "json">) | (Response & import("hono").TypedResponse<null, 204, "body">)>;
export declare const remove: (c: Context) => Promise<Response & import("hono").TypedResponse<null, 204, "body">>;
