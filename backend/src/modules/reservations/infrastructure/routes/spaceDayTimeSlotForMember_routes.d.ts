declare const spaceDayTimeSlotForMemberRouter: import("hono/hono-base").HonoBase<import("hono/types").BlankEnv, {
    "/": {
        $get: {
            input: {};
            output: {
                id: number;
                day: string;
                startHour: string;
                endHour: string;
                spaceUsed: number;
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
                        id?: string[] | undefined;
                        startHour?: string[] | undefined;
                        endHour?: string[] | undefined;
                        day?: string[] | undefined;
                        spaceUsed?: string[] | undefined;
                    };
                };
            };
            outputFormat: "json";
            status: 400;
        } | {
            input: {};
            output: {
                id: number;
                day: string;
                startHour: string;
                endHour: string;
                spaceUsed: number;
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
                        id?: string[] | undefined;
                        startHour?: string[] | undefined;
                        endHour?: string[] | undefined;
                        day?: string[] | undefined;
                        spaceUsed?: string[] | undefined;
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
export default spaceDayTimeSlotForMemberRouter;
