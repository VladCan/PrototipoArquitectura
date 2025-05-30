import type { Context } from "hono";
export declare const getUsersByCommonMemberships: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    message: string;
}, 404, "json">) | (Response & import("hono").TypedResponse<{
    id: number;
    name: string;
    lastname: string;
    memberType: string;
}[], 200, "json">)>;
