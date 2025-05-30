declare const spaceRouterM: import("hono/hono-base").HonoBase<import("hono/types").BlankEnv, {
    "/": {
        $get: {
            input: {};
            output: {
                id: number;
                name: string;
                description: string | null;
                reference: string | null;
                capacity: number;
                urlImage: string | null;
                costPerHour: string;
                canBeReserved: boolean | null;
                isAvailable: boolean;
                type: "SPORTS" | "LEISURE";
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
    "/type/:type": {
        $get: {
            input: {
                param: {
                    type: string;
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
                        name?: string[] | undefined;
                        type?: string[] | undefined;
                        description?: string[] | undefined;
                        reference?: string[] | undefined;
                        capacity?: string[] | undefined;
                        urlImage?: string[] | undefined;
                        costPerHour?: string[] | undefined;
                        canBeReserved?: string[] | undefined;
                        isAvailable?: string[] | undefined;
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
                description: string | null;
                reference: string | null;
                capacity: number;
                urlImage: string | null;
                costPerHour: string;
                canBeReserved: boolean | null;
                isAvailable: boolean;
                type: "SPORTS" | "LEISURE";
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
                        name?: string[] | undefined;
                        type?: string[] | undefined;
                        description?: string[] | undefined;
                        reference?: string[] | undefined;
                        capacity?: string[] | undefined;
                        urlImage?: string[] | undefined;
                        costPerHour?: string[] | undefined;
                        canBeReserved?: string[] | undefined;
                        isAvailable?: string[] | undefined;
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
export default spaceRouterM;
