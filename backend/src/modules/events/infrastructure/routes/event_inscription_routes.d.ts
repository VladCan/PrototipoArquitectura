declare const eventInscriptionRouter: import("hono/hono-base").HonoBase<import("hono/types").BlankEnv, {
    "/": {
        $post: {
            input: {};
            output: {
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
            };
            outputFormat: "json";
            status: 400;
        } | {
            input: {};
            output: {
                billId: number;
                details: {
                    billDetailId: number;
                    eventInscriptionId: number;
                }[];
            };
            outputFormat: "json";
            status: 201;
        };
    };
} & {
    "/": {
        $get: {
            input: {};
            output: {
                id: number;
                assisted: boolean;
                isCancelled: boolean;
                eventId: number;
                inscriptionXUser: number;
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
                        isCancelled?: string[] | undefined;
                        inscriptionXUser?: string[] | undefined;
                        assisted?: string[] | undefined;
                        eventId?: string[] | undefined;
                    };
                };
            };
            outputFormat: "json";
            status: 400;
        } | {
            input: {};
            output: {
                id: number;
                assisted: boolean;
                isCancelled: boolean;
                eventId: number;
                inscriptionXUser: number;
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
                        isCancelled?: string[] | undefined;
                        inscriptionXUser?: string[] | undefined;
                        assisted?: string[] | undefined;
                        eventId?: string[] | undefined;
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
export default eventInscriptionRouter;
