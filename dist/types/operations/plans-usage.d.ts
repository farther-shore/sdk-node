type ManagementScoped = {
    businessId: string;
    /** An environment id; omit (or `null`) for production. */
    environmentId?: string | null;
};
export declare const plansUsageOperations: {
    "plans.read": import("./define.js").OperationEntry<ManagementScoped & {
        limit?: number;
        offset?: number;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["BuilderPlan"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        environmentId: string | null;
        scope: "production" | "environment";
        unreadable?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["BuilderPlan"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        environmentId: string | null;
        scope: "production" | "environment";
        unreadable?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
    }, false>;
    "usage.read": import("./define.js").OperationEntry<ManagementScoped, {
        environmentId: string | null;
        scope: "all" | "environment";
        totalRequests: number;
        requestsLast30Days: number;
        activeApiKeys: number;
        periodStart: string;
        periodEnd: string;
        byMember: import("../generated/schemas.js").components["schemas"]["UsageMemberBucket"][];
        byMemberTruncated: boolean;
        meterLabels: {
            [key: string]: import("../generated/schemas.js").components["schemas"]["UsageMeterLabel"];
        };
        unratable: import("../generated/schemas.js").components["schemas"]["UsageUnratable"];
    }, {
        environmentId: string | null;
        scope: "all" | "environment";
        totalRequests: number;
        requestsLast30Days: number;
        activeApiKeys: number;
        periodStart: string;
        periodEnd: string;
        byMember: import("../generated/schemas.js").components["schemas"]["UsageMemberBucket"][];
        byMemberTruncated: boolean;
        meterLabels: {
            [key: string]: import("../generated/schemas.js").components["schemas"]["UsageMeterLabel"];
        };
        unratable: import("../generated/schemas.js").components["schemas"]["UsageUnratable"];
    }, false>;
    "usage.limits": import("./define.js").OperationEntry<{
        businessId: string;
        limit?: number;
        offset?: number;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["ManagementUsageLimit"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, {
        data: import("../generated/schemas.js").components["schemas"]["ManagementUsageLimit"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, false>;
};
export {};
