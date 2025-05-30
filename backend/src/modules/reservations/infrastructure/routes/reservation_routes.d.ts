declare const reservationRouterM: import("hono/hono-base").HonoBase<import("hono/types").BlankEnv, {
    "/": {
        $get: {
            input: {};
            output: {
                id: number;
                name: string;
                date: string;
                startHour: string;
                endHour: string;
                capacity: number;
                allowOutsiders: boolean;
                description: string | null;
                spaceId: number;
            }[];
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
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
    "/": {
        $post: {
            input: {};
            output: {
                error: {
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
                capacity: number;
                allowOutsiders: boolean;
                description: string | null;
                spaceId: number;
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
                error: {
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
export default reservationRouterM;
