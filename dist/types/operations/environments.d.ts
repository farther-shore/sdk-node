import { type ListQuery } from "./define.js";
export declare const environmentOperations: {
    "environments.read": import("./define.js").OperationEntry<{
        businessId: string;
        limit?: number;
        offset?: number;
        query?: ListQuery;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["BusinessEnvironment"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, {
        data: import("../generated/schemas.js").components["schemas"]["BusinessEnvironment"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, false>;
    "environments.create": import("./define.js").OperationEntry<{
        businessId: string;
        branch: string;
    }, {
        id: string;
        name: string;
        branch: string;
        subdomain: string;
        runtimeHostname: string;
        portalHostname: string | null;
        status: string;
        secretInheritanceUnavailableReason?: string | null;
        contract?: {
            state: "ready" | "building" | "failed" | "missing";
            reason: string | null;
        };
        created: boolean;
        branchCreated: boolean;
    }, {
        id: string;
        name: string;
        branch: string;
        subdomain: string;
        runtimeHostname: string;
        portalHostname: string | null;
        status: string;
        secretInheritanceUnavailableReason?: string | null;
        contract?: {
            state: "ready" | "building" | "failed" | "missing";
            reason: string | null;
        };
        created: boolean;
        branchCreated: boolean;
    }, false>;
    /** Resolves with no body; an environment already gone also resolves. */
    "environments.delete": import("./define.js").OperationEntry<{
        businessId: string;
        environment: string;
    }, void, void, false>;
};
