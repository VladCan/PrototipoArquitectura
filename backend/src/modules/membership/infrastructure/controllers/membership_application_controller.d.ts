import type { Context } from 'hono';
export declare const createNew: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: string;
}, 401, "json">) | (Response & import("hono").TypedResponse<{
    id: number;
    idPosiblyPartner: number | null;
    applicantJobInfo: string;
    accountID: number;
    idRecommendationMember1: number;
    idRecommendationMember2: number;
}, 201, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 400, "json">)>;
export declare const getAll: (c: Context) => Promise<Response & import("hono").TypedResponse<{
    id: number;
    idPosiblyPartner: number | null;
    applicantJobInfo: string;
    accountID: number;
    accountPosiblyPartnerID: number | null;
    idRecommendationMember1: number;
    idRecommendationMember2: number;
}[], import("hono/utils/http-status").ContentfulStatusCode, "json">>;
export declare const getMembershipApplications: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    id: number;
    applicantName: string;
    applicantLastName: string;
    submissionDate: string | null;
    requestState: string | null;
    validRecommendations: number;
}[], import("hono/utils/http-status").ContentfulStatusCode, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 500, "json">)>;
/**
 * GET /membership-applications/:id/detail
 * Devuelve todos los datos relevantes de una solicitud de membresía.
 */
export declare const getDetail: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: string;
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    applicationId: number;
    requestDate: string | null;
    applicant: {
        documentType: string | null;
        documentId: string | null;
        fullName: string;
        birthDate: string | null;
    };
    contact: {
        email: string | null;
        phone: string | null;
        address: string | null;
    };
    jobInfo: string;
    recommendations: {
        subCodeInserted: string;
        namesAndLastNamesInserted: string;
    }[];
    partner?: {
        info: {
            documentType: string | null;
            documentId: string | null;
            fullName: string;
            birthDate: string | null;
        };
        contact: {
            email: string | null;
            phone: string | null;
            address: string | null;
        };
    } | undefined;
}, import("hono/utils/http-status").ContentfulStatusCode, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 404 | 500, "json">)>;
export declare const approve: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    applicationId: number;
    membershipId: number;
}, import("hono/utils/http-status").ContentfulStatusCode, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 400, "json">)>;
export declare const reject: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    applicationId: number;
}, import("hono/utils/http-status").ContentfulStatusCode, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, 400, "json">)>;
/**
 * GET /membership-applications/exists
 * Indica si el usuario autenticado ya envió una solicitud de membresía.
 */
export declare const checkExisting: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: string;
}, 401, "json">) | (Response & import("hono").TypedResponse<{
    exists: boolean;
}, import("hono/utils/http-status").ContentfulStatusCode, "json">)>;
