import type { Context } from "hono";
export declare const createNew: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    request: {
        id: number;
        reason: string;
        submissionDate: string | null;
        requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
        idBillDetail: number | null;
    };
    inclusion: {
        id: number;
        newMemberType: number;
    };
    memberType: {
        id: number;
        name: string;
        description: string;
        inclusionCost: number;
        exclusionCost: number;
        canPayAndRegister: boolean;
        costInMembershipFee: number;
    };
}, 201, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 400, "json">)>;
export declare const getAll: (c: Context) => Promise<Response & import("hono").TypedResponse<{
    id: number;
    reason: string;
    submissionDate: string | null;
    requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
    idBillDetail: number | null;
}[], import("hono/utils/http-status").ContentfulStatusCode, "json">>;
