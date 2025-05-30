import type { Context } from 'hono';
export declare const sendSuspensionRequestByMember: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    id: number;
    membership: number;
    requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
    type: "SUSPENSION" | "DISAFFILIATION" | null;
    madeByAMember: boolean;
    memberReason: string | null;
    submissionDate: string;
    resolutionDate: string | null;
    managerNotes: string | null;
    changeStartDate: string;
    changeEndDate: string | null;
}, 201, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 400, "json">)>;
export declare const sendAnulationRequestByMember: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    id: number;
    membership: number;
    requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
    type: "SUSPENSION" | "DISAFFILIATION" | null;
    madeByAMember: boolean;
    memberReason: string | null;
    submissionDate: string;
    resolutionDate: string | null;
    managerNotes: string | null;
    changeStartDate: string;
    changeEndDate: string | null;
}, 201, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 400, "json">)>;
/** Devuelve todas las solicitudes de cambio de membresía */
export declare const getAllChangeRequests: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    id: number;
    membership: number;
    requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
    type: "SUSPENSION" | "DISAFFILIATION" | null;
    madeByAMember: boolean;
    memberReason: string | null;
    submissionDate: string;
    resolutionDate: string | null;
    managerNotes: string | null;
    changeStartDate: string;
    changeEndDate: string | null;
}[], import("hono/utils/http-status").ContentfulStatusCode, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 500, "json">)>;
export declare const getChangeRequestDetail: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: string;
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    membershipCode: string;
    titularName: string;
    titularLastName: string;
    membershipState: string;
    memberReason: string | null;
    changeStartDate: string;
    changeEndDate: string | null;
}, import("hono/utils/http-status").ContentfulStatusCode, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 404 | 500, "json">)>;
export declare const approveChangeRequestByManager: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    requestId: number;
}, import("hono/utils/http-status").ContentfulStatusCode, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 400, "json">)>;
export declare const rejectChangeRequestByManager: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    requestId: number;
}, import("hono/utils/http-status").ContentfulStatusCode, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 400, "json">)>;
/**
 * Handler para que el responsable cree y apruebe un cambio de membresía
 * POST /membership-change-requests/manager
 */
export declare const managerCreate: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    id: number;
    membership: number;
    requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
    type: "SUSPENSION" | "DISAFFILIATION" | null;
    madeByAMember: boolean;
    memberReason: string | null;
    submissionDate: string;
    resolutionDate: string | null;
    managerNotes: string | null;
    changeStartDate: string;
    changeEndDate: string | null;
}, 201, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 400, "json">)>;
export declare const listMemberInitiated: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    requestId: number;
    membershipCode: string;
    titularSubCode: string;
    titularFullName: string;
    memberReason: string | null;
    requestState: string | null;
    type: string | null;
    madeByAMember: boolean;
    submissionDate: string;
    changeStartDate: string;
    changeEndDate: string | null;
    resolutionDate: string | null;
    managerNotes: string | null;
}[], import("hono/utils/http-status").ContentfulStatusCode, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 500, "json">)>;
