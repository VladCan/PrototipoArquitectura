declare const eventRouter: import("hono/hono-base").HonoBase<import("hono/types").BlankEnv, {
    "/": {
        $get: {
            input: {};
            output: ({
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
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    "/allInscription/:id": {
        $get: {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
                eventInscriptionId: number;
                nombre: string;
                apellido: string;
                fechaPago: string;
                dni: string | null;
            }[];
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    "/filter": {
        $get: {
            input: {};
            output: {
                error: string;
            };
            outputFormat: "json";
            status: 400;
        } | {
            input: {};
            output: {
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
            };
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        } | {
            input: {};
            output: {
                error: string;
            };
            outputFormat: "json";
            status: 500;
        };
    };
} & {
    "/all": {
        $get: {
            input: {};
            output: ({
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
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    "/spaceInfo": {
        $get: {
            input: {};
            output: {};
            outputFormat: string;
            status: import("hono/utils/http-status").StatusCode;
        };
    };
} & {
    "/:id": {
        $get: {
            input: {
                param: {
                    id: string;
                };
            };
            output: {};
            outputFormat: string;
            status: import("hono/utils/http-status").StatusCode;
        };
    };
} & {
    "/new": {
        $post: {
            input: {};
            output: {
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
            };
            outputFormat: "json";
            status: 400;
        } | {
            input: {};
            output: {
                reservationInsertId: number;
                eventInsertId: number;
            };
            outputFormat: "json";
            status: 201;
        };
    };
} & {
    "/": {
        $post: {
            input: {};
            output: {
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
            };
            outputFormat: "json";
            status: 400;
        } | {
            input: {};
            output: {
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
            };
            outputFormat: "json";
            status: 201;
        };
    };
} & {
    "/:id": {
        $put: {
            input: {
                param: {
                    id: string;
                };
            };
            output: null;
            outputFormat: "body";
            status: 204;
        } | {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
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
            };
            outputFormat: "json";
            status: 400;
        };
    };
} & {
    "/:id": {
        $delete: {
            input: {
                param: {
                    id: string;
                };
            };
            output: null;
            outputFormat: "body";
            status: 204;
        };
    };
}, "/">;
export default eventRouter;
