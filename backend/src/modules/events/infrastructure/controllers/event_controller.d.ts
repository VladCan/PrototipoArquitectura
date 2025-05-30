import type { Context } from "hono";
export declare const getAll: (c: Context) => Promise<Response & import("hono").TypedResponse<({
    date: string;
    startHour: string;
    endHour: string;
    id: number;
    name: string;
    isActive: boolean;
    description: string;
    reservationId: number;
    capacity: number;
    urlImage: string | null;
    allowOutsiders: boolean;
    spaceUsed: string;
    ticketPriceMember: number;
    ticketPriceGuest: number;
    numberOfAssistants: number;
} | null)[], import("hono/utils/http-status").ContentfulStatusCode, "json">>;
export declare const getOne: (c: Context) => Promise<Response>;
export declare const create: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: {
        formErrors: string[];
        fieldErrors: {
            date?: string[] | undefined;
            name?: string[] | undefined;
            isActive?: string[] | undefined;
            description?: string[] | undefined;
            reservationId?: string[] | undefined;
            capacity?: string[] | undefined;
            urlImage?: string[] | undefined;
            startHour?: string[] | undefined;
            endHour?: string[] | undefined;
            allowOutsiders?: string[] | undefined;
            spaceUsed?: string[] | undefined;
            ticketPriceMember?: string[] | undefined;
            ticketPriceGuest?: string[] | undefined;
            numberOfAssistants?: string[] | undefined;
        };
    };
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    id: number;
    name: string;
    date: string;
    startHour: string;
    endHour: string;
    spaceUsed: string;
    ticketPriceMember: string;
    ticketPriceGuest: string | null;
    capacity: number;
    urlImage: string | null;
    isActive: boolean;
    description: string;
    allowOutsiders: boolean;
    numberOfAssistants: number;
    reservationId: number;
}, 201, "json">)>;
export declare const update: (c: Context) => Promise<(Response & import("hono").TypedResponse<null, 204, "body">) | (Response & import("hono").TypedResponse<{
    error: string;
    detalles: {
        _errors: string[];
        date?: {
            _errors: string[];
        } | undefined;
        name?: {
            _errors: string[];
        } | undefined;
        isActive?: {
            _errors: string[];
        } | undefined;
        description?: {
            _errors: string[];
        } | undefined;
        reservationId?: {
            _errors: string[];
        } | undefined;
        capacity?: {
            _errors: string[];
        } | undefined;
        urlImage?: {
            _errors: string[];
        } | undefined;
        startHour?: {
            _errors: string[];
        } | undefined;
        endHour?: {
            _errors: string[];
        } | undefined;
        allowOutsiders?: {
            _errors: string[];
        } | undefined;
        spaceUsed?: {
            _errors: string[];
        } | undefined;
        ticketPriceMember?: {
            _errors: string[];
        } | undefined;
        ticketPriceGuest?: {
            _errors: string[];
        } | undefined;
        numberOfAssistants?: {
            _errors: string[];
        } | undefined;
    };
}, 400, "json">)>;
export declare const remove: (c: Context) => Promise<Response & import("hono").TypedResponse<null, 204, "body">>;
export declare const getFilterPaginated: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: string;
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    eventos: ({
        date: string;
        startHour: string;
        endHour: string;
        id: number;
        name: string;
        isActive: boolean;
        description: string;
        reservationId: number;
        capacity: number;
        urlImage: string | null;
        allowOutsiders: boolean;
        spaceUsed: string;
        ticketPriceMember: number;
        ticketPriceGuest: number;
        numberOfAssistants: number;
    } | null)[];
    totalPages: number;
}, import("hono/utils/http-status").ContentfulStatusCode, "json">) | (Response & import("hono").TypedResponse<{
    error: string;
}, 500, "json">)>;
export declare const createNewEvent: (c: Context) => Promise<(Response & import("hono").TypedResponse<{
    error: {
        reservation: {
            formErrors: string[];
            fieldErrors: {
                date?: string[] | undefined;
                id?: string[] | undefined;
                name?: string[] | undefined;
                description?: string[] | undefined;
                capacity?: string[] | undefined;
                startHour?: string[] | undefined;
                endHour?: string[] | undefined;
                allowOutsiders?: string[] | undefined;
                spaceId?: string[] | undefined;
            };
        } | null;
        event: {
            formErrors: string[];
            fieldErrors: {
                date?: string[] | undefined;
                id?: string[] | undefined;
                name?: string[] | undefined;
                isActive?: string[] | undefined;
                description?: string[] | undefined;
                capacity?: string[] | undefined;
                urlImage?: string[] | undefined;
                startHour?: string[] | undefined;
                endHour?: string[] | undefined;
                allowOutsiders?: string[] | undefined;
                spaceUsed?: string[] | undefined;
                ticketPriceMember?: string[] | undefined;
                ticketPriceGuest?: string[] | undefined;
                numberOfAssistants?: string[] | undefined;
            };
        } | null;
    };
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    reservationInsertId: number;
    eventInsertId: number;
}, 201, "json">)>;
export declare const getAllEventSpace: (c: Context) => Promise<Response>;
export declare const getAllInscriptions: (c: Context) => Promise<Response & import("hono").TypedResponse<{
    eventInscriptionId: number;
    nombre: string;
    apellido: string;
    fechaPago: string;
    dni: string | null;
}[], import("hono/utils/http-status").ContentfulStatusCode, "json">>;
