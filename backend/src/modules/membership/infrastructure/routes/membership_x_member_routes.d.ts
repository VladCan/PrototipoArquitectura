declare const membershipXMemberRouter: import("hono/hono-base").HonoBase<import("hono/types").BlankEnv, {
    "/:id": {
        $get: {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
                message: string;
            };
            outputFormat: "json";
            status: 404;
        } | {
            input: {
                param: {
                    id: string;
                };
            };
            output: {
                id: number;
                name: string;
                lastname: string;
                memberType: string;
            }[];
            outputFormat: "json";
            status: 200;
        };
    };
}, "/">;
export default membershipXMemberRouter;
