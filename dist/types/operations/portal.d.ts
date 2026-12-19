import { type RequestBody } from "./define.js";
type BusinessRef = {
    businessId: string;
};
type Page = {
    limit?: number;
    offset?: number;
};
export declare const portalOperations: {
    "portal.serviceAccounts.list": import("./define.js").OperationEntry<BusinessRef & Page, {
        data: import("../generated/schemas.js").components["schemas"]["PortalServiceAccountListItem"][];
        pagination: import("../generated/schemas.js").components["schemas"]["PortalOffsetPagination"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["PortalServiceAccountListItem"][];
        pagination: import("../generated/schemas.js").components["schemas"]["PortalOffsetPagination"];
    }, false>;
    "portal.serviceAccounts.create": import("./define.js").OperationEntry<BusinessRef & {
        body: RequestBody;
    }, {
        status: "ACTIVE";
        serviceAccountId: string;
        apiKeyId: string;
        keyPrefix: string;
        plaintext: string;
        requestedPermissions: string[];
        grantedPermissions: string[];
    } | {
        status: "PENDING";
        serviceAccountId: string;
        approvalId: string;
        requestedPermissions: string[];
        grantedPermissions: [];
        excessPermissions: string[];
        eligibleApproverIds: string[];
    }, {
        status: "ACTIVE";
        serviceAccountId: string;
        apiKeyId: string;
        keyPrefix: string;
        plaintext: string;
        requestedPermissions: string[];
        grantedPermissions: string[];
    } | {
        status: "PENDING";
        serviceAccountId: string;
        approvalId: string;
        requestedPermissions: string[];
        grantedPermissions: [];
        excessPermissions: string[];
        eligibleApproverIds: string[];
    }, false>;
    "portal.serviceAccounts.update": import("./define.js").OperationEntry<BusinessRef & {
        serviceAccountId: string;
        body: RequestBody;
    }, {
        status: "ACTIVE";
        serviceAccountId: string;
        requestedPermissions: string[];
        grantedPermissions: string[];
    } | {
        status: "PENDING";
        serviceAccountId: string;
        approvalId: string;
        activePermissions: string[];
        requestedPermissions: string[];
        excessPermissions: string[];
        eligibleApproverIds: string[];
    }, {
        status: "ACTIVE";
        serviceAccountId: string;
        requestedPermissions: string[];
        grantedPermissions: string[];
    } | {
        status: "PENDING";
        serviceAccountId: string;
        approvalId: string;
        activePermissions: string[];
        requestedPermissions: string[];
        excessPermissions: string[];
        eligibleApproverIds: string[];
    }, false>;
    "portal.serviceAccounts.approvals": import("./define.js").OperationEntry<BusinessRef & Page, {
        data: import("../generated/schemas.js").components["schemas"]["PortalServiceAccountPendingApproval"][];
        pagination: import("../generated/schemas.js").components["schemas"]["PortalOffsetPagination"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["PortalServiceAccountPendingApproval"][];
        pagination: import("../generated/schemas.js").components["schemas"]["PortalOffsetPagination"];
    }, false>;
    "portal.serviceAccounts.approve": import("./define.js").OperationEntry<BusinessRef & {
        approvalId: string;
        body: RequestBody;
    }, {
        status: "ACTIVE";
        operation: "CREATE";
        serviceAccountId: string;
        apiKeyId: string;
        plaintext: string;
        grantedPermissions: string[];
    } | {
        status: "ACTIVE";
        operation: "UPDATE";
        serviceAccountId: string;
        grantedPermissions: string[];
    }, {
        status: "ACTIVE";
        operation: "CREATE";
        serviceAccountId: string;
        apiKeyId: string;
        plaintext: string;
        grantedPermissions: string[];
    } | {
        status: "ACTIVE";
        operation: "UPDATE";
        serviceAccountId: string;
        grantedPermissions: string[];
    }, false>;
    "portal.serviceAccounts.deny": import("./define.js").OperationEntry<BusinessRef & {
        approvalId: string;
    }, {
        status: "DENIED";
    }, {
        status: "DENIED";
    }, false>;
    "portal.serviceAccounts.rotate": import("./define.js").OperationEntry<BusinessRef & {
        serviceAccountId: string;
    }, {
        status: "ACTIVE";
        serviceAccountId: string;
        revokedKeyId: string;
        apiKeyId: string;
        plaintext: string;
        grantedPermissions: string[];
    }, {
        status: "ACTIVE";
        serviceAccountId: string;
        revokedKeyId: string;
        apiKeyId: string;
        plaintext: string;
        grantedPermissions: string[];
    }, false>;
    "portal.serviceAccounts.revoke": import("./define.js").OperationEntry<BusinessRef & {
        serviceAccountId: string;
    }, void, void, false>;
    "portal.balance.read": import("./define.js").OperationEntry<BusinessRef, {
        disclosure: "transparent";
        balances: import("../generated/schemas.js").components["schemas"]["UnitBalance"][];
    } | {
        disclosure: "opaque";
        balances: {
            unit: {
                key: string;
                kind: "money" | "credits";
                code: string;
                displayName: string;
            };
            display: {
                kind: "fraction";
                consumedBasisPoints: number;
                remainingBasisPoints: number;
            };
            exhausted: boolean;
            source: "live" | "estimate";
            asOf: string;
        }[];
    }, {
        disclosure: "transparent";
        balances: import("../generated/schemas.js").components["schemas"]["UnitBalance"][];
    } | {
        disclosure: "opaque";
        balances: {
            unit: {
                key: string;
                kind: "money" | "credits";
                code: string;
                displayName: string;
            };
            display: {
                kind: "fraction";
                consumedBasisPoints: number;
                remainingBasisPoints: number;
            };
            exhausted: boolean;
            source: "live" | "estimate";
            asOf: string;
        }[];
    }, false>;
    "portal.usageLimits.list": import("./define.js").OperationEntry<BusinessRef & Page, {
        data: import("../generated/schemas.js").components["schemas"]["PortalUsageLimitDto"][];
        pagination: import("../generated/schemas.js").components["schemas"]["PortalOffsetPagination"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["PortalUsageLimitDto"][];
        pagination: import("../generated/schemas.js").components["schemas"]["PortalOffsetPagination"];
    }, false>;
    "portal.usageLimits.set": import("./define.js").OperationEntry<BusinessRef & {
        /** Update this limit; omit to create one. */
        limitId?: string;
        body: RequestBody;
    }, {
        id: string;
        quantity: string;
        quantityDisplayKey: string;
        quantityLabel: string;
        aggregation?: "LATEST";
        mode: "BLOCK" | "NOTIFY";
        period: "BILLING_PERIOD";
        notifyAtPct?: number;
        ceiling: {
            limitUnits?: number;
            limitCents?: number;
        };
        effectiveWindow?: {
            strategy: "fixed_window" | "sliding_window";
            periodSeconds: number;
        };
        createdBy: string | null;
        createdAt: string;
        updatedAt: string;
        scope: "ORG";
        subjectId?: never;
        limitUnits: number;
        limitCents?: never;
    } | {
        id: string;
        quantity: string;
        quantityDisplayKey: string;
        quantityLabel: string;
        aggregation?: "LATEST";
        mode: "BLOCK" | "NOTIFY";
        period: "BILLING_PERIOD";
        notifyAtPct?: number;
        ceiling: {
            limitUnits?: number;
            limitCents?: number;
        };
        effectiveWindow?: {
            strategy: "fixed_window" | "sliding_window";
            periodSeconds: number;
        };
        createdBy: string | null;
        createdAt: string;
        updatedAt: string;
        scope: "ORG";
        subjectId?: never;
        limitUnits?: never;
        limitCents: number;
    } | {
        id: string;
        quantity: string;
        quantityDisplayKey: string;
        quantityLabel: string;
        aggregation?: "LATEST";
        mode: "BLOCK" | "NOTIFY";
        period: "BILLING_PERIOD";
        notifyAtPct?: number;
        ceiling: {
            limitUnits?: number;
            limitCents?: number;
        };
        effectiveWindow?: {
            strategy: "fixed_window" | "sliding_window";
            periodSeconds: number;
        };
        createdBy: string | null;
        createdAt: string;
        updatedAt: string;
        scope: "MEMBER";
        subjectId: string;
        limitUnits: number;
        limitCents?: never;
    } | {
        id: string;
        quantity: string;
        quantityDisplayKey: string;
        quantityLabel: string;
        aggregation?: "LATEST";
        mode: "BLOCK" | "NOTIFY";
        period: "BILLING_PERIOD";
        notifyAtPct?: number;
        ceiling: {
            limitUnits?: number;
            limitCents?: number;
        };
        effectiveWindow?: {
            strategy: "fixed_window" | "sliding_window";
            periodSeconds: number;
        };
        createdBy: string | null;
        createdAt: string;
        updatedAt: string;
        scope: "MEMBER";
        subjectId: string;
        limitUnits?: never;
        limitCents: number;
    } | {
        id: string;
        quantity: string;
        quantityDisplayKey: string;
        quantityLabel: string;
        aggregation?: "LATEST";
        mode: "BLOCK" | "NOTIFY";
        period: "BILLING_PERIOD";
        notifyAtPct?: number;
        ceiling: {
            limitUnits?: number;
            limitCents?: number;
        };
        effectiveWindow?: {
            strategy: "fixed_window" | "sliding_window";
            periodSeconds: number;
        };
        createdBy: string | null;
        createdAt: string;
        updatedAt: string;
        scope: "SERVICE_ACCOUNT";
        subjectId: string;
        limitUnits: number;
        limitCents?: never;
    } | {
        id: string;
        quantity: string;
        quantityDisplayKey: string;
        quantityLabel: string;
        aggregation?: "LATEST";
        mode: "BLOCK" | "NOTIFY";
        period: "BILLING_PERIOD";
        notifyAtPct?: number;
        ceiling: {
            limitUnits?: number;
            limitCents?: number;
        };
        effectiveWindow?: {
            strategy: "fixed_window" | "sliding_window";
            periodSeconds: number;
        };
        createdBy: string | null;
        createdAt: string;
        updatedAt: string;
        scope: "SERVICE_ACCOUNT";
        subjectId: string;
        limitUnits?: never;
        limitCents: number;
    }, {
        id: string;
        quantity: string;
        quantityDisplayKey: string;
        quantityLabel: string;
        aggregation?: "LATEST";
        mode: "BLOCK" | "NOTIFY";
        period: "BILLING_PERIOD";
        notifyAtPct?: number;
        ceiling: {
            limitUnits?: number;
            limitCents?: number;
        };
        effectiveWindow?: {
            strategy: "fixed_window" | "sliding_window";
            periodSeconds: number;
        };
        createdBy: string | null;
        createdAt: string;
        updatedAt: string;
        scope: "ORG";
        subjectId?: never;
        limitUnits: number;
        limitCents?: never;
    } | {
        id: string;
        quantity: string;
        quantityDisplayKey: string;
        quantityLabel: string;
        aggregation?: "LATEST";
        mode: "BLOCK" | "NOTIFY";
        period: "BILLING_PERIOD";
        notifyAtPct?: number;
        ceiling: {
            limitUnits?: number;
            limitCents?: number;
        };
        effectiveWindow?: {
            strategy: "fixed_window" | "sliding_window";
            periodSeconds: number;
        };
        createdBy: string | null;
        createdAt: string;
        updatedAt: string;
        scope: "ORG";
        subjectId?: never;
        limitUnits?: never;
        limitCents: number;
    } | {
        id: string;
        quantity: string;
        quantityDisplayKey: string;
        quantityLabel: string;
        aggregation?: "LATEST";
        mode: "BLOCK" | "NOTIFY";
        period: "BILLING_PERIOD";
        notifyAtPct?: number;
        ceiling: {
            limitUnits?: number;
            limitCents?: number;
        };
        effectiveWindow?: {
            strategy: "fixed_window" | "sliding_window";
            periodSeconds: number;
        };
        createdBy: string | null;
        createdAt: string;
        updatedAt: string;
        scope: "MEMBER";
        subjectId: string;
        limitUnits: number;
        limitCents?: never;
    } | {
        id: string;
        quantity: string;
        quantityDisplayKey: string;
        quantityLabel: string;
        aggregation?: "LATEST";
        mode: "BLOCK" | "NOTIFY";
        period: "BILLING_PERIOD";
        notifyAtPct?: number;
        ceiling: {
            limitUnits?: number;
            limitCents?: number;
        };
        effectiveWindow?: {
            strategy: "fixed_window" | "sliding_window";
            periodSeconds: number;
        };
        createdBy: string | null;
        createdAt: string;
        updatedAt: string;
        scope: "MEMBER";
        subjectId: string;
        limitUnits?: never;
        limitCents: number;
    } | {
        id: string;
        quantity: string;
        quantityDisplayKey: string;
        quantityLabel: string;
        aggregation?: "LATEST";
        mode: "BLOCK" | "NOTIFY";
        period: "BILLING_PERIOD";
        notifyAtPct?: number;
        ceiling: {
            limitUnits?: number;
            limitCents?: number;
        };
        effectiveWindow?: {
            strategy: "fixed_window" | "sliding_window";
            periodSeconds: number;
        };
        createdBy: string | null;
        createdAt: string;
        updatedAt: string;
        scope: "SERVICE_ACCOUNT";
        subjectId: string;
        limitUnits: number;
        limitCents?: never;
    } | {
        id: string;
        quantity: string;
        quantityDisplayKey: string;
        quantityLabel: string;
        aggregation?: "LATEST";
        mode: "BLOCK" | "NOTIFY";
        period: "BILLING_PERIOD";
        notifyAtPct?: number;
        ceiling: {
            limitUnits?: number;
            limitCents?: number;
        };
        effectiveWindow?: {
            strategy: "fixed_window" | "sliding_window";
            periodSeconds: number;
        };
        createdBy: string | null;
        createdAt: string;
        updatedAt: string;
        scope: "SERVICE_ACCOUNT";
        subjectId: string;
        limitUnits?: never;
        limitCents: number;
    }, false>;
    "portal.usageLimits.remove": import("./define.js").OperationEntry<BusinessRef & {
        limitId: string;
    }, {
        id: string;
        deleted: true;
    }, {
        id: string;
        deleted: true;
    }, false>;
};
export {};
