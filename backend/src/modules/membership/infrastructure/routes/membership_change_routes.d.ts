declare const membershipChangeRouter: import("hono/hono-base").HonoBase<import("hono/types").BlankEnv, {
    "/suspendByMember": {
        $post: {
            input: {};
            output: {
                id: number;
                membership: number;
                requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
                type: "SUSPENSION" | "DISAFFILIATION" | null;
                madeByAMember: boolean;
                memberReason: string | null;
                submissionDate: string;
                resolutionDate: string | null;
                managerNotes: string | null;
                changeStartDate: string;
                changeEndDate: string | null;
            };
            outputFormat: "json";
            status: 201;
        } | {
            input: {};
            output: {
                error: any;
            };
            outputFormat: "json";
            status: 400;
        };
    };
} & {
    "/disaffiliateByMember": {
        $post: {
            input: {};
            output: {
                id: number;
                membership: number;
                requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
                type: "SUSPENSION" | "DISAFFILIATION" | null;
                madeByAMember: boolean;
                memberReason: string | null;
                submissionDate: string;
                resolutionDate: string | null;
                managerNotes: string | null;
                changeStartDate: string;
                changeEndDate: string | null;
            };
            outputFormat: "json";
            status: 201;
        } | {
            input: {};
            output: {
                error: any;
            };
            outputFormat: "json";
            status: 400;
        };
    };
} & {
    "/": {
        $get: {
            input: {};
            output: {
                id: number;
                membership: number;
                requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
                type: "SUSPENSION" | "DISAFFILIATION" | null;
                madeByAMember: boolean;
                memberReason: string | null;
                submissionDate: string;
                resolutionDate: string | null;
                managerNotes: string | null;
                changeStartDate: string;
                changeEndDate: string | null;
            }[];
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        } | {
            input: {};
            output: {
                error: any;
            };
            outputFormat: "json";
            status: 500;
        };
    };
} & {
    "/managerRequest": {
        $post: {
            input: {};
            output: {
                id: number;
                membership: number;
                requestState: "PENDING" | "REJECTED" | "APPROVED" | null;
                type: "SUSPENSION" | "DISAFFILIATION" | null;
                madeByAMember: boolean;
                memberReason: string | null;
                submissionDate: string;
                resolutionDate: string | null;
                managerNotes: string | null;
                changeStartDate: string;
                changeEndDate: string | null;
            };
            outputFormat: "json";
            status: 201;
        } | {
            input: {};
            output: {
                error: any;
            };
            outputFormat: "json";
            status: 400;
        };
    };
} & {
    "/member-initiated": {
        $get: {
            input: {};
            output: {
                requestId: number;
                membershipCode: string;
                titularSubCode: string;
                titularFullName: string;
                memberReason: string | null;
                requestState: string | null;
                type: string | null;
                madeByAMember: boolean;
                submissionDate: string;
                changeStartDate: string;
                changeEndDate: string | null;
                resolutionDate: string | null;
                managerNotes: string | null;
            }[];
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        } | {
            input: {};
            output: {
                error: any;
            };
            outputFormat: "json";
            status: 500;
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
            output: {
                error: string;
            };
            outputFormat: "json";
            status: 400;
        } | {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
                membershipCode: string;
                titularName: string;
                titularLastName: string;
                membershipState: string;
                memberReason: string | null;
                changeStartDate: string;
                changeEndDate: string | null;
            };
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        } | {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
                error: any;
            };
            outputFormat: "json";
            status: 404 | 500;
        };
    };
} & {
    "/:id/approve": {
        $post: {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
                requestId: number;
            };
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        } | {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
                error: any;
            };
            outputFormat: "json";
            status: 400;
        };
    };
} & {
    "/:id/reject": {
        $post: {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
                requestId: number;
            };
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        } | {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
                error: any;
            };
            outputFormat: "json";
            status: 400;
        };
    };
}, "/">;
export default membershipChangeRouter;
