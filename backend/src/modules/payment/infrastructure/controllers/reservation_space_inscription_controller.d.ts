import type { Context } from 'hono';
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
                id?: string[] | undefined;
                description?: string[] | undefined;
                price?: string[] | undefined;
                discount?: string[] | undefined;
                finalPrice?: string[] | undefined;
            };
        } | null;
        inscription: {
            formErrors: string[];
            fieldErrors: {
                userId?: string[] | undefined;
                isCancelled?: string[] | undefined;
            };
        } | null;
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
    };
}, 400, "json">) | (Response & import("hono").TypedResponse<{
    billId: number;
    billDetailId: number;
    reservationInscriptionId: number;
}, 201, "json">)>;
