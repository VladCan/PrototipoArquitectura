declare const router: import("hono/hono-base").HonoBase<import("hono/types").BlankEnv, {
    "/all": {
        $get: {
            input: {};
            output: {
                id: number;
                idPosiblyPartner: number | null;
                applicantJobInfo: string;
                accountID: number;
                accountPosiblyPartnerID: number | null;
                idRecommendationMember1: number;
                idRecommendationMember2: number;
            }[];
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
} & {
    "/newMemberApplication": {
        $post: {
            input: {};
            output: {
                error: string;
            };
            outputFormat: "json";
            status: 401;
        } | {
            input: {};
            output: {
                id: number;
                idPosiblyPartner: number | null;
                applicantJobInfo: string;
                accountID: number;
                idRecommendationMember1: number;
                idRecommendationMember2: number;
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
                applicantName: string;
                applicantLastName: string;
                submissionDate: string | null;
                requestState: string | null;
                validRecommendations: number;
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
    "/:id/detail": {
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
                applicationId: number;
                requestDate: string | null;
                applicant: {
                    documentType: string | null;
                    documentId: string | null;
                    fullName: string;
                    birthDate: string | null;
                };
                contact: {
                    email: string | null;
                    phone: string | null;
                    address: string | null;
                };
                jobInfo: string;
                recommendations: {
                    subCodeInserted: string;
                    namesAndLastNamesInserted: string;
                }[];
                partner?: {
                    info: {
                        documentType: string | null;
                        documentId: string | null;
                        fullName: string;
                        birthDate: string | null;
                    };
                    contact: {
                        email: string | null;
                        phone: string | null;
                        address: string | null;
                    };
                } | undefined;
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
                applicationId: number;
                membershipId: number;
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
                applicationId: number;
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
    "/exists": {
        $get: {
            input: {};
            output: {
                error: string;
            };
            outputFormat: "json";
            status: 401;
        } | {
            input: {};
            output: {
                exists: boolean;
            };
            outputFormat: "json";
            status: import("hono/utils/http-status").ContentfulStatusCode;
        };
    };
}, "/">;
export default router;
