export declare const frontendOperations: {
    "frontend.status": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId?: string;
        /** An immutable Git commit SHA: only that commit's builds. */
        ref?: string;
    }, {
        status: import("../generated/schemas.js").components["schemas"]["FrontendServeState"];
        releases: import("../generated/schemas.js").components["schemas"]["FrontendRelease"][];
        builds: import("../generated/schemas.js").components["schemas"]["FrontendBuild"][];
    }, {
        status: import("../generated/schemas.js").components["schemas"]["FrontendServeState"];
        releases: import("../generated/schemas.js").components["schemas"]["FrontendRelease"][];
        builds: import("../generated/schemas.js").components["schemas"]["FrontendBuild"][];
    }, false>;
    "frontend.rollback": import("./define.js").OperationEntry<{
        businessId: string;
        releaseId: string;
        environmentId?: string;
    }, {
        releaseId: string;
        buildId: string;
        environmentId: string | null;
        host: string;
        uiMode: "template" | "custom-react";
    }, {
        releaseId: string;
        buildId: string;
        environmentId: string | null;
    }, true>;
};
