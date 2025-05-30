import type { Context } from 'hono';
export declare const getAll: (c: Context) => Promise<Response & import("hono").TypedResponse<({
    startDate: string;
    endDate: string;
    id: number;
    name: string;
    isActive: number | null;
    description: string | null;
    capacity: number;
    allowOutsiders: boolean;
    courseType: "FIXED" | "FLEXIBLE" | null;
    academyId: number;
} | null)[], import("hono/utils/http-status").ContentfulStatusCode, "json">>;
export declare const getOne: (c: Context) => Promise<Response>;
export declare const create: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            name?: string[] | undefined;
            isActive?: string[] | undefined;
            description?: string[] | undefined;
            startDate?: string[] | undefined;
            endDate?: string[] | undefined;
            capacity?: string[] | undefined;
            allowOutsiders?: string[] | undefined;
            courseType?: string[] | undefined;
            academyId?: string[] | undefined;
        };
    };
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    id: number;
    name: string;
    startDate: string;
    endDate: string;
    capacity: number;
    courseType: "FIXED" | "FLEXIBLE" | null;
    description: string | null;
    allowOutsiders: boolean;
    academyId: number;
    isActive: number | null;
}, 201, "json">)>;
export declare const update: (c: Context) => Promise<(Response & import("hono").TypedResponse<null, 204, "body">) | (Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            name?: string[] | undefined;
            isActive?: string[] | undefined;
            description?: string[] | undefined;
            startDate?: string[] | undefined;
            endDate?: string[] | undefined;
            capacity?: string[] | undefined;
            allowOutsiders?: string[] | undefined;
            courseType?: string[] | undefined;
            academyId?: string[] | undefined;
        };
    };
}, 400, "json">)>;
export declare const remove: (c: Context) => Promise<Response & import("hono").TypedResponse<null, 204, "body">>;
export declare const createCourseTimeSlot: (c: Context) => Promise<(Response & import("hono").TypedResponse<number, 201, "json">) | (Response & import("hono").TypedResponse<{
    error: any;
}, any, "json">)>;
export declare const deleteCourseWithReservations: (c: Context) => Promise<(Response & import("hono").TypedResponse<null, 204, "body">) | (Response & import("hono").TypedResponse<{
    error: any;
}, any, "json">)>;
