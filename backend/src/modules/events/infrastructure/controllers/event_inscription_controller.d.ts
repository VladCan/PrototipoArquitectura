import type { Context } from 'hono';
export declare const getAll: (c: Context) => Promise<Response & import("hono").TypedResponse<{
    id: number;
    assisted: boolean;
    isCancelled: boolean;
    eventId: number;
    inscriptionXUser: number;
}[], import("hono/utils/http-status").ContentfulStatusCode, "json">>;
export declare const getOne: (c: Context) => Promise<Response>;
export declare const create: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            isCancelled?: string[] | undefined;
            inscriptionXUser?: string[] | undefined;
            assisted?: string[] | undefined;
            eventId?: string[] | undefined;
        };
    };
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    id: number;
    assisted: boolean;
    isCancelled: boolean;
    eventId: number;
    inscriptionXUser: number;
}, 201, "json">)>;
export declare const update: (c: Context) => Promise<(Response & import("hono").TypedResponse<null, 204, "body">) | (Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            id?: string[] | undefined;
            isCancelled?: string[] | undefined;
            inscriptionXUser?: string[] | undefined;
            assisted?: string[] | undefined;
            eventId?: string[] | undefined;
        };
    };
}, 400, "json">)>;
export declare const remove: (c: Context) => Promise<Response & import("hono").TypedResponse<null, 204, "body">>;
export declare const createInscription: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: {
        bill: {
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
        } | null;
        billDetail: {
            formErrors: string[];
            fieldErrors: {
                [x: number]: string[] | undefined;
                length?: string[] | undefined;
                toString?: string[] | undefined;
                toLocaleString?: string[] | undefined;
                pop?: string[] | undefined;
                push?: string[] | undefined;
                concat?: string[] | undefined;
                join?: string[] | undefined;
                reverse?: string[] | undefined;
                shift?: string[] | undefined;
                slice?: string[] | undefined;
                sort?: string[] | undefined;
                splice?: string[] | undefined;
                unshift?: string[] | undefined;
                indexOf?: string[] | undefined;
                lastIndexOf?: string[] | undefined;
                every?: string[] | undefined;
                some?: string[] | undefined;
                forEach?: string[] | undefined;
                map?: string[] | undefined;
                filter?: string[] | undefined;
                reduce?: string[] | undefined;
                reduceRight?: string[] | undefined;
                find?: string[] | undefined;
                findIndex?: string[] | undefined;
                fill?: string[] | undefined;
                copyWithin?: string[] | undefined;
                entries?: string[] | undefined;
                keys?: string[] | undefined;
                values?: string[] | undefined;
                includes?: string[] | undefined;
                flatMap?: string[] | undefined;
                flat?: string[] | undefined;
                at?: string[] | undefined;
                findLast?: string[] | undefined;
                findLastIndex?: string[] | undefined;
                toReversed?: string[] | undefined;
                toSorted?: string[] | undefined;
                toSpliced?: string[] | undefined;
                with?: string[] | undefined;
            };
        } | null;
        inscription: {
            formErrors: string[];
            fieldErrors: {
                [x: number]: string[] | undefined;
                length?: string[] | undefined;
                toString?: string[] | undefined;
                toLocaleString?: string[] | undefined;
                pop?: string[] | undefined;
                push?: string[] | undefined;
                concat?: string[] | undefined;
                join?: string[] | undefined;
                reverse?: string[] | undefined;
                shift?: string[] | undefined;
                slice?: string[] | undefined;
                sort?: string[] | undefined;
                splice?: string[] | undefined;
                unshift?: string[] | undefined;
                indexOf?: string[] | undefined;
                lastIndexOf?: string[] | undefined;
                every?: string[] | undefined;
                some?: string[] | undefined;
                forEach?: string[] | undefined;
                map?: string[] | undefined;
                filter?: string[] | undefined;
                reduce?: string[] | undefined;
                reduceRight?: string[] | undefined;
                find?: string[] | undefined;
                findIndex?: string[] | undefined;
                fill?: string[] | undefined;
                copyWithin?: string[] | undefined;
                entries?: string[] | undefined;
                keys?: string[] | undefined;
                values?: string[] | undefined;
                includes?: string[] | undefined;
                flatMap?: string[] | undefined;
                flat?: string[] | undefined;
                at?: string[] | undefined;
                findLast?: string[] | undefined;
                findLastIndex?: string[] | undefined;
                toReversed?: string[] | undefined;
                toSorted?: string[] | undefined;
                toSpliced?: string[] | undefined;
                with?: string[] | undefined;
            };
        } | null;
        eventInscription: {
            formErrors: string[];
            fieldErrors: {
                [x: number]: string[] | undefined;
                length?: string[] | undefined;
                toString?: string[] | undefined;
                toLocaleString?: string[] | undefined;
                pop?: string[] | undefined;
                push?: string[] | undefined;
                concat?: string[] | undefined;
                join?: string[] | undefined;
                reverse?: string[] | undefined;
                shift?: string[] | undefined;
                slice?: string[] | undefined;
                sort?: string[] | undefined;
                splice?: string[] | undefined;
                unshift?: string[] | undefined;
                indexOf?: string[] | undefined;
                lastIndexOf?: string[] | undefined;
                every?: string[] | undefined;
                some?: string[] | undefined;
                forEach?: string[] | undefined;
                map?: string[] | undefined;
                filter?: string[] | undefined;
                reduce?: string[] | undefined;
                reduceRight?: string[] | undefined;
                find?: string[] | undefined;
                findIndex?: string[] | undefined;
                fill?: string[] | undefined;
                copyWithin?: string[] | undefined;
                entries?: string[] | undefined;
                keys?: string[] | undefined;
                values?: string[] | undefined;
                includes?: string[] | undefined;
                flatMap?: string[] | undefined;
                flat?: string[] | undefined;
                at?: string[] | undefined;
                findLast?: string[] | undefined;
                findLastIndex?: string[] | undefined;
                toReversed?: string[] | undefined;
                toSorted?: string[] | undefined;
                toSpliced?: string[] | undefined;
                with?: string[] | undefined;
            };
        } | null;
    };
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    billId: number;
    details: {
        billDetailId: number;
        eventInscriptionId: number;
    }[];
}, 201, "json">)>;
