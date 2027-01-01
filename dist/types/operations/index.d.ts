export declare const OPERATION_TABLE: {
    "webhooks.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        limit?: number | string;
        offset?: number;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpoint"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpoint"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, false>;
    "webhooks.create": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        url?: string;
        events: string[];
        scope?: string;
        environmentId?: string | null;
        backend?: string;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpoint"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpoint"];
    }, false>;
    "webhooks.update": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        webhookId: string;
    } & {
        url?: string;
        events?: string[];
        enabled?: boolean;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpoint"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpoint"];
    }, false>;
    "webhooks.delete": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        webhookId: string;
    }, {
        data: {
            deleted: true;
        };
    }, {
        data: {
            deleted: true;
        };
    }, false>;
    "webhooks.test": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        webhookId: string;
    } & {
        type?: string;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookTestResult"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookTestResult"];
    }, false>;
    "webhooks.trigger": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        webhookId: string;
    } & {
        type: string;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookTestResult"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookTestResult"];
    }, false>;
    "webhooks.redeliver": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        webhookId: string;
    } & {
        since: string;
        until?: string;
    }, {
        data: {
            redelivered: number;
        };
    }, {
        data: {
            redelivered: number;
        };
    }, false>;
    "webhooks.eventType.read": import("./define.js").OperationEntry<{
        businessId: string;
    }, {
        data: {
            events: {
                name: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed";
                description: string;
            }[];
        };
    }, {
        data: {
            events: {
                name: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed";
                description: string;
            }[];
        };
    }, false>;
    "webhooks.delivery.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        webhookId: string;
    } & {
        limit?: number | string;
        offset?: number | string;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookDelivery"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookDelivery"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, false>;
    "webhooks.delivery.get": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        webhookId: string;
    } & {
        deliveryId: string;
    }, {
        data: {
            id: string;
            eventType: string;
            status: "pending" | "success" | "failed" | "dead";
            attempts: number;
            lastAttemptAt: string | null;
            nextAttemptAt: string | null;
            responseStatus: number | null;
            environmentId: string | null;
            createdAt: string;
            payload?: {
                id: string;
                type: string;
                createdAt: string;
                businessId: string;
                environmentId: string | null;
                environment: {
                    id: string | null;
                    slug: string;
                    name: string;
                    kind: "production" | "preview";
                    branch: string | null;
                };
                data: {
                    [key: string]: unknown;
                };
            };
            responseBody?: string | null;
        };
    }, {
        data: {
            id: string;
            eventType: string;
            status: "pending" | "success" | "failed" | "dead";
            attempts: number;
            lastAttemptAt: string | null;
            nextAttemptAt: string | null;
            responseStatus: number | null;
            environmentId: string | null;
            createdAt: string;
            payload?: {
                id: string;
                type: string;
                createdAt: string;
                businessId: string;
                environmentId: string | null;
                environment: {
                    id: string | null;
                    slug: string;
                    name: string;
                    kind: "production" | "preview";
                    branch: string | null;
                };
                data: {
                    [key: string]: unknown;
                };
            };
            responseBody?: string | null;
        };
    }, false>;
    "webhooks.delivery.redeliver": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        webhookId: string;
    } & {
        deliveryId: string;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookDelivery"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookDelivery"];
    }, false>;
    "webhooks.delivery.payload.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        webhookId: string;
    } & {
        deliveryId: string;
    }, {
        data: {
            id: string;
            eventType: string;
            status: "pending" | "success" | "failed" | "dead";
            attempts: number;
            lastAttemptAt: string | null;
            nextAttemptAt: string | null;
            responseStatus: number | null;
            environmentId: string | null;
            createdAt: string;
            payload?: {
                id: string;
                type: string;
                createdAt: string;
                businessId: string;
                environmentId: string | null;
                environment: {
                    id: string | null;
                    slug: string;
                    name: string;
                    kind: "production" | "preview";
                    branch: string | null;
                };
                data: {
                    [key: string]: unknown;
                };
            };
            responseBody?: string | null;
        };
    }, {
        data: {
            id: string;
            eventType: string;
            status: "pending" | "success" | "failed" | "dead";
            attempts: number;
            lastAttemptAt: string | null;
            nextAttemptAt: string | null;
            responseStatus: number | null;
            environmentId: string | null;
            createdAt: string;
            payload?: {
                id: string;
                type: string;
                createdAt: string;
                businessId: string;
                environmentId: string | null;
                environment: {
                    id: string | null;
                    slug: string;
                    name: string;
                    kind: "production" | "preview";
                    branch: string | null;
                };
                data: {
                    [key: string]: unknown;
                };
            };
            responseBody?: string | null;
        };
    }, false>;
    "variables.read": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId?: string;
    }, {
        name: string;
        scope: "business-wide" | "environment" | "production-only" | "inherited";
        environmentId: string | null;
        productionOnly: boolean;
        inheritedFrom: "main" | null;
        unavailableReason: string | null;
        visibility: "public" | "secret";
        value: string | null;
        hasValue: boolean;
        lifecycleStatus: "PENDING" | "ACTIVE" | "REVOKING" | "REVOKED" | "DELETE_PENDING" | "DELETED";
        version: number | null;
    }[], {
        name: string;
        scope: "business-wide" | "environment" | "production-only" | "inherited";
        environmentId: string | null;
        productionOnly: boolean;
        inheritedFrom: "main" | null;
        unavailableReason: string | null;
        visibility: "public" | "secret";
        value: string | null;
        hasValue: boolean;
        lifecycleStatus: "PENDING" | "ACTIVE" | "REVOKING" | "REVOKED" | "DELETE_PENDING" | "DELETED";
        version: number | null;
    }[], false>;
    "variables.create": import("./define.js").OperationEntry<{
        businessId: string;
        name: string;
        environmentId?: string;
    } & {
        value: string;
    } & {
        productionOnly?: boolean;
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, false>;
    "variables.rotate": import("./define.js").OperationEntry<{
        businessId: string;
        name: string;
        environmentId?: string;
    } & {
        value: string;
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, false>;
    "variables.revoke": import("./define.js").OperationEntry<{
        businessId: string;
        name: string;
        environmentId?: string;
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, false>;
    "variables.delete": import("./define.js").OperationEntry<{
        businessId: string;
        name: string;
        environmentId?: string;
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, false>;
    "variables.operation.read": import("./define.js").OperationEntry<{
        businessId: string;
        operationId: string;
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, false>;
    "promoCodes.read": import("./define.js").OperationEntry<{
        businessId: string;
    }, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }[], {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }[], false>;
    "promoCodes.create": import("./define.js").OperationEntry<{
        businessId: string;
    } & import("../types.js").CreatePromoCodeInput, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, false>;
    "promoCodes.update": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        promoCodeId: string;
    } & Partial<import("../types.js").CreatePromoCodeInput> & {
        status?: import("../types.js").PromoCodeStatus;
    }, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, false>;
    "promoCodes.archive": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        promoCodeId: string;
    }, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, false>;
    "promoCodes.reactivate": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        promoCodeId: string;
    }, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, false>;
    "portal.serviceAccounts.list": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        limit?: number;
        offset?: number;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["PortalServiceAccountListItem"][];
        pagination: import("../generated/schemas.js").components["schemas"]["PortalOffsetPagination"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["PortalServiceAccountListItem"][];
        pagination: import("../generated/schemas.js").components["schemas"]["PortalOffsetPagination"];
    }, false>;
    "portal.serviceAccounts.create": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        body: import("./define.js").RequestBody;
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
    "portal.serviceAccounts.update": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        serviceAccountId: string;
        body: import("./define.js").RequestBody;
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
    "portal.serviceAccounts.approvals": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        limit?: number;
        offset?: number;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["PortalServiceAccountPendingApproval"][];
        pagination: import("../generated/schemas.js").components["schemas"]["PortalOffsetPagination"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["PortalServiceAccountPendingApproval"][];
        pagination: import("../generated/schemas.js").components["schemas"]["PortalOffsetPagination"];
    }, false>;
    "portal.serviceAccounts.approve": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        approvalId: string;
        body: import("./define.js").RequestBody;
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
    "portal.serviceAccounts.deny": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        approvalId: string;
    }, {
        status: "DENIED";
    }, {
        status: "DENIED";
    }, false>;
    "portal.serviceAccounts.rotate": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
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
    "portal.serviceAccounts.revoke": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        serviceAccountId: string;
    }, void, void, false>;
    "portal.balance.read": import("./define.js").OperationEntry<{
        businessId: string;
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
    "portal.usageLimits.list": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        limit?: number;
        offset?: number;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["PortalUsageLimitDto"][];
        pagination: import("../generated/schemas.js").components["schemas"]["PortalOffsetPagination"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["PortalUsageLimitDto"][];
        pagination: import("../generated/schemas.js").components["schemas"]["PortalOffsetPagination"];
    }, false>;
    "portal.usageLimits.set": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        limitId?: string;
        body: import("./define.js").RequestBody;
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
    "portal.usageLimits.remove": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        limitId: string;
    }, {
        id: string;
        deleted: true;
    }, {
        id: string;
        deleted: true;
    }, false>;
    "platform.resourceCounts.report": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        resource: string;
        body: import("./define.js").RequestBody;
    }, {
        resourceCount: import("../generated/schemas.js").components["schemas"]["ResourceCount"];
    }, {
        resourceCount: import("../generated/schemas.js").components["schemas"]["ResourceCount"];
    }, false>;
    "platform.denials.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        requestId: string;
    }, {
        denialEvent: import("../generated/schemas.js").components["schemas"]["DenialEvent"];
    }, {
        denialEvent: import("../generated/schemas.js").components["schemas"]["DenialEvent"];
    }, false>;
    "platform.dependents.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        route: string;
        since?: string;
        environmentId?: string;
    }, {
        businessId: string;
        routeKey: string;
        environmentId: string | null;
        sinceMs: number;
        count: number;
        truncated: boolean;
        consumers: import("../generated/schemas.js").components["schemas"]["BusinessDependent"][];
    }, {
        businessId: string;
        routeKey: string;
        environmentId: string | null;
        sinceMs: number;
        count: number;
        truncated: boolean;
        consumers: import("../generated/schemas.js").components["schemas"]["BusinessDependent"][];
    }, false>;
    "platform.workflowControl.replay": import("./define.js").OperationEntry<{
        body: import("./define.js").RequestBody;
    }, {
        status: "computed";
        invoiceId: string;
        dryRun: boolean;
        proposedInvoice: {
            id: string;
            periodStart: string;
            periodEnd: string;
            subtotalMicros: string;
            totalMicros: string;
            currency: string;
            lineItems: {
                id: string | null;
                description: string | null;
                amountMicros: string;
            }[];
        };
        delta: string;
        deltaCents: number;
    } | {
        status: "preview_only";
        businessId: string;
        periodStart: string;
        periodEnd: string;
        dryRun: true;
        scope: {
            subscriptions: number;
            usageEvents: number;
        };
        message: string;
    }, {
        status: "computed";
        invoiceId: string;
        dryRun: boolean;
        proposedInvoice: {
            id: string;
            periodStart: string;
            periodEnd: string;
            subtotalMicros: string;
            totalMicros: string;
            currency: string;
            lineItems: {
                id: string | null;
                description: string | null;
                amountMicros: string;
            }[];
        };
        delta: string;
        deltaCents: number;
    } | {
        status: "preview_only";
        businessId: string;
        periodStart: string;
        periodEnd: string;
        dryRun: true;
        scope: {
            subscriptions: number;
            usageEvents: number;
        };
        message: string;
    }, false>;
    "platform.workflowControl.rollback": import("./define.js").OperationEntry<{
        body: import("./define.js").RequestBody;
    }, {
        status: "preview_only";
        businessId: string;
        commitSha: string;
        dryRun: true;
        currentCommitSha: string | null;
        message: string;
        diff?: {
            repo: string;
            fromCommit: string;
            toCommit: string;
            files: {
                path: string;
                contentFrom: string;
                contentTo: string;
            }[];
            revertCommitSha: string | null;
        };
    }, {
        status: "preview_only";
        businessId: string;
        commitSha: string;
        dryRun: true;
        currentCommitSha: string | null;
        message: string;
        diff?: {
            repo: string;
            fromCommit: string;
            toCommit: string;
            files: {
                path: string;
                contentFrom: string;
                contentTo: string;
            }[];
            revertCommitSha: string | null;
        };
    }, false>;
    "automationRules.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        cursor?: string;
        limit?: number;
    } & {
        env?: string;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["AutomationRule"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["AutomationRule"][];
        nextCursor: string | null;
    }, false>;
    "automationRules.get": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        ruleId: string;
    }, {
        name: string;
        trigger: {
            eventType: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed" | "authz.decision" | "repo.changed" | "automation.rule_fired" | "automation.action_succeeded" | "automation.action_failed" | "automation.action_denied" | "automation.notification" | "access_request.created" | "access_request.resolved" | "build.failed" | "product.published" | "pr.review_posted" | "webhook_endpoint.paused" | "api_key.created" | "api_key.revoked" | "api_key.rotated" | "member.invited" | "member.added" | "member.role_changed" | "member.removed" | "release.published" | "release.rolled_back" | "frontend.activated" | "build.queued" | "build.started" | "build.succeeded" | "build.cancelled" | "build.superseded" | "build.cache_hit" | "preview.created" | "preview.deleted" | "segment.entered" | "segment.exited" | "message.queued" | "message.sent" | "message.delivered" | "message.bounced" | "message.complained" | "message.opened" | "message.clicked" | "message.unsubscribed" | "notification_preference.updated" | "operator.data_accessed" | "customer.erased" | "metric.threshold_crossed" | "webhook.delivery_failed" | "meter.renamed" | "plan.version_published" | "usage_unit.rebased" | "analytics.retention_changed";
            filter?: {
                subjectType?: string;
                subjectId?: string;
            };
        };
        conditions: {
            path: string;
            operator: "eq" | "neq" | "gt" | "lt" | "contains" | "path_prefix";
            value: string | number | boolean;
        }[];
        actions: ({
            kind: "emit_webhook_event";
            event: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached";
            payload: {
                [key: string]: unknown;
            };
        } | {
            kind: "create_notification";
            level: "info" | "warning" | "critical";
            message: string;
        } | {
            kind: "notify_audience";
            audience: {
                [key: string]: unknown;
            };
            class: "product_update" | "transactional";
            subject: string;
            body: string;
        })[];
        enabled: boolean;
        schemaVersion: number;
        id: string;
        businessId: string;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
    }, {
        name: string;
        trigger: {
            eventType: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed" | "authz.decision" | "repo.changed" | "automation.rule_fired" | "automation.action_succeeded" | "automation.action_failed" | "automation.action_denied" | "automation.notification" | "access_request.created" | "access_request.resolved" | "build.failed" | "product.published" | "pr.review_posted" | "webhook_endpoint.paused" | "api_key.created" | "api_key.revoked" | "api_key.rotated" | "member.invited" | "member.added" | "member.role_changed" | "member.removed" | "release.published" | "release.rolled_back" | "frontend.activated" | "build.queued" | "build.started" | "build.succeeded" | "build.cancelled" | "build.superseded" | "build.cache_hit" | "preview.created" | "preview.deleted" | "segment.entered" | "segment.exited" | "message.queued" | "message.sent" | "message.delivered" | "message.bounced" | "message.complained" | "message.opened" | "message.clicked" | "message.unsubscribed" | "notification_preference.updated" | "operator.data_accessed" | "customer.erased" | "metric.threshold_crossed" | "webhook.delivery_failed" | "meter.renamed" | "plan.version_published" | "usage_unit.rebased" | "analytics.retention_changed";
            filter?: {
                subjectType?: string;
                subjectId?: string;
            };
        };
        conditions: {
            path: string;
            operator: "eq" | "neq" | "gt" | "lt" | "contains" | "path_prefix";
            value: string | number | boolean;
        }[];
        actions: ({
            kind: "emit_webhook_event";
            event: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached";
            payload: {
                [key: string]: unknown;
            };
        } | {
            kind: "create_notification";
            level: "info" | "warning" | "critical";
            message: string;
        } | {
            kind: "notify_audience";
            audience: {
                [key: string]: unknown;
            };
            class: "product_update" | "transactional";
            subject: string;
            body: string;
        })[];
        enabled: boolean;
        schemaVersion: number;
        id: string;
        businessId: string;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "automationRules.create": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        body: import("./define.js").RequestBody;
    }, {
        name: string;
        trigger: {
            eventType: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed" | "authz.decision" | "repo.changed" | "automation.rule_fired" | "automation.action_succeeded" | "automation.action_failed" | "automation.action_denied" | "automation.notification" | "access_request.created" | "access_request.resolved" | "build.failed" | "product.published" | "pr.review_posted" | "webhook_endpoint.paused" | "api_key.created" | "api_key.revoked" | "api_key.rotated" | "member.invited" | "member.added" | "member.role_changed" | "member.removed" | "release.published" | "release.rolled_back" | "frontend.activated" | "build.queued" | "build.started" | "build.succeeded" | "build.cancelled" | "build.superseded" | "build.cache_hit" | "preview.created" | "preview.deleted" | "segment.entered" | "segment.exited" | "message.queued" | "message.sent" | "message.delivered" | "message.bounced" | "message.complained" | "message.opened" | "message.clicked" | "message.unsubscribed" | "notification_preference.updated" | "operator.data_accessed" | "customer.erased" | "metric.threshold_crossed" | "webhook.delivery_failed" | "meter.renamed" | "plan.version_published" | "usage_unit.rebased" | "analytics.retention_changed";
            filter?: {
                subjectType?: string;
                subjectId?: string;
            };
        };
        conditions: {
            path: string;
            operator: "eq" | "neq" | "gt" | "lt" | "contains" | "path_prefix";
            value: string | number | boolean;
        }[];
        actions: ({
            kind: "emit_webhook_event";
            event: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached";
            payload: {
                [key: string]: unknown;
            };
        } | {
            kind: "create_notification";
            level: "info" | "warning" | "critical";
            message: string;
        } | {
            kind: "notify_audience";
            audience: {
                [key: string]: unknown;
            };
            class: "product_update" | "transactional";
            subject: string;
            body: string;
        })[];
        enabled: boolean;
        schemaVersion: number;
        id: string;
        businessId: string;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
    }, {
        name: string;
        trigger: {
            eventType: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed" | "authz.decision" | "repo.changed" | "automation.rule_fired" | "automation.action_succeeded" | "automation.action_failed" | "automation.action_denied" | "automation.notification" | "access_request.created" | "access_request.resolved" | "build.failed" | "product.published" | "pr.review_posted" | "webhook_endpoint.paused" | "api_key.created" | "api_key.revoked" | "api_key.rotated" | "member.invited" | "member.added" | "member.role_changed" | "member.removed" | "release.published" | "release.rolled_back" | "frontend.activated" | "build.queued" | "build.started" | "build.succeeded" | "build.cancelled" | "build.superseded" | "build.cache_hit" | "preview.created" | "preview.deleted" | "segment.entered" | "segment.exited" | "message.queued" | "message.sent" | "message.delivered" | "message.bounced" | "message.complained" | "message.opened" | "message.clicked" | "message.unsubscribed" | "notification_preference.updated" | "operator.data_accessed" | "customer.erased" | "metric.threshold_crossed" | "webhook.delivery_failed" | "meter.renamed" | "plan.version_published" | "usage_unit.rebased" | "analytics.retention_changed";
            filter?: {
                subjectType?: string;
                subjectId?: string;
            };
        };
        conditions: {
            path: string;
            operator: "eq" | "neq" | "gt" | "lt" | "contains" | "path_prefix";
            value: string | number | boolean;
        }[];
        actions: ({
            kind: "emit_webhook_event";
            event: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached";
            payload: {
                [key: string]: unknown;
            };
        } | {
            kind: "create_notification";
            level: "info" | "warning" | "critical";
            message: string;
        } | {
            kind: "notify_audience";
            audience: {
                [key: string]: unknown;
            };
            class: "product_update" | "transactional";
            subject: string;
            body: string;
        })[];
        enabled: boolean;
        schemaVersion: number;
        id: string;
        businessId: string;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "automationRules.update": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        ruleId: string;
        body: import("./define.js").RequestBody;
    }, {
        name: string;
        trigger: {
            eventType: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed" | "authz.decision" | "repo.changed" | "automation.rule_fired" | "automation.action_succeeded" | "automation.action_failed" | "automation.action_denied" | "automation.notification" | "access_request.created" | "access_request.resolved" | "build.failed" | "product.published" | "pr.review_posted" | "webhook_endpoint.paused" | "api_key.created" | "api_key.revoked" | "api_key.rotated" | "member.invited" | "member.added" | "member.role_changed" | "member.removed" | "release.published" | "release.rolled_back" | "frontend.activated" | "build.queued" | "build.started" | "build.succeeded" | "build.cancelled" | "build.superseded" | "build.cache_hit" | "preview.created" | "preview.deleted" | "segment.entered" | "segment.exited" | "message.queued" | "message.sent" | "message.delivered" | "message.bounced" | "message.complained" | "message.opened" | "message.clicked" | "message.unsubscribed" | "notification_preference.updated" | "operator.data_accessed" | "customer.erased" | "metric.threshold_crossed" | "webhook.delivery_failed" | "meter.renamed" | "plan.version_published" | "usage_unit.rebased" | "analytics.retention_changed";
            filter?: {
                subjectType?: string;
                subjectId?: string;
            };
        };
        conditions: {
            path: string;
            operator: "eq" | "neq" | "gt" | "lt" | "contains" | "path_prefix";
            value: string | number | boolean;
        }[];
        actions: ({
            kind: "emit_webhook_event";
            event: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached";
            payload: {
                [key: string]: unknown;
            };
        } | {
            kind: "create_notification";
            level: "info" | "warning" | "critical";
            message: string;
        } | {
            kind: "notify_audience";
            audience: {
                [key: string]: unknown;
            };
            class: "product_update" | "transactional";
            subject: string;
            body: string;
        })[];
        enabled: boolean;
        schemaVersion: number;
        id: string;
        businessId: string;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
    }, {
        name: string;
        trigger: {
            eventType: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed" | "authz.decision" | "repo.changed" | "automation.rule_fired" | "automation.action_succeeded" | "automation.action_failed" | "automation.action_denied" | "automation.notification" | "access_request.created" | "access_request.resolved" | "build.failed" | "product.published" | "pr.review_posted" | "webhook_endpoint.paused" | "api_key.created" | "api_key.revoked" | "api_key.rotated" | "member.invited" | "member.added" | "member.role_changed" | "member.removed" | "release.published" | "release.rolled_back" | "frontend.activated" | "build.queued" | "build.started" | "build.succeeded" | "build.cancelled" | "build.superseded" | "build.cache_hit" | "preview.created" | "preview.deleted" | "segment.entered" | "segment.exited" | "message.queued" | "message.sent" | "message.delivered" | "message.bounced" | "message.complained" | "message.opened" | "message.clicked" | "message.unsubscribed" | "notification_preference.updated" | "operator.data_accessed" | "customer.erased" | "metric.threshold_crossed" | "webhook.delivery_failed" | "meter.renamed" | "plan.version_published" | "usage_unit.rebased" | "analytics.retention_changed";
            filter?: {
                subjectType?: string;
                subjectId?: string;
            };
        };
        conditions: {
            path: string;
            operator: "eq" | "neq" | "gt" | "lt" | "contains" | "path_prefix";
            value: string | number | boolean;
        }[];
        actions: ({
            kind: "emit_webhook_event";
            event: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached";
            payload: {
                [key: string]: unknown;
            };
        } | {
            kind: "create_notification";
            level: "info" | "warning" | "critical";
            message: string;
        } | {
            kind: "notify_audience";
            audience: {
                [key: string]: unknown;
            };
            class: "product_update" | "transactional";
            subject: string;
            body: string;
        })[];
        enabled: boolean;
        schemaVersion: number;
        id: string;
        businessId: string;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "automationRules.delete": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        ruleId: string;
    }, void, void, false>;
    "knowledge.guide.read": import("./define.js").OperationEntry<{
        cursor?: string;
        limit?: number;
    } | undefined, {
        items: import("../generated/schemas.js").components["schemas"]["KnowledgeResource"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["KnowledgeResource"][];
        nextCursor: string | null;
    }, false>;
    "knowledge.business.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        cursor?: string;
        limit?: number;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["KnowledgeResource"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["KnowledgeResource"][];
        nextCursor: string | null;
    }, false>;
    "plans.read": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId?: string | null;
    } & {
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
    "usage.read": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId?: string | null;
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
    "personas.bootstrap": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId: string;
    } & {
        planKey?: string;
        scopes?: string[];
        displayName?: string;
        subscriberId?: string;
        accountRole?: "owner" | "admin" | "member";
        roleKeys?: string[];
    }, {
        data: {
            personaId: string;
            environmentId: string;
            subscriptionId: string;
            subscriberId: string;
            organizationId: string;
            accountRole: "owner" | "admin" | "member";
            roleKeys: string[];
            defaultRoleKey: string | null;
            availableRoleKeys: string[];
            apiKey: string;
            keyLastFour: string;
            sessionToken: string | null;
            expiresAt: string | null;
            planKey: string | null;
            scopes: string[];
        };
    }, {
        data: {
            personaId: string;
            environmentId: string;
            subscriptionId: string;
            subscriberId: string;
            organizationId: string;
            accountRole: "owner" | "admin" | "member";
            roleKeys: string[];
            defaultRoleKey: string | null;
            availableRoleKeys: string[];
            apiKey: string;
            keyLastFour: string;
            sessionToken: string | null;
            expiresAt: string | null;
            planKey: string | null;
            scopes: string[];
        };
    }, false>;
    "personas.read": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId: string;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["TestPersona"][];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["TestPersona"][];
    }, false>;
    "personas.login": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId: string;
    } & {
        personaId: string;
    }, {
        data: {
            personaId: string;
            environmentId: string;
            portalUrl: string;
            handoffToken: string;
            expiresAt: string;
        };
    }, {
        data: {
            personaId: string;
            environmentId: string;
            portalUrl: string;
            handoffToken: string;
            expiresAt: string;
        };
    }, false>;
    "personas.rotate": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId: string;
    } & {
        personaId: string;
    }, {
        data: {
            id: string;
            apiKey: string;
            keyLastFour: string;
            rotatedAt: string;
        };
    }, {
        data: {
            id: string;
            apiKey: string;
            keyLastFour: string;
            rotatedAt: string;
        };
    }, false>;
    "personas.delete": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId: string;
    } & {
        personaId: string;
    }, {
        data: {
            id: string;
            deleted: true;
            alreadyDeleted: boolean;
        };
    }, {
        data: {
            id: string;
            deleted: true;
            alreadyDeleted: boolean;
        };
    }, false>;
    "personas.localPreview.issue": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId: string;
    } & {
        personaId: string;
    } & {
        localOrigin: string;
    }, import("../types.js").PersonaLocalPreviewLease, import("../types.js").PersonaLocalPreviewLease, false>;
    "personas.localPreview.renew": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId: string;
    } & {
        personaId: string;
    } & {
        localProxyLease: string;
        localOrigin: string;
    }, {
        data: {
            localProxyLease: string;
            localProxyLeaseExpiresAt: string;
        };
    }, {
        data: {
            localProxyLease: string;
            localProxyLeaseExpiresAt: string;
        };
    }, false>;
    "personas.localPreview.revoke": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId: string;
    } & {
        personaId: string;
    } & {
        localProxyLease: string;
        localOrigin: string;
    }, {
        data: {
            revoked: boolean;
        };
    }, {
        data: {
            revoked: boolean;
        };
    }, false>;
    "organizations.list": import("./define.js").OperationEntry<void, {
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
        roleKey: string | null;
        principalKind: "browser_user" | "cli_user" | "maker_token";
    }[], {
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
        roleKey: string | null;
        principalKind: "browser_user" | "cli_user" | "maker_token";
    }[], false>;
    "organizations.create": import("./define.js").OperationEntry<{
        name: string;
        type: "team" | "company";
    }, {
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
        roleKey: "owner";
    }, {
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
        roleKey: "owner";
    }, false>;
    "organizations.overview.read": import("./define.js").OperationEntry<{
        organizationId: string;
    }, {
        organization: {
            mrrCents: number | null;
            mrrDeltaPct: number | null;
            activeSubscribers: number | null;
            subscribersDelta7d: number | null;
            requests7d: number | null;
            requestsToday: number | null;
            requestsSeries7d: number[] | null;
            limitDenials24h: number | null;
            limitDenialsPct24h: number | null;
            planUsage: {
                used: number;
                cap: number | null;
                unit: string;
                periodLabel: string;
            } | null;
            billingConnected: boolean;
        };
        businesses: import("../generated/schemas.js").components["schemas"]["OrganizationOverviewBusiness"][];
        recentActivity: import("../generated/schemas.js").components["schemas"]["OrganizationOverviewActivity"][];
    }, {
        organization: {
            mrrCents: number | null;
            mrrDeltaPct: number | null;
            activeSubscribers: number | null;
            subscribersDelta7d: number | null;
            requests7d: number | null;
            requestsToday: number | null;
            requestsSeries7d: number[] | null;
            limitDenials24h: number | null;
            limitDenialsPct24h: number | null;
            planUsage: {
                used: number;
                cap: number | null;
                unit: string;
                periodLabel: string;
            } | null;
            billingConnected: boolean;
        };
        businesses: import("../generated/schemas.js").components["schemas"]["OrganizationOverviewBusiness"][];
        recentActivity: import("../generated/schemas.js").components["schemas"]["OrganizationOverviewActivity"][];
    }, false>;
    "organizations.bulletin.read": import("./define.js").OperationEntry<{
        organizationId: string;
    } & {
        kind?: string;
        status?: string;
        cursor?: string;
        limit?: number;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["OrganizationBulletinPost"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["OrganizationBulletinPost"][];
        nextCursor: string | null;
    }, false>;
    "organizations.sellerDetails.read": import("./define.js").OperationEntry<{
        organizationId: string;
    }, {
        sellerIdentity: import("../generated/schemas.js").components["schemas"]["SellerIdentity"] | null;
        status: "not_connected" | "incomplete" | "complete";
    }, {
        sellerIdentity: import("../generated/schemas.js").components["schemas"]["SellerIdentity"] | null;
        status: "not_connected" | "incomplete" | "complete";
    }, false>;
    "organizations.role.list": import("./define.js").OperationEntry<{
        organizationId: string;
    } & {
        query?: import("./define.js").ListQuery;
    }, {
        roles: import("../generated/schemas.js").components["schemas"]["OrganizationRole"][];
        permissionCatalog: {
            key: import("../generated/schemas.js").components["schemas"]["PlatformPermission"];
            title: string;
            description: string;
            domain: string;
            effect: "read" | "write";
            delegation: "maker_token" | "user_session_only" | "browser_only";
        }[];
        grantablePermissionKeys: import("../generated/schemas.js").components["schemas"]["PlatformPermission"][];
        permissions: {
            canCreate: boolean;
            canEdit: boolean;
            canDelete: boolean;
        };
    }, {
        roles: import("../generated/schemas.js").components["schemas"]["OrganizationRole"][];
        permissionCatalog: {
            key: import("../generated/schemas.js").components["schemas"]["PlatformPermission"];
            title: string;
            description: string;
            domain: string;
            effect: "read" | "write";
            delegation: "maker_token" | "user_session_only" | "browser_only";
        }[];
        grantablePermissionKeys: import("../generated/schemas.js").components["schemas"]["PlatformPermission"][];
        permissions: {
            canCreate: boolean;
            canEdit: boolean;
            canDelete: boolean;
        };
    }, false>;
    "organizations.role.show": import("./define.js").OperationEntry<{
        organizationId: string;
    } & {
        roleKey: string;
    }, {
        id: string;
        organizationId: string;
        key: string;
        name: string;
        description: string | null;
        builtIn: boolean;
        permissions: import("../generated/schemas.js").components["schemas"]["PlatformPermission"][];
        memberCount: number;
        canEdit: boolean;
        canDelete: boolean;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        organizationId: string;
        key: string;
        name: string;
        description: string | null;
        builtIn: boolean;
        permissions: import("../generated/schemas.js").components["schemas"]["PlatformPermission"][];
        memberCount: number;
        canEdit: boolean;
        canDelete: boolean;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "organizations.member.list": import("./define.js").OperationEntry<{
        organizationId: string;
    } & {
        query?: import("./define.js").ListQuery;
        limit?: number;
        offset?: number;
    }, {
        primaryOwnerUserId: string;
        viewerRoleKey: string;
        members: import("../generated/schemas.js").components["schemas"]["OrganizationMember"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        organizationType: "personal";
        ownershipMode: "fixed_single";
        permissions: {
            canInvite: boolean;
            allowedInvitationRoleKeys: string[];
            canManageRoles: boolean;
            canTransferPrimaryOwnership: false;
        };
    } | {
        primaryOwnerUserId: string;
        viewerRoleKey: string;
        members: import("../generated/schemas.js").components["schemas"]["OrganizationMember"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        organizationType: "team" | "company";
        ownershipMode: "transferable_multi";
        permissions: import("../generated/schemas.js").components["schemas"]["OrganizationViewerPermissions"];
    }, {
        primaryOwnerUserId: string;
        viewerRoleKey: string;
        members: import("../generated/schemas.js").components["schemas"]["OrganizationMember"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        organizationType: "personal";
        ownershipMode: "fixed_single";
        permissions: {
            canInvite: boolean;
            allowedInvitationRoleKeys: string[];
            canManageRoles: boolean;
            canTransferPrimaryOwnership: false;
        };
    } | {
        primaryOwnerUserId: string;
        viewerRoleKey: string;
        members: import("../generated/schemas.js").components["schemas"]["OrganizationMember"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        organizationType: "team" | "company";
        ownershipMode: "transferable_multi";
        permissions: import("../generated/schemas.js").components["schemas"]["OrganizationViewerPermissions"];
    }, false>;
    "organizations.invitation.list": import("./define.js").OperationEntry<void, {
        id: string;
        email: string;
        roleKey: string | null;
        role: import("../generated/schemas.js").components["schemas"]["OrganizationRole"] | null;
        status: "pending";
        expiresAt: string;
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
    }[], {
        id: string;
        email: string;
        roleKey: string | null;
        role: import("../generated/schemas.js").components["schemas"]["OrganizationRole"] | null;
        status: "pending";
        expiresAt: string;
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
    }[], false>;
    "organizations.invitation.listSent": import("./define.js").OperationEntry<{
        organizationId: string;
    }, {
        id: string;
        email: string;
        roleKey: string | null;
        role: import("../generated/schemas.js").components["schemas"]["OrganizationRole"] | null;
        status: "pending";
        expiresAt: string;
        createdAt: string;
    }[], {
        id: string;
        email: string;
        roleKey: string | null;
        role: import("../generated/schemas.js").components["schemas"]["OrganizationRole"] | null;
        status: "pending";
        expiresAt: string;
        createdAt: string;
    }[], false>;
    "organizations.invitation.accept": import("./define.js").OperationEntry<{
        invitationId: string;
        token: string;
    }, {
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
        roleKey: string;
    }, {
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
        roleKey: string;
    }, false>;
    "networks.list": import("./define.js").OperationEntry<void | Record<string, never>, import("./networks.js").NetworkListResult, import("./networks.js").NetworkListResult, false>;
    "networks.create": import("./define.js").OperationEntry<import("./networks.js").NetworkCreateInput, import("./networks.js").NetworkSummary, import("./networks.js").NetworkSummary, false>;
    "networks.delete": import("./define.js").OperationEntry<{
        networkId: string;
    }, {
        id: string;
        deletedAt: string;
    }, {
        id: string;
        deletedAt: string;
    }, false>;
    "networks.rules.list": import("./define.js").OperationEntry<{
        networkId: string;
    }, {
        rules: import("./networks.js").NetworkRuleSummary[];
    }, {
        rules: import("./networks.js").NetworkRuleSummary[];
    }, false>;
    "networks.enrollment.issue": import("./define.js").OperationEntry<{
        networkId: string;
    } & {
        machinePublicKey: string;
        ttlSeconds?: number;
    }, import("./networks.js").NetworkEnrollment, import("./networks.js").NetworkEnrollment, false>;
    "networks.connector.revoke": import("./define.js").OperationEntry<{
        networkId: string;
    } & {
        credentialId: string;
    }, {
        status: "pending";
    }, {
        status: "pending";
    }, false>;
    "makerTokens.permissionCatalog.read": import("./define.js").OperationEntry<void, {
        entries: {
            subject: string;
            title: string;
            permissions: import("../generated/schemas.js").components["schemas"]["MakerDelegablePermission"][];
        }[];
    }, {
        entries: {
            subject: string;
            title: string;
            permissions: import("../generated/schemas.js").components["schemas"]["MakerDelegablePermission"][];
        }[];
    }, false>;
    "makerTokens.list": import("./define.js").OperationEntry<{
        limit?: number;
        offset?: number;
        query?: import("./define.js").ListQuery;
    } | undefined, {
        data: import("../generated/schemas.js").components["schemas"]["MakerTokenSummary"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, {
        data: import("../generated/schemas.js").components["schemas"]["MakerTokenSummary"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, false>;
    "makerTokens.revoke": import("./define.js").OperationEntry<{
        tokenId: string;
    }, void, void, false>;
    "frontend.status": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId?: string;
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
    "environments.read": import("./define.js").OperationEntry<{
        businessId: string;
        limit?: number;
        offset?: number;
        query?: import("./define.js").ListQuery;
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
    "environments.delete": import("./define.js").OperationEntry<{
        businessId: string;
        environment: string;
    }, void, void, false>;
    "businesses.contract.liveRead": import("./define.js").OperationEntry<{
        businessId: string;
    }, {
        productionRevisionId: number;
        editBlocker: ("RELEASE_REQUIRED" | "SDK_UPGRADE_REQUIRED") | null;
        aheadOfCode: boolean;
        unfinishedOperation: import("../generated/contract.js").components["schemas"]["ContractOperation"] | null;
        editSet: import("../generated/contract.js").components["schemas"]["ContractEditSet"];
        contract: {
            plans: {
                key: string;
                name: string;
                added?: {
                    from: string;
                    author: string;
                    at: string;
                };
                hasCustomers?: true;
                trialAdded?: true;
                description: {
                    value: string | null;
                    source: "code";
                } | {
                    value: string | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                details: {
                    value: string[];
                    source: "code";
                } | {
                    value: string[];
                    source: "edited";
                    author: string;
                    at: string;
                };
                selfServe: {
                    value: boolean;
                    source: "code";
                } | {
                    value: boolean;
                    source: "edited";
                    author: string;
                    at: string;
                };
                price: {
                    value: number | null;
                    source: "code";
                } | {
                    value: number | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                interval: string | null;
                billingPeriod?: {
                    value: string | null;
                    source: "code";
                } | {
                    value: string | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                trialDays: {
                    value: number | null;
                    source: "code";
                } | {
                    value: number | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                trialUsage: {
                    value: string | null;
                    source: "code";
                } | {
                    value: string | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                limits: {
                    meterKey: string;
                    window: {
                        [key: string]: unknown;
                    };
                    added?: true;
                    capacity: {
                        value: number;
                        source: "code";
                    } | {
                        value: number;
                        source: "edited";
                        author: string;
                        at: string;
                    };
                    options: {
                        value: {
                            [key: string]: unknown;
                        };
                        source: "code";
                    } | {
                        value: {
                            [key: string]: unknown;
                        };
                        source: "edited";
                        author: string;
                        at: string;
                    };
                }[];
                resourceLimits: {
                    resourceKey: string;
                    added?: true;
                    maximum: {
                        value: number;
                        source: "code";
                    } | {
                        value: number;
                        source: "edited";
                        author: string;
                        at: string;
                    };
                }[];
                included: {
                    unit: {
                        [key: string]: unknown;
                    };
                    cadence: string;
                    usage: string[];
                    added?: true;
                    amount: {
                        value: string;
                        source: "code";
                    } | {
                        value: string;
                        source: "edited";
                        author: string;
                        at: string;
                    };
                }[];
                usagePricing?: string[];
                topUps?: string[];
            }[];
            topUps: {
                key: string;
                added?: true;
                pack: {
                    value: {
                        priceUsdMinor: number;
                        grant: {
                            [key: string]: unknown;
                        };
                    };
                    source: "code";
                } | {
                    value: {
                        priceUsdMinor: number;
                        grant: {
                            [key: string]: unknown;
                        };
                    };
                    source: "edited";
                    author: string;
                    at: string;
                };
            }[];
            meters?: {
                key: string;
                measures: string[];
            }[];
            choices?: {
                meters: {
                    key: string;
                    name: string;
                }[];
                resources: string[];
                offerings: string[];
            };
            removedPlans?: {
                key: string;
                name: string;
                author: string;
                at: string;
            }[];
            catalogRates: {
                pricingFamilyKey: string;
                meterKey?: string;
                selector: {
                    [key: string]: unknown;
                };
                rate: {
                    value: {
                        [key: string]: unknown;
                    } | {
                        [key: string]: unknown;
                    }[];
                    source: "code";
                } | {
                    value: {
                        [key: string]: unknown;
                    } | {
                        [key: string]: unknown;
                    }[];
                    source: "edited";
                    author: string;
                    at: string;
                };
            }[];
        } | null;
    }, {
        productionRevisionId: number;
        editBlocker: ("RELEASE_REQUIRED" | "SDK_UPGRADE_REQUIRED") | null;
        aheadOfCode: boolean;
        unfinishedOperation: import("../generated/contract.js").components["schemas"]["ContractOperation"] | null;
        editSet: import("../generated/contract.js").components["schemas"]["ContractEditSet"];
        contract: {
            plans: {
                key: string;
                name: string;
                added?: {
                    from: string;
                    author: string;
                    at: string;
                };
                hasCustomers?: true;
                trialAdded?: true;
                description: {
                    value: string | null;
                    source: "code";
                } | {
                    value: string | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                details: {
                    value: string[];
                    source: "code";
                } | {
                    value: string[];
                    source: "edited";
                    author: string;
                    at: string;
                };
                selfServe: {
                    value: boolean;
                    source: "code";
                } | {
                    value: boolean;
                    source: "edited";
                    author: string;
                    at: string;
                };
                price: {
                    value: number | null;
                    source: "code";
                } | {
                    value: number | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                interval: string | null;
                billingPeriod?: {
                    value: string | null;
                    source: "code";
                } | {
                    value: string | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                trialDays: {
                    value: number | null;
                    source: "code";
                } | {
                    value: number | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                trialUsage: {
                    value: string | null;
                    source: "code";
                } | {
                    value: string | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                limits: {
                    meterKey: string;
                    window: {
                        [key: string]: unknown;
                    };
                    added?: true;
                    capacity: {
                        value: number;
                        source: "code";
                    } | {
                        value: number;
                        source: "edited";
                        author: string;
                        at: string;
                    };
                    options: {
                        value: {
                            [key: string]: unknown;
                        };
                        source: "code";
                    } | {
                        value: {
                            [key: string]: unknown;
                        };
                        source: "edited";
                        author: string;
                        at: string;
                    };
                }[];
                resourceLimits: {
                    resourceKey: string;
                    added?: true;
                    maximum: {
                        value: number;
                        source: "code";
                    } | {
                        value: number;
                        source: "edited";
                        author: string;
                        at: string;
                    };
                }[];
                included: {
                    unit: {
                        [key: string]: unknown;
                    };
                    cadence: string;
                    usage: string[];
                    added?: true;
                    amount: {
                        value: string;
                        source: "code";
                    } | {
                        value: string;
                        source: "edited";
                        author: string;
                        at: string;
                    };
                }[];
                usagePricing?: string[];
                topUps?: string[];
            }[];
            topUps: {
                key: string;
                added?: true;
                pack: {
                    value: {
                        priceUsdMinor: number;
                        grant: {
                            [key: string]: unknown;
                        };
                    };
                    source: "code";
                } | {
                    value: {
                        priceUsdMinor: number;
                        grant: {
                            [key: string]: unknown;
                        };
                    };
                    source: "edited";
                    author: string;
                    at: string;
                };
            }[];
            meters?: {
                key: string;
                measures: string[];
            }[];
            choices?: {
                meters: {
                    key: string;
                    name: string;
                }[];
                resources: string[];
                offerings: string[];
            };
            removedPlans?: {
                key: string;
                name: string;
                author: string;
                at: string;
            }[];
            catalogRates: {
                pricingFamilyKey: string;
                meterKey?: string;
                selector: {
                    [key: string]: unknown;
                };
                rate: {
                    value: {
                        [key: string]: unknown;
                    } | {
                        [key: string]: unknown;
                    }[];
                    source: "code";
                } | {
                    value: {
                        [key: string]: unknown;
                    } | {
                        [key: string]: unknown;
                    }[];
                    source: "edited";
                    author: string;
                    at: string;
                };
            }[];
        } | null;
    }, false>;
    "businesses.contract.compare": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        commit: string;
    }, {
        commit: string;
        aheadOfCode: boolean;
        productionRevisionId: number;
        exact: boolean;
        difference: import("../generated/contract.js").components["schemas"]["ContractDifference"];
        differenceDigest: string;
    } | {
        commit: string;
        aheadOfCode: boolean;
        productionRevisionId: number;
        exact: null;
        difference: null;
        differenceDigest: null;
    }, {
        commit: string;
        aheadOfCode: boolean;
        productionRevisionId: number;
        exact: boolean;
        difference: import("../generated/contract.js").components["schemas"]["ContractDifference"];
        differenceDigest: string;
    } | {
        commit: string;
        aheadOfCode: boolean;
        productionRevisionId: number;
        exact: null;
        difference: null;
        differenceDigest: null;
    }, false>;
    "businesses.contract.preview": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        productionRevisionId: number;
        removeOmittedEdits?: true;
        editSet: import("../generated/contract.js").components["schemas"]["ContractEditSet"];
    }, {
        previewId: string;
        status: "pending";
    }, {
        previewId: string;
        status: "pending";
    }, false>;
    "businesses.contract.previewRead": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        previewId: string;
    }, {
        previewId: string;
        status: "pending";
    } | {
        previewId: string;
        status: "failed";
        reason: string;
    } | {
        difference: import("../generated/contract.js").components["schemas"]["ContractDifference"];
        differenceDigest: string;
        status: "ready";
        previewId: string;
        impact: import("../generated/contract.js").components["schemas"]["ContractImpact"];
        artifactDigest: string;
        baselineReproduced: true;
        outputScopeVerified: true;
    }, {
        previewId: string;
        status: "pending";
    } | {
        previewId: string;
        status: "failed";
        reason: string;
    } | {
        difference: import("../generated/contract.js").components["schemas"]["ContractDifference"];
        differenceDigest: string;
        status: "ready";
        previewId: string;
        impact: import("../generated/contract.js").components["schemas"]["ContractImpact"];
        artifactDigest: string;
        baselineReproduced: true;
        outputScopeVerified: true;
    }, false>;
    "businesses.contract.apply": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        differenceDigest: string;
        acceptBreaking?: boolean;
        previewId: string;
    }, {
        operationId: string;
    }, {
        operationId: string;
    }, false>;
    "businesses.contract.discard": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        productionRevisionId: number;
    }, {
        difference: import("../generated/contract.js").components["schemas"]["ContractDifference"];
        differenceDigest: string;
        status: "ready";
        previewId: string;
        impact: import("../generated/contract.js").components["schemas"]["ContractImpact"];
    }, {
        difference: import("../generated/contract.js").components["schemas"]["ContractDifference"];
        differenceDigest: string;
        status: "ready";
        previewId: string;
        impact: import("../generated/contract.js").components["schemas"]["ContractImpact"];
    }, false>;
    "businesses.contract.operationRead": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        operationId: string;
    }, {
        operationId: string;
        status: "pending" | "accepted" | "activated" | "serving" | "failed" | "superseded";
        accepted: boolean;
        activated: boolean;
        serving: boolean;
        productionRevisionId: number;
        reason: string | null;
    }, {
        operationId: string;
        status: "pending" | "accepted" | "activated" | "serving" | "failed" | "superseded";
        accepted: boolean;
        activated: boolean;
        serving: boolean;
        productionRevisionId: number;
        reason: string | null;
    }, false>;
    "consumers.data.export": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    }, {
        formatVersion: 2;
        activity: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown;
            summary: string;
            causation_id: string | null;
            object_name?: {
                untrusted: string;
            } | undefined;
            payload?: Record<string, unknown> | undefined;
            diff?: Record<string, {
                before: unknown;
                after: unknown;
                changed?: true | undefined;
            }> | undefined;
        }[];
        generatedAt: string;
        businessId: string;
        truncated: boolean;
        profile: {
            id: string;
            kind: string;
            name: string | null;
            email: string | null;
            createdAt: string;
        };
        subscriptions: {
            id: string;
            status: string;
            compiledPlanId: string | null;
        }[];
        apiKeys: {
            name: string | null;
            createdAt: string;
            lastUsedAt: string | null;
        }[];
        legalAcceptances: {
            ref: string;
            version: string;
            acceptedAt: string;
        }[];
        notificationPreferences: {
            recipientId: string;
            emailOptOut: boolean;
            categoryOptOuts: Record<string, boolean> | null;
        }[];
        marketingEnabled: boolean;
        membership: {
            email: string | null;
            role: string;
            createdAt: string;
        } | null;
    }, {
        formatVersion: 2;
        activity: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown;
            summary: string;
            causation_id: string | null;
            object_name?: {
                untrusted: string;
            } | undefined;
            payload?: Record<string, unknown> | undefined;
            diff?: Record<string, {
                before: unknown;
                after: unknown;
                changed?: true | undefined;
            }> | undefined;
        }[];
        generatedAt: string;
        businessId: string;
        truncated: boolean;
        profile: {
            id: string;
            kind: string;
            name: string | null;
            email: string | null;
            createdAt: string;
        };
        subscriptions: {
            id: string;
            status: string;
            compiledPlanId: string | null;
        }[];
        apiKeys: {
            name: string | null;
            createdAt: string;
            lastUsedAt: string | null;
        }[];
        legalAcceptances: {
            ref: string;
            version: string;
            acceptedAt: string;
        }[];
        notificationPreferences: {
            recipientId: string;
            emailOptOut: boolean;
            categoryOptOuts: Record<string, boolean> | null;
        }[];
        marketingEnabled: boolean;
        membership: {
            email: string | null;
            role: string;
            createdAt: string;
        } | null;
    }, false>;
    "consumers.data.erasure.read": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    }, {
        id: string;
        subjectKind: "customer_for_business";
        subjectUserId: null;
        customerScopeKey: string;
        subjectBusinessId: string;
        subjectSubscriberId: string;
        subjectPersonId: string | null;
        requestedBy: "builder" | "self";
        status: "pending" | "failed" | "running" | "refused" | "completed";
        analyticsDeletion: "pending" | "not_applicable" | "verified";
        stepsCompleted: string[];
        code: string | null;
        createdAt: string;
        updatedAt: string;
        completedAt: string | null;
    } | null, {
        id: string;
        subjectKind: "customer_for_business";
        subjectUserId: null;
        customerScopeKey: string;
        subjectBusinessId: string;
        subjectSubscriberId: string;
        subjectPersonId: string | null;
        requestedBy: "builder" | "self";
        status: "pending" | "failed" | "running" | "refused" | "completed";
        analyticsDeletion: "pending" | "not_applicable" | "verified";
        stepsCompleted: string[];
        code: string | null;
        createdAt: string;
        updatedAt: string;
        completedAt: string | null;
    } | null, false>;
    "consumers.read": import("./define.js").OperationEntry<{
        businessId: string;
        env?: string;
    }, {
        id: string;
        businessId: string;
        status: "ONBOARDING" | "ACTIVE" | "SUSPENDED";
        ownerType: "personal_organization" | "team_organization";
        ownerOrganizationId: string | null;
        ownerName: string | null;
        planId: string | null;
        planName: string | null;
        onLatestPlan: boolean;
        createdAt: string;
        rbac: {
            enabled: boolean;
            roles: {
                roleKey: string;
                name: string;
            }[];
        };
        members: import("../generated/schemas.js").components["schemas"]["ConsumerMember"][];
    }[], {
        id: string;
        businessId: string;
        status: "ONBOARDING" | "ACTIVE" | "SUSPENDED";
        ownerType: "personal_organization" | "team_organization";
        ownerOrganizationId: string | null;
        ownerName: string | null;
        planId: string | null;
        planName: string | null;
        onLatestPlan: boolean;
        createdAt: string;
        rbac: {
            enabled: boolean;
            roles: {
                roleKey: string;
                name: string;
            }[];
        };
        members: import("../generated/schemas.js").components["schemas"]["ConsumerMember"][];
    }[], false>;
    "consumers.block": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    }, {
        blocked: true;
        subscriberId: string;
        apiKeysRevoked: number;
        alreadyBlocked: boolean;
    }, {
        blocked: true;
        subscriberId: string;
        apiKeysRevoked: number;
        alreadyBlocked: boolean;
    }, false>;
    "consumers.remove": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    }, {
        removed: true;
        subscriberId: string;
        subscriptionsRemoved: number;
        apiKeysRevoked: number;
    }, {
        removed: true;
        subscriberId: string;
        subscriptionsRemoved: number;
        apiKeysRevoked: number;
    }, false>;
    "consumers.migrateLatest": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    }, {
        migrated: true;
        subscriberId: string;
    } | {
        migrated: false;
        subscriberId: string;
        reason: "already_on_head" | "no_active_head";
    }, {
        migrated: true;
        subscriberId: string;
    } | {
        migrated: false;
        subscriberId: string;
        reason: "already_on_head" | "no_active_head";
    }, false>;
    "consumers.roles.assign": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    } & {
        userExternalId: string;
        roles: string[];
    }, {
        userExternalId: string;
        accountRole: "owner" | "admin" | "member";
        businessRoleKeys: string[];
    }, {
        userExternalId: string;
        accountRole: "owner" | "admin" | "member";
        businessRoleKeys: string[];
    }, false>;
    "consumers.rbac.enable": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    } & {
        defaultRoleKey?: string | null;
    }, {
        enabled: true;
        defaultRoleKey: string | null;
    }, {
        enabled: true;
        defaultRoleKey: string | null;
    }, false>;
    "consumers.role.list": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    }, {
        roles: import("../generated/schemas.js").components["schemas"]["ConsumerRbacRole"][];
    }, {
        roles: import("../generated/schemas.js").components["schemas"]["ConsumerRbacRole"][];
    }, false>;
    "consumers.role.create": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    } & {
        roleKey: string;
        name: string;
        permissions: string[];
    }, {
        roleKey: string;
        name: string;
        permissions: string[];
        kind: "ACCOUNT" | "CUSTOM";
        createdAt: string;
    }, {
        roleKey: string;
        name: string;
        permissions: string[];
        kind: "ACCOUNT" | "CUSTOM";
        createdAt: string;
    }, false>;
    "consumers.role.update": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    } & {
        roleKey: string;
    } & {
        name?: string;
        permissions?: string[];
    }, {
        roleKey: string;
        name: string;
        permissions: string[];
        kind: "ACCOUNT" | "CUSTOM";
        createdAt: string;
    }, {
        roleKey: string;
        name: string;
        permissions: string[];
        kind: "ACCOUNT" | "CUSTOM";
        createdAt: string;
    }, false>;
    "consumers.role.delete": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    } & {
        roleKey: string;
    }, void, void, false>;
    "consumers.apiKeys.list": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    }, {
        apiKeys: import("../generated/schemas.js").components["schemas"]["ConsumerApiKey"][];
    }, {
        apiKeys: import("../generated/schemas.js").components["schemas"]["ConsumerApiKey"][];
    }, false>;
    "consumers.balance.read": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    }, {
        subscriberId: string;
        balances: {
            unit: {
                key: string;
                kind: "money" | "credits";
                code: string;
                displayName: string;
            };
            available: string;
            granted: string;
            revoked: string;
            consumed: string;
            exhausted: boolean;
            source: "live" | "estimate";
            asOf: string;
            environment: string | null;
        }[];
    }, {
        subscriberId: string;
        balances: {
            unit: {
                key: string;
                kind: "money" | "credits";
                code: string;
                displayName: string;
            };
            available: string;
            granted: string;
            revoked: string;
            consumed: string;
            exhausted: boolean;
            source: "live" | "estimate";
            asOf: string;
            environment: string | null;
        }[];
    }, false>;
    "consumers.apiKeys.revoke": import("./define.js").OperationEntry<{
        businessId: string;
        subscriberId: string;
    } & {
        keyId: string;
    }, void, void, false>;
    "businesses.list": import("./define.js").OperationEntry<{
        limit?: number;
        offset?: number;
        query?: import("./define.js").ListQuery;
    } | undefined, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }[], {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }[], false>;
    "businesses.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        env?: string;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
        environments: import("../generated/schemas.js").components["schemas"]["BusinessEnvironment"][];
        launchRequirements: {
            obligation: "account.agreements_accepted" | "seller.details_complete";
            summary: string;
            missing: string[];
            fix: {
                label: string;
                url: string;
            };
        }[];
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
        environments: import("../generated/schemas.js").components["schemas"]["BusinessEnvironment"][];
        launchRequirements: {
            obligation: "account.agreements_accepted" | "seller.details_complete";
            summary: string;
            missing: string[];
            fix: {
                label: string;
                url: string;
            };
        }[];
    }, false>;
    "businesses.create": import("./define.js").OperationEntry<{
        name: string;
        description?: string;
        displayName?: string;
        docsEnabled?: boolean;
    }, {
        business: import("../generated/schemas.js").components["schemas"]["Business"];
        repo: {
            fullName: string;
            htmlUrl: string;
            cloneUrl: string;
        };
        agent: {
            instructions: string;
            agentsMdUrl: string;
        };
    }, {
        business: import("../generated/schemas.js").components["schemas"]["Business"];
        repo: {
            fullName: string;
            htmlUrl: string;
            cloneUrl: string;
        };
        agent: {
            instructions: string;
            agentsMdUrl: string;
        };
    }, false>;
    "businesses.routes.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        env?: string;
    }, {
        routes: import("../generated/schemas.js").components["schemas"]["BusinessRoute"][];
    }, {
        routes: import("../generated/schemas.js").components["schemas"]["BusinessRoute"][];
    }, false>;
    "businesses.contract.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        env?: string;
    }, {
        plans: import("../generated/schemas.js").components["schemas"]["ContractPlan"][];
        unreadablePlans?: {
            key: string;
            version: number;
        }[];
        meterKeys: string[];
        meterLabels: {
            [key: string]: import("../generated/schemas.js").components["schemas"]["UsageMeterLabel"];
        };
        metered: import("../generated/schemas.js").components["schemas"]["ContractRoute"][];
        unmetered: import("../generated/schemas.js").components["schemas"]["ContractRoute"][];
        unmeteredWrites: import("../generated/schemas.js").components["schemas"]["ContractRoute"][];
    }, {
        plans: import("../generated/schemas.js").components["schemas"]["ContractPlan"][];
        unreadablePlans?: {
            key: string;
            version: number;
        }[];
        meterKeys: string[];
        meterLabels: {
            [key: string]: import("../generated/schemas.js").components["schemas"]["UsageMeterLabel"];
        };
        metered: import("../generated/schemas.js").components["schemas"]["ContractRoute"][];
        unmetered: import("../generated/schemas.js").components["schemas"]["ContractRoute"][];
        unmeteredWrites: import("../generated/schemas.js").components["schemas"]["ContractRoute"][];
    }, false>;
    "businesses.config.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        env?: string;
    }, {
        businessId: string;
        environment: {
            name: string | null;
            production: boolean;
        };
        state: "accepted" | "none" | "unreadable";
        config: import("../generated/schemas.js").components["schemas"]["AcceptedBusinessContract"] | null;
        acceptedConfigVersion: string | null;
        acceptedConfigSource: ("UI" | "CLI" | "MCP" | "GITHUB" | "API" | "REPAIR" | "MIGRATION") | null;
        acceptedAt: string | null;
        repositorySyncStatus: ("PENDING" | "SYNCED" | "FAILED" | "SKIPPED") | null;
        commitSha: string | null;
    }, {
        businessId: string;
        environment: {
            name: string | null;
            production: boolean;
        };
        state: "accepted" | "none" | "unreadable";
        config: import("../generated/schemas.js").components["schemas"]["AcceptedBusinessContract"] | null;
        acceptedConfigVersion: string | null;
        acceptedConfigSource: ("UI" | "CLI" | "MCP" | "GITHUB" | "API" | "REPAIR" | "MIGRATION") | null;
        acceptedAt: string | null;
        repositorySyncStatus: ("PENDING" | "SYNCED" | "FAILED" | "SKIPPED") | null;
        commitSha: string | null;
    }, false>;
    "businesses.configAttempts.read": import("./define.js").OperationEntry<{
        businessId: string;
    }, {
        businessId: string;
        environment: {
            name: string | null;
            production: boolean;
        };
        attempts: import("../generated/schemas.js").components["schemas"]["BusinessConfigAttempt"][];
    }, {
        businessId: string;
        environment: {
            name: string | null;
            production: boolean;
        };
        attempts: import("../generated/schemas.js").components["schemas"]["BusinessConfigAttempt"][];
    }, false>;
    "businesses.subdomainAvailability.read": import("./define.js").OperationEntry<{
        subdomain: string;
    }, {
        subdomain: string;
        available: boolean;
        message?: string;
    }, {
        subdomain: string;
        available: boolean;
        message?: string;
    }, false>;
    "businesses.status": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        env?: string;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["DeploymentRun"][];
        applies: import("../generated/schemas.js").components["schemas"]["DeploymentApply"][];
        environmentId: string | null;
        business: {
            id: string;
            status: "DRAFT" | "ACTIVE";
            latestReleaseVersion: string | null;
        };
        live: boolean;
        scopedLive: boolean;
        serving: import("../generated/schemas.js").components["schemas"]["ServingState"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["DeploymentRun"][];
        applies: import("../generated/schemas.js").components["schemas"]["DeploymentApply"][];
        environmentId: string | null;
        business: {
            id: string;
            status: "DRAFT" | "ACTIVE";
            latestReleaseVersion: string | null;
        };
        live: boolean;
        scopedLive: boolean;
        serving: import("../generated/schemas.js").components["schemas"]["ServingState"];
    }, false>;
    "businesses.publish": import("./define.js").OperationEntry<{
        businessId: string;
    } & import("../types.js").PublishBusinessBody, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
        _release: import("../generated/schemas.js").components["schemas"]["PublishRelease"];
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
        _release: import("../generated/schemas.js").components["schemas"]["PublishRelease"];
    }, true>;
    "businesses.release": import("./define.js").OperationEntry<{
        businessId: string;
    } & import("../types.js").ReleaseBusinessBody, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
        _release: import("../generated/schemas.js").components["schemas"]["PublishRelease"];
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
        _release: import("../generated/schemas.js").components["schemas"]["PublishRelease"];
    }, true>;
    "businesses.compile": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        ir: unknown;
        env?: string;
        localHeadSha?: string | null;
        review?: {
            localHeadSha?: string | null;
            baseBranch?: string;
            headBranch?: string;
            headSha?: string;
            baseSha?: string;
            number?: number;
        };
        openApi?: {
            file: string;
            contentBase64: string;
            alsoPresent?: string[];
        };
    }, {
        success: boolean;
        environment: {
            name: string | null;
            production: boolean;
        };
        errors: import("../generated/schemas.js").components["schemas"]["BusinessDiagnostic"][];
        warnings: import("../generated/schemas.js").components["schemas"]["BusinessDiagnostic"][];
        notes?: import("../generated/schemas.js").components["schemas"]["BusinessDiagnostic"][];
        lifecyclePlan: {
            requiresSubscriptionMigration: boolean;
            actions: {
                domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                action: "no_op" | "migrate_at_renewal" | "migrate_immediately" | "replay" | "block";
                rationale: string;
            }[];
        } | null;
        economicChange: boolean;
        changes: {
            liveContract?: {
                behind: boolean;
                section: string;
            };
            review?: {
                comments?: string[];
                baseBranch: string;
                against: string;
                blocking: boolean;
                number?: number;
                headSha?: string;
            };
            riskLevel: "safe" | "non_blocking" | "economic_risk" | "blocking" | "unknown";
            hasChanges: boolean;
            apiCompatibility?: {
                file: "business/openapi.json" | "business/openapi.yaml" | "business/openapi.yml";
                rerun: string;
                findings: {
                    severity: "warning";
                    code: "response_field_removed" | "response_field_type_changed" | "response_field_optional";
                    method: "GET";
                    path: string;
                    field: string;
                    before: string;
                    after: string;
                    message: string;
                    fix: string;
                }[];
                omitted: number;
            };
            semanticChanges: {
                domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                kind: string;
                path: string;
                from: unknown;
                to: unknown;
                additive: boolean;
                rationale?: string;
            }[];
            markdown: string;
        } | null;
    }, {
        success: boolean;
        environment: {
            name: string | null;
            production: boolean;
        };
        errors: import("../generated/schemas.js").components["schemas"]["BusinessDiagnostic"][];
        warnings: import("../generated/schemas.js").components["schemas"]["BusinessDiagnostic"][];
        notes?: import("../generated/schemas.js").components["schemas"]["BusinessDiagnostic"][];
        lifecyclePlan: {
            requiresSubscriptionMigration: boolean;
            actions: {
                domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                action: "no_op" | "migrate_at_renewal" | "migrate_immediately" | "replay" | "block";
                rationale: string;
            }[];
        } | null;
        economicChange: boolean;
        changes: {
            liveContract?: {
                behind: boolean;
                section: string;
            };
            review?: {
                comments?: string[];
                baseBranch: string;
                against: string;
                blocking: boolean;
                number?: number;
                headSha?: string;
            };
            riskLevel: "safe" | "non_blocking" | "economic_risk" | "blocking" | "unknown";
            hasChanges: boolean;
            apiCompatibility?: {
                file: "business/openapi.json" | "business/openapi.yaml" | "business/openapi.yml";
                rerun: string;
                findings: {
                    severity: "warning";
                    code: "response_field_removed" | "response_field_type_changed" | "response_field_optional";
                    method: "GET";
                    path: string;
                    field: string;
                    before: string;
                    after: string;
                    message: string;
                    fix: string;
                }[];
                omitted: number;
            };
            semanticChanges: {
                domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                kind: string;
                path: string;
                from: unknown;
                to: unknown;
                additive: boolean;
                rationale?: string;
            }[];
            markdown: string;
        } | null;
    }, false>;
    "businesses.docs.validate": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        env?: string;
    } & {
        files: readonly import("./businesses.js").DocsValidateFile[];
    }, {
        issues: import("../generated/schemas.js").components["schemas"]["DocsCheckIssue"][];
    }, {
        issues: import("../generated/schemas.js").components["schemas"]["DocsCheckIssue"][];
    }, false>;
    "businesses.brand.update": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        env?: string;
    } & {
        body: import("../types.js").BusinessUpdateInput;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "businesses.brand.uploadAsset": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        kind: "icon" | "logo";
        body: Uint8Array;
        contentType: string;
    }, import("../types.js").BrandAssetUploadResult, import("../types.js").BrandAssetUploadResult, false>;
    "businesses.brand.deleteAsset": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        kind: "icon" | "logo";
    }, void, void, false>;
    "businesses.previewEnv.set": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        env?: string;
    } & {
        body: import("../types.js").BusinessUpdateInput;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "businesses.releaseTag.set": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        env?: string;
    } & {
        body: import("../types.js").BusinessUpdateInput;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "businesses.automatedReleases.set": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        env?: string;
    } & {
        body: import("../types.js").BusinessUpdateInput;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "businesses.docs.enable": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        env?: string;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "businesses.docs.disable": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        env?: string;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "businesses.cors.update": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        env?: string;
    } & {
        body: import("../types.js").BusinessUpdateInput;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        organizationId: string | null;
        name: string;
        displayName: string | null;
        description: string | null;
        status: "DRAFT" | "ACTIVE";
        visibility: "PUBLIC" | "PRIVATE";
        runtimeHostname: string | null;
        portalHostname: string | null;
        iconUrl: string | null;
        logoUrl: string | null;
        keyPrefix: string | null;
        allowedOrigins: string[];
        docsEnabled: boolean;
        listedOnOrganizationPage: boolean;
        rbacEnabled: boolean;
        meters: import("../generated/schemas.js").components["schemas"]["BusinessMeter"][];
        plans: import("../generated/schemas.js").components["schemas"]["BusinessPlan"][];
        unreadablePlans?: import("../generated/schemas.js").components["schemas"]["BusinessUnreadablePlan"][];
        rateLimitConfig: import("../generated/schemas.js").components["schemas"]["BusinessRateLimit"] | null;
        publishedRevisionId: string | null;
        latestRevisionId: string | null;
        latestRevisionNumber: number | null;
        latestReleaseVersion: string | null;
        gitRepoFullName: string | null;
        envBranchPrefix: string | null;
        previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
        releaseTagPrefix: string;
        allowAutomatedGithubReleases: boolean;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "businesses.rbac.subjects.read": import("./define.js").OperationEntry<{
        businessId: string;
    }, {
        subjects: import("../generated/schemas.js").components["schemas"]["CustomPermissionSubject"][];
    }, {
        subjects: import("../generated/schemas.js").components["schemas"]["CustomPermissionSubject"][];
    }, false>;
    "gitConnections.read": import("./define.js").OperationEntry<void, {
        connected: false;
    } | {
        connected: true;
        accountLogin: string;
    }, {
        connected: false;
    } | {
        connected: true;
        accountLogin: string;
    }, false>;
    "billing.stripe.readOrganization": import("./define.js").OperationEntry<void, {
        connected: boolean;
    }, {
        connected: boolean;
    }, false>;
    "billing.stripe.read": import("./define.js").OperationEntry<{
        businessId: string;
    }, {
        connected: boolean;
        reconnectRequired?: true;
        source: "organization";
        chargesEnabled: boolean;
        cardPaymentsEnabled: boolean;
    }, {
        connected: boolean;
        reconnectRequired?: true;
        source: "organization";
        chargesEnabled: boolean;
        cardPaymentsEnabled: boolean;
    }, false>;
    "billing.taxSettings.read": import("./define.js").OperationEntry<{
        businessId: string;
    }, {
        status: "active" | "pending";
        defaults: {
            taxBehavior: ("exclusive" | "inclusive" | "inferred_by_currency") | null;
            taxCode: string | null;
        };
        headOffice: {
            address: import("../generated/schemas.js").components["schemas"]["TaxAddress"];
        } | null;
        missingFields: string[];
    }, {
        status: "active" | "pending";
        defaults: {
            taxBehavior: ("exclusive" | "inclusive" | "inferred_by_currency") | null;
            taxCode: string | null;
        };
        headOffice: {
            address: import("../generated/schemas.js").components["schemas"]["TaxAddress"];
        } | null;
        missingFields: string[];
    }, false>;
    "billing.taxSettings.update": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        body: import("./define.js").RequestBody;
    }, {
        status: "active" | "pending";
        defaults: {
            taxBehavior: ("exclusive" | "inclusive" | "inferred_by_currency") | null;
            taxCode: string | null;
        };
        headOffice: {
            address: import("../generated/schemas.js").components["schemas"]["TaxAddress"];
        } | null;
        missingFields: string[];
    }, {
        status: "active" | "pending";
        defaults: {
            taxBehavior: ("exclusive" | "inclusive" | "inferred_by_currency") | null;
            taxCode: string | null;
        };
        headOffice: {
            address: import("../generated/schemas.js").components["schemas"]["TaxAddress"];
        } | null;
        missingFields: string[];
    }, false>;
    "backends.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        environmentId?: string;
        limit?: number;
        offset?: number;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["Backend"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        scope: "all" | "production" | "environment";
        environmentId: string | null;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["Backend"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        scope: "all" | "production" | "environment";
        environmentId: string | null;
    }, false>;
    "backends.create": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        name: string;
        slug?: string;
        scope?: string;
        environmentId?: string | null;
        transportMode?: "direct" | "tunnel";
        runner?: "embedded" | "sidecar" | null;
        runtime?: string | null;
        originUrl?: string | null;
        originTemplate?: string | null;
        isDefault?: boolean;
    }, {
        id: string;
        businessId: string;
        scope: string;
        environmentId: string | null;
        name: string;
        slug: string;
        transportMode: "direct" | "tunnel";
        runner: ("embedded" | "sidecar") | null;
        runtime: string | null;
        originUrl: string | null;
        originTemplate: string | null;
        isDefault: boolean;
        status: "registered" | "building" | "deployed" | "tunnel_connected" | "healthy" | "unhealthy" | "verification_failed" | "provision_failed" | "disabled";
        lastSeenAt: string | null;
        createdAt: string;
        updated?: true;
        webhookReceiver?: "created" | "kept" | "skipped_at_limit" | "none";
    }, {
        action: "create" | "update";
        backend: {
            businessId: string;
            scope: string;
            environmentId: string | null;
            name: string;
            slug: string;
            transportMode: "direct" | "tunnel";
            runner: ("embedded" | "sidecar") | null;
            runtime: string | null;
            originUrl: string | null;
            originTemplate: string | null;
            isDefault: boolean;
        };
    }, true>;
    "backends.bind": import("./define.js").OperationEntry<{
        businessId: string;
    } & ({
        backend: string;
        scope?: string;
        environmentId?: string | null;
    } & ({
        originUrl: string;
        originTemplate?: never;
    } | {
        originTemplate: string;
        originUrl?: never;
    })), {
        id: string;
        businessId: string;
        scope: string;
        environmentId: string | null;
        name: string;
        slug: string;
        transportMode: "direct" | "tunnel";
        runner: ("embedded" | "sidecar") | null;
        runtime: string | null;
        originUrl: string | null;
        originTemplate: string | null;
        isDefault: boolean;
        status: "registered" | "building" | "deployed" | "tunnel_connected" | "healthy" | "unhealthy" | "verification_failed" | "provision_failed" | "disabled";
        lastSeenAt: string | null;
        createdAt: string;
        webhookReceiver?: "created" | "kept" | "skipped_at_limit" | "none";
    }, {
        id: string;
        businessId: string;
        scope: string;
        environmentId: string | null;
        name: string;
        slug: string;
        transportMode: "direct" | "tunnel";
        runner: ("embedded" | "sidecar") | null;
        runtime: string | null;
        originUrl: string | null;
        originTemplate: string | null;
        isDefault: boolean;
        status: "registered" | "building" | "deployed" | "tunnel_connected" | "healthy" | "unhealthy" | "verification_failed" | "provision_failed" | "disabled";
        lastSeenAt: string | null;
        createdAt: string;
    }, true>;
    "backends.delete": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        backendId: string;
    }, {
        id: string;
        deleted: true;
    }, {
        id: string;
        deleted: true;
    }, false>;
    "secretKeys.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        environmentId?: string;
        limit?: number;
        offset?: number;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["SecretKey"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        scope: "all" | "production" | "environment";
        environmentId: string | null;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["SecretKey"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        scope: "all" | "production" | "environment";
        environmentId: string | null;
    }, false>;
    "secretKeys.mint": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        scope?: string;
        environmentId?: string | null;
        backendId?: string | null;
        kind?: "live" | "test";
        operations?: string[];
        allowedMeters?: string[];
        allowedRoutes?: string[];
    }, {
        id: string;
        businessId: string;
        scope: string;
        environmentId: string | null;
        backendId: string | null;
        isDefault: boolean;
        kind: "live" | "test";
        lastFour: string;
        operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report")[];
        allowedMeters: string[];
        allowedRoutes: string[];
        status: "active" | "revoked";
        rotatedFromId: string | null;
        createdAt: string;
        revokedAt: string | null;
        lastUsedAt: string | null;
        envVar: "FS_SECRET_KEY";
        token: string;
    }, {
        id: string;
        businessId: string;
        scope: string;
        environmentId: string | null;
        backendId: string | null;
        isDefault: boolean;
        kind: "live" | "test";
        lastFour: string;
        operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report")[];
        allowedMeters: string[];
        allowedRoutes: string[];
        status: "active" | "revoked";
        rotatedFromId: string | null;
        createdAt: string;
        revokedAt: string | null;
        lastUsedAt: string | null;
        envVar: "FS_SECRET_KEY";
        token: string;
    }, false>;
    "secretKeys.rotate": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        tokenId: string;
    }, {
        id: string;
        businessId: string;
        scope: string;
        environmentId: string | null;
        backendId: string | null;
        isDefault: boolean;
        kind: "live" | "test";
        lastFour: string;
        operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report")[];
        allowedMeters: string[];
        allowedRoutes: string[];
        status: "active" | "revoked";
        rotatedFromId: string | null;
        createdAt: string;
        revokedAt: string | null;
        lastUsedAt: string | null;
        envVar: "FS_SECRET_KEY";
        token: string;
    }, {
        id: string;
        businessId: string;
        scope: string;
        environmentId: string | null;
        backendId: string | null;
        isDefault: boolean;
        kind: "live" | "test";
        lastFour: string;
        operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report")[];
        allowedMeters: string[];
        allowedRoutes: string[];
        status: "active" | "revoked";
        rotatedFromId: string | null;
        createdAt: string;
        revokedAt: string | null;
        lastUsedAt: string | null;
        envVar: "FS_SECRET_KEY";
        token: string;
    }, false>;
    "secretKeys.revoke": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        tokenId: string;
    }, {
        id: string;
        businessId: string;
        scope: string;
        environmentId: string | null;
        backendId: string | null;
        isDefault: boolean;
        kind: "live" | "test";
        lastFour: string;
        operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report")[];
        allowedMeters: string[];
        allowedRoutes: string[];
        status: "active" | "revoked";
        rotatedFromId: string | null;
        createdAt: string;
        revokedAt: string | null;
        lastUsedAt: string | null;
    }, {
        id: string;
        businessId: string;
        scope: string;
        environmentId: string | null;
        backendId: string | null;
        isDefault: boolean;
        kind: "live" | "test";
        lastFour: string;
        operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report")[];
        allowedMeters: string[];
        allowedRoutes: string[];
        status: "active" | "revoked";
        rotatedFromId: string | null;
        createdAt: string;
        revokedAt: string | null;
        lastUsedAt: string | null;
    }, false>;
    "account.erasure.read": import("./define.js").OperationEntry<void, {
        id: string;
        subjectKind: "builder_account";
        subjectUserId: string;
        requestedBy: "self" | "provider_event";
        status: "pending" | "failed" | "running" | "refused" | "completed";
        stepsCompleted: string[];
        code: string | null;
        createdAt: string;
        updatedAt: string;
        completedAt: string | null;
    } | null, {
        id: string;
        subjectKind: "builder_account";
        subjectUserId: string;
        requestedBy: "self" | "provider_event";
        status: "pending" | "failed" | "running" | "refused" | "completed";
        stepsCompleted: string[];
        code: string | null;
        createdAt: string;
        updatedAt: string;
        completedAt: string | null;
    } | null, false>;
    "personalData.export": import("./define.js").OperationEntry<void, {
        formatVersion: 1;
        generatedAt: string;
        profile: {
            id: string;
            primaryEmail: string | null;
            displayName: string;
            createdAt: string;
            lastSeenAt: string | null;
        };
        organizations: {
            organization: {
                id: string;
                name: string;
                slug: string;
                deletedAt: string | null;
            };
            role: {
                key: string;
                name: string;
            };
            createdAt: string;
        }[];
        legalAcceptances: {
            document: string;
            version: string;
            acceptedAt: string;
            source: string;
        }[];
        notificationPreferences: {
            businessId: string | null;
            recipientOrganizationId: string | null;
            emailOptOut: boolean;
            categoryOptOuts: Record<string, boolean> | null;
        }[];
        credentials: {
            apps: {
                id: string;
                name: string;
                clientKind: string;
                scopes: string[];
                organizationId: string;
                createdAt: string;
                lastUsedAt: string | null;
                revokedAt: string | null;
            }[];
            api: {
                id: string;
                name: string;
                organizationId: string;
                grantedPermissions: string[];
                businessScopeMode: string;
                createdAt: string;
                lastUsedAt: string | null;
                revokedAt: string | null;
            }[];
        };
        accessRequests: {
            organizationId: string;
            permission: string;
            note: string | null;
            status: string;
            createdAt: string;
            resolvedAt: string | null;
        }[];
        recentAudit: {
            limit: number;
            hasMore: boolean;
            entries: {
                id: string;
                action: string;
                createdAt: string;
            }[];
        };
    }, {
        formatVersion: 1;
        generatedAt: string;
        profile: {
            id: string;
            primaryEmail: string | null;
            displayName: string;
            createdAt: string;
            lastSeenAt: string | null;
        };
        organizations: {
            organization: {
                id: string;
                name: string;
                slug: string;
                deletedAt: string | null;
            };
            role: {
                key: string;
                name: string;
            };
            createdAt: string;
        }[];
        legalAcceptances: {
            document: string;
            version: string;
            acceptedAt: string;
            source: string;
        }[];
        notificationPreferences: {
            businessId: string | null;
            recipientOrganizationId: string | null;
            emailOptOut: boolean;
            categoryOptOuts: Record<string, boolean> | null;
        }[];
        credentials: {
            apps: {
                id: string;
                name: string;
                clientKind: string;
                scopes: string[];
                organizationId: string;
                createdAt: string;
                lastUsedAt: string | null;
                revokedAt: string | null;
            }[];
            api: {
                id: string;
                name: string;
                organizationId: string;
                grantedPermissions: string[];
                businessScopeMode: string;
                createdAt: string;
                lastUsedAt: string | null;
                revokedAt: string | null;
            }[];
        };
        accessRequests: {
            organizationId: string;
            permission: string;
            note: string | null;
            status: string;
            createdAt: string;
            resolvedAt: string | null;
        }[];
        recentAudit: {
            limit: number;
            hasMore: boolean;
            entries: {
                id: string;
                action: string;
                createdAt: string;
            }[];
        };
    }, false>;
    "platform.legal.read": import("./define.js").OperationEntry<void, {
        accepted: ("terms" | "privacy" | "acceptable-use" | "builder-agreement")[];
        outstanding: ("terms" | "privacy" | "acceptable-use" | "builder-agreement")[];
        requiredVersions: {
            terms: string;
            privacy: string;
            "acceptable-use": string;
            "builder-agreement": string;
        };
        upcoming: {
            document: "terms" | "privacy" | "acceptable-use" | "builder-agreement";
            version: string;
            effectiveOn: string;
            changeClass: "routine" | "material";
            summary: string;
            accepted: boolean;
        }[];
        dashboardUrl: string;
    }, {
        accepted: ("terms" | "privacy" | "acceptable-use" | "builder-agreement")[];
        outstanding: ("terms" | "privacy" | "acceptable-use" | "builder-agreement")[];
        requiredVersions: {
            terms: string;
            privacy: string;
            "acceptable-use": string;
            "builder-agreement": string;
        };
        upcoming: {
            document: "terms" | "privacy" | "acceptable-use" | "builder-agreement";
            version: string;
            effectiveOn: string;
            changeClass: "routine" | "material";
            summary: string;
            accepted: boolean;
        }[];
        dashboardUrl: string;
    }, false>;
    "auth.context.read": import("./define.js").OperationEntry<void, import("../types.js").CallerContext, import("../types.js").CallerContext, false>;
    "auth.context.issue": import("./define.js").OperationEntry<{
        businessId: string;
        externalOrgId: string;
        actorId: string;
        ttlSeconds?: number;
    }, {
        token: string;
        expiresAt: string;
    }, {
        token: string;
        expiresAt: string;
    }, false>;
    "auth.listOrganizations": import("./define.js").OperationEntry<void, {
        userId: string;
        organizations: import("../generated/schemas.js").components["schemas"]["CliOrganizationSummary"][];
    }, {
        userId: string;
        organizations: import("../generated/schemas.js").components["schemas"]["CliOrganizationSummary"][];
    }, false>;
    "auth.selectedOrganization": import("./define.js").OperationEntry<void, string | undefined, string | undefined, false>;
    "auditLogs.read": import("./define.js").OperationEntry<{
        organizationId: string;
        action?: string;
        actorUserId?: string;
        decision?: string;
        from?: string;
        to?: string;
        limit?: number;
    } & {
        cursor?: string;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["AuditLogEntry"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["AuditLogEntry"][];
        nextCursor: string | null;
    }, false>;
    "auditLogs.business.read": import("./define.js").OperationEntry<{
        organizationId: string;
        action?: string;
        actorUserId?: string;
        decision?: string;
        from?: string;
        to?: string;
        limit?: number;
    } & {
        businessId: string;
    } & {
        cursor?: string;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["AuditLogEntry"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["AuditLogEntry"][];
        nextCursor: string | null;
    }, false>;
    "auditLogs.export": import("./define.js").OperationEntry<{
        organizationId: string;
        action?: string;
        actorUserId?: string;
        decision?: string;
        from?: string;
        to?: string;
        limit?: number;
    }, string, string, false>;
    "auditLogs.business.export": import("./define.js").OperationEntry<{
        organizationId: string;
        action?: string;
        actorUserId?: string;
        decision?: string;
        from?: string;
        to?: string;
        limit?: number;
    } & {
        businessId: string;
    }, string, string, false>;
    "notifications.preferences.read": import("./define.js").OperationEntry<{
        businessId: string;
    }, {
        master: boolean;
        categories: {
            billing?: boolean;
            usage?: boolean;
            access?: boolean;
            product?: boolean;
            marketing?: boolean;
            deployments?: boolean;
            team?: boolean;
            security?: boolean;
        };
    }, {
        master: boolean;
        categories: {
            billing?: boolean;
            usage?: boolean;
            access?: boolean;
            product?: boolean;
            marketing?: boolean;
            deployments?: boolean;
            team?: boolean;
            security?: boolean;
        };
    }, false>;
    "notifications.preferences.update": import("./define.js").OperationEntry<{
        businessId: string;
        master?: boolean;
        categories?: import("../types.js").NotificationPreferences["categories"];
    }, {
        master: boolean;
        categories: {
            billing?: boolean;
            usage?: boolean;
            access?: boolean;
            product?: boolean;
            marketing?: boolean;
            deployments?: boolean;
            team?: boolean;
            security?: boolean;
        };
    }, {
        master: boolean;
        categories: {
            billing?: boolean;
            usage?: boolean;
            access?: boolean;
            product?: boolean;
            marketing?: boolean;
            deployments?: boolean;
            team?: boolean;
            security?: boolean;
        };
    }, false>;
    "applyTimeline.list": import("./define.js").OperationEntry<{
        businessId: string;
        env?: string;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["ApplyTimelineEntry"][];
        environmentId: string | null;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["ApplyTimelineEntry"][];
        environmentId: string | null;
    }, false>;
    "applyTimeline.read": import("./define.js").OperationEntry<{
        businessId: string;
        env?: string;
    } & {
        selector: string;
    }, {
        id: string;
        source: "github_pr" | "github_push" | "github_release";
        status: "pending" | "running" | "passed" | "failed" | "applied" | "deferred" | "stale";
        branch: string;
        baseBranch: string | null;
        defaultBranch: string | null;
        commitSha: string;
        repoFullName: string;
        prNumber: number | null;
        releaseTag: string | null;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
        semanticDiff: {
            diffSummary: {
                hasChanges: boolean;
                productFieldChanges: number;
                gatewayFieldChanges: number;
                billingFieldChanges: number;
                plansAdded: number;
                plansRemoved: number;
                plansModified: number;
                pricingPoliciesChanged: number;
                economicChange: boolean;
            } | null;
            semanticChanges: {
                domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                kind: string;
                path: string;
                from: unknown;
                to: unknown;
                additive: boolean;
                rationale?: string;
            }[] | null;
            riskSummary: {
                level: "safe" | "non_blocking" | "economic_risk" | "blocking";
                byDomain: {
                    economic_contract: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    entitlement_surface: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    operational_policy: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    compatibility_lifecycle: "safe" | "non_blocking" | "economic_risk" | "blocking";
                };
                blockingReasons: string[];
            } | null;
            lifecyclePlan: {
                requiresSubscriptionMigration: boolean;
                actions: {
                    domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                    action: "no_op" | "migrate_at_renewal" | "migrate_immediately" | "replay" | "block";
                    rationale: string;
                }[];
            } | null;
        };
        checks: {
            name: string;
            status: "pending" | "running" | "passed" | "failed" | "skipped";
            summary: string | null;
        }[];
        apply: {
            id: string;
            overallStatus: "pending" | "running" | "succeeded" | "failed" | "skipped";
            phases: {
                build: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                compile: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                accept: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                publish: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                billing: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                } | null;
            };
        } | null;
        existingSubscribers?: {
            planKey: string;
            fromCompiledPlanId: string;
            toCompiledPlanId: string;
            timing: "aliased" | "immediate" | "period_end";
            cohorts: number;
            reasons: string[];
        }[];
    }, {
        id: string;
        source: "github_pr" | "github_push" | "github_release";
        status: "pending" | "running" | "passed" | "failed" | "applied" | "deferred" | "stale";
        branch: string;
        baseBranch: string | null;
        defaultBranch: string | null;
        commitSha: string;
        repoFullName: string;
        prNumber: number | null;
        releaseTag: string | null;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
        semanticDiff: {
            diffSummary: {
                hasChanges: boolean;
                productFieldChanges: number;
                gatewayFieldChanges: number;
                billingFieldChanges: number;
                plansAdded: number;
                plansRemoved: number;
                plansModified: number;
                pricingPoliciesChanged: number;
                economicChange: boolean;
            } | null;
            semanticChanges: {
                domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                kind: string;
                path: string;
                from: unknown;
                to: unknown;
                additive: boolean;
                rationale?: string;
            }[] | null;
            riskSummary: {
                level: "safe" | "non_blocking" | "economic_risk" | "blocking";
                byDomain: {
                    economic_contract: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    entitlement_surface: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    operational_policy: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    compatibility_lifecycle: "safe" | "non_blocking" | "economic_risk" | "blocking";
                };
                blockingReasons: string[];
            } | null;
            lifecyclePlan: {
                requiresSubscriptionMigration: boolean;
                actions: {
                    domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                    action: "no_op" | "migrate_at_renewal" | "migrate_immediately" | "replay" | "block";
                    rationale: string;
                }[];
            } | null;
        };
        checks: {
            name: string;
            status: "pending" | "running" | "passed" | "failed" | "skipped";
            summary: string | null;
        }[];
        apply: {
            id: string;
            overallStatus: "pending" | "running" | "succeeded" | "failed" | "skipped";
            phases: {
                build: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                compile: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                accept: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                publish: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                billing: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                } | null;
            };
        } | null;
        existingSubscribers?: {
            planKey: string;
            fromCompiledPlanId: string;
            toCompiledPlanId: string;
            timing: "aliased" | "immediate" | "period_end";
            cohorts: number;
            reasons: string[];
        }[];
    }, false>;
    "analytics.fields": import("./define.js").OperationEntry<{
        businessId: string;
    }, {
        fields: {
            name: string;
            kind: "measure" | "property" | "event" | "event_property";
            type: "number" | "text" | "event";
            source: "declared" | "sent";
            meter: string | null;
            event: string | null;
            reports: number;
            distinct_values: number | null;
            last_seen: string | null;
            example: string;
        }[];
        range: {
            from: string;
            to: string;
        };
        as_of: string;
        truncated: boolean;
        notes: string[];
    }, {
        fields: {
            name: string;
            kind: "measure" | "property" | "event" | "event_property";
            type: "number" | "text" | "event";
            source: "declared" | "sent";
            meter: string | null;
            event: string | null;
            reports: number;
            distinct_values: number | null;
            last_seen: string | null;
            example: string;
        }[];
        range: {
            from: string;
            to: string;
        };
        as_of: string;
        truncated: boolean;
        notes: string[];
    }, false>;
    "analytics.catalog": import("./define.js").OperationEntry<import("./analytics-catalog.js").AnalyticsCatalogInput, {
        entries: ({
            kind: "metric" | "dimension" | "table" | "activity";
            name: string;
            availability: "locked";
            missing_permissions: ("account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
        } | {
            kind: "metric" | "dimension" | "table" | "activity";
            name: string;
            summary?: string;
            notes?: string[];
            availability: string;
        })[];
        notes: string[];
        as_of: string;
        range: {
            from: string;
            to: string;
        };
        retired_count: number;
    }, {
        entries: ({
            kind: "metric" | "dimension" | "table" | "activity";
            name: string;
            availability: "locked";
            missing_permissions: ("account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
        } | {
            kind: "metric" | "dimension" | "table" | "activity";
            name: string;
            summary?: string;
            notes?: string[];
            availability: string;
        })[];
        notes: string[];
        as_of: string;
        range: {
            from: string;
            to: string;
        };
        retired_count: number;
    }, false>;
    "analytics.catalogEntry": import("./define.js").OperationEntry<import("./analytics-catalog.js").AnalyticsCatalogInput & {
        kind: import("./analytics-catalog.js").CatalogKind;
        name: string;
    }, {
        kind: "metric" | "dimension" | "table" | "activity";
        name: string;
        availability: "locked";
        missing_permissions: ("account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "metric";
        unit: string;
        aggregation: string;
        additivity: "additive" | "semi_additive" | "non_additive";
        grains: ("hour" | "day" | "week" | "month" | "none")[];
        max_range_days: {
            [key: string]: number;
        };
        allowed_dimensions: string[];
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "dimension";
        quasiIdentifier: boolean;
        values: {
            value: string | number;
            name: string;
            measures?: string[];
            available_since_release_id: string | null;
            retired_after_release_id: string | null;
            availability: string;
        }[];
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "table";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            queryable: boolean;
            redacted?: boolean;
            description: string;
        }[];
        retention: {
            kind: "days" | "months" | "business_lifetime" | "forever";
            value?: number;
        };
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "activity";
        category: string;
        object_type: string;
        summary_template: string;
        example_payload: {
            [key: string]: unknown;
        };
    }, {
        kind: "metric" | "dimension" | "table" | "activity";
        name: string;
        availability: "locked";
        missing_permissions: ("account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "metric";
        unit: string;
        aggregation: string;
        additivity: "additive" | "semi_additive" | "non_additive";
        grains: ("hour" | "day" | "week" | "month" | "none")[];
        max_range_days: {
            [key: string]: number;
        };
        allowed_dimensions: string[];
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "dimension";
        quasiIdentifier: boolean;
        values: {
            value: string | number;
            name: string;
            measures?: string[];
            available_since_release_id: string | null;
            retired_after_release_id: string | null;
            availability: string;
        }[];
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "table";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            queryable: boolean;
            redacted?: boolean;
            description: string;
        }[];
        retention: {
            kind: "days" | "months" | "business_lifetime" | "forever";
            value?: number;
        };
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "activity";
        category: string;
        object_type: string;
        summary_template: string;
        example_payload: {
            [key: string]: unknown;
        };
    }, false>;
    "activity.list": import("./define.js").OperationEntry<{
        businessId: string;
        query?: import("./activity.js").ActivityListQuery;
    }, {
        rows: ({
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        } | {
            kind: "request_summary";
            day: string;
            requests: number;
            source: "requests";
        })[];
        next: string | null;
        sources: {
            source: "current" | "archive" | "requests";
            as_of: string;
            complete_through: string | null;
        }[];
        notes: {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        }[];
    }, {
        rows: ({
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        } | {
            kind: "request_summary";
            day: string;
            requests: number;
            source: "requests";
        })[];
        next: string | null;
        sources: {
            source: "current" | "archive" | "requests";
            as_of: string;
            complete_through: string | null;
        }[];
        notes: {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        }[];
    }, false>;
    "activity.retrieve": import("./define.js").OperationEntry<{
        businessId: string;
        activityId: string;
        diff?: boolean;
        environment?: string;
    }, {
        activity: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        };
        sources: {
            source: "current" | "archive" | "requests";
            as_of: string;
            complete_through: string | null;
        }[];
        notes: {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        }[];
    }, {
        activity: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        };
        sources: {
            source: "current" | "archive" | "requests";
            as_of: string;
            complete_through: string | null;
        }[];
        notes: {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        }[];
    }, false>;
    "activity.trace": import("./define.js").OperationEntry<{
        businessId: string;
        activityId: string;
        environment?: string;
    }, {
        attribution: {
            status: "unavailable";
            reason: "Outcome attribution is not available yet.";
        };
        root: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        };
        nodes: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        }[];
        links: {
            parent: string;
            child: string;
            relationship: "causation";
        }[];
        sources: {
            source: "current" | "archive" | "requests";
            as_of: string;
            complete_through: string | null;
        }[];
        notes: {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        }[];
    }, {
        attribution: {
            status: "unavailable";
            reason: "Outcome attribution is not available yet.";
        };
        root: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        };
        nodes: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        }[];
        links: {
            parent: string;
            child: string;
            relationship: "causation";
        }[];
        sources: {
            source: "current" | "archive" | "requests";
            as_of: string;
            complete_through: string | null;
        }[];
        notes: {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        }[];
    }, false>;
    "analytics.requests": import("./define.js").OperationEntry<{
        businessId: string;
        query: import("./analytics-query.js").AnalyticsRequestsInput;
    }, {
        kind: "request_rows";
        rows: {
            occurred_at?: string | null;
            request_id?: string | null;
            route_key?: string | null;
            status_code?: number | null;
            status_class?: string | null;
            decision?: ("allow" | "deny") | null;
            deny_reason?: string | null;
            latency_ms?: number | null;
            upstream_ms?: number | null;
            gateway_ms?: number | null;
            plan_key?: string | null;
            caller?: string | null;
        }[];
        next_cursor: string | null;
        as_of: string;
        complete_through: string | null;
        scannedBytes: number;
        notes: {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        }[];
    }, {
        kind: "request_rows";
        rows: {
            occurred_at?: string | null;
            request_id?: string | null;
            route_key?: string | null;
            status_code?: number | null;
            status_class?: string | null;
            decision?: ("allow" | "deny") | null;
            deny_reason?: string | null;
            latency_ms?: number | null;
            upstream_ms?: number | null;
            gateway_ms?: number | null;
            plan_key?: string | null;
            caller?: string | null;
        }[];
        next_cursor: string | null;
        as_of: string;
        complete_through: string | null;
        scannedBytes: number;
        notes: {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        }[];
    }, false>;
    "analytics.funnel": import("./define.js").OperationEntry<{
        businessId: string;
        query: import("./analytics-query.js").AnalyticsFunnelInput;
    }, {
        query_id: string;
        scannedBytes: number;
        as_of: string;
        complete_through: {
            [key: string]: string;
        };
        tz: string;
        range: {
            from: string;
            to: string;
        };
        grain: "hour" | "day" | "week" | "month" | "none";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            unit: string;
        }[];
        rows: (string | number | boolean | null)[][];
        suppressed?: boolean[][];
        rolled_up?: string[][];
        truncated: boolean;
        next: string | null;
        notes: (string | {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        })[];
        detections?: {
            metric: string;
            group: {
                [key: string]: string | number | boolean | null;
            };
            at: string;
            before: number;
            after: number;
            confidence: number;
        }[];
    }, {
        query_id: string;
        scannedBytes: number;
        as_of: string;
        complete_through: {
            [key: string]: string;
        };
        tz: string;
        range: {
            from: string;
            to: string;
        };
        grain: "hour" | "day" | "week" | "month" | "none";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            unit: string;
        }[];
        rows: (string | number | boolean | null)[][];
        suppressed?: boolean[][];
        rolled_up?: string[][];
        truncated: boolean;
        next: string | null;
        notes: (string | {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        })[];
        detections?: {
            metric: string;
            group: {
                [key: string]: string | number | boolean | null;
            };
            at: string;
            before: number;
            after: number;
            confidence: number;
        }[];
    }, false>;
    "analytics.cohorts": import("./define.js").OperationEntry<{
        businessId: string;
        query: import("./analytics-query.js").AnalyticsCohortInput;
    }, {
        query_id: string;
        scannedBytes: number;
        as_of: string;
        complete_through: {
            [key: string]: string;
        };
        tz: string;
        range: {
            from: string;
            to: string;
        };
        grain: "hour" | "day" | "week" | "month" | "none";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            unit: string;
        }[];
        rows: (string | number | boolean | null)[][];
        suppressed?: boolean[][];
        rolled_up?: string[][];
        truncated: boolean;
        next: string | null;
        notes: (string | {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        })[];
        detections?: {
            metric: string;
            group: {
                [key: string]: string | number | boolean | null;
            };
            at: string;
            before: number;
            after: number;
            confidence: number;
        }[];
    }, {
        query_id: string;
        scannedBytes: number;
        as_of: string;
        complete_through: {
            [key: string]: string;
        };
        tz: string;
        range: {
            from: string;
            to: string;
        };
        grain: "hour" | "day" | "week" | "month" | "none";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            unit: string;
        }[];
        rows: (string | number | boolean | null)[][];
        suppressed?: boolean[][];
        rolled_up?: string[][];
        truncated: boolean;
        next: string | null;
        notes: (string | {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        })[];
        detections?: {
            metric: string;
            group: {
                [key: string]: string | number | boolean | null;
            };
            at: string;
            before: number;
            after: number;
            confidence: number;
        }[];
    }, false>;
    "analytics.query": import("./define.js").OperationEntry<{
        businessId: string;
        query: import("./analytics-query.js").AnalyticsQueryV2Input;
    }, {
        query_id: string;
        scannedBytes: number;
        as_of: string;
        complete_through: {
            [key: string]: string;
        };
        tz: string;
        range: {
            from: string;
            to: string;
        };
        grain: "hour" | "day" | "week" | "month" | "none";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            unit: string;
        }[];
        rows: (string | number | boolean | null)[][];
        suppressed?: boolean[][];
        rolled_up?: string[][];
        truncated: boolean;
        next: string | null;
        notes: (string | {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        })[];
        detections?: {
            metric: string;
            group: {
                [key: string]: string | number | boolean | null;
            };
            at: string;
            before: number;
            after: number;
            confidence: number;
        }[];
    }, {
        query_id: string;
        scannedBytes: number;
        as_of: string;
        complete_through: {
            [key: string]: string;
        };
        tz: string;
        range: {
            from: string;
            to: string;
        };
        grain: "hour" | "day" | "week" | "month" | "none";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            unit: string;
        }[];
        rows: (string | number | boolean | null)[][];
        suppressed?: boolean[][];
        rolled_up?: string[][];
        truncated: boolean;
        next: string | null;
        notes: (string | {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        })[];
        detections?: {
            metric: string;
            group: {
                [key: string]: string | number | boolean | null;
            };
            at: string;
            before: number;
            after: number;
            confidence: number;
        }[];
    }, false>;
    "analytics.retention.read": import("./define.js").OperationEntry<{
        businessId: string;
    }, import("./analytics.js").AnalyticsRetentionList, import("./analytics.js").AnalyticsRetentionList, false>;
    "analytics.retention.update": import("./define.js").OperationEntry<{
        businessId: string;
        table: string;
        retention: {
            kind: "days" | "months";
            value: number;
        };
    }, void, void, false>;
    "analytics.retention.reset": import("./define.js").OperationEntry<{
        businessId: string;
        table: string;
    }, void, void, false>;
    "agents.list": import("./define.js").OperationEntry<{
        businessId: string;
    }, {
        agents: import("../generated/schemas.js").components["schemas"]["Agent"][];
        availableRoles: string[];
    }, {
        agents: import("../generated/schemas.js").components["schemas"]["Agent"][];
        availableRoles: string[];
    }, false>;
    "agents.status": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        role: string;
    }, {
        id: string;
        role: string;
        enabled: boolean;
        config: import("../generated/schemas.js").components["schemas"]["AgentConfig"];
        lastRunAt: string | null;
        createdAt: string;
        updatedAt: string;
        recentRuns: import("../generated/schemas.js").components["schemas"]["AgentRun"][];
        usage: {
            tokensIn: number;
            tokensOut: number;
            actionsCount: number;
        };
        catalog: import("../generated/schemas.js").components["schemas"]["AgentCatalogEntry"][];
    }, {
        id: string;
        role: string;
        enabled: boolean;
        config: import("../generated/schemas.js").components["schemas"]["AgentConfig"];
        lastRunAt: string | null;
        createdAt: string;
        updatedAt: string;
        recentRuns: import("../generated/schemas.js").components["schemas"]["AgentRun"][];
        usage: {
            tokensIn: number;
            tokensOut: number;
            actionsCount: number;
        };
        catalog: import("../generated/schemas.js").components["schemas"]["AgentCatalogEntry"][];
    }, false>;
    "agents.runs.show": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        role: string;
    } & {
        runId: string;
    }, {
        run: {
            id: string;
            status: "queued" | "dispatched" | "succeeded" | "failed" | "stale";
            trigger: "tick" | "manual";
            dispatchedAt: string | null;
            finishedAt: string | null;
            errorCode: string | null;
            errorMessage: string | null;
            createdAt: string;
            degraded: boolean;
            result: {
                [key: string]: unknown;
            } | null;
            trace: {
                [key: string]: unknown;
            } | null;
        };
        launches: import("../generated/schemas.js").components["schemas"]["AgentLaunch"][];
        actions: import("../generated/schemas.js").components["schemas"]["AgentAction"][];
    }, {
        run: {
            id: string;
            status: "queued" | "dispatched" | "succeeded" | "failed" | "stale";
            trigger: "tick" | "manual";
            dispatchedAt: string | null;
            finishedAt: string | null;
            errorCode: string | null;
            errorMessage: string | null;
            createdAt: string;
            degraded: boolean;
            result: {
                [key: string]: unknown;
            } | null;
            trace: {
                [key: string]: unknown;
            } | null;
        };
        launches: import("../generated/schemas.js").components["schemas"]["AgentLaunch"][];
        actions: import("../generated/schemas.js").components["schemas"]["AgentAction"][];
    }, false>;
    "agents.enable": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        role: string;
    } & {
        config?: import("../types.js").AgentConfig;
    }, {
        id: string;
        role: string;
        enabled: boolean;
        config: import("../generated/schemas.js").components["schemas"]["AgentConfig"];
        lastRunAt: string | null;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        role: string;
        enabled: boolean;
        config: import("../generated/schemas.js").components["schemas"]["AgentConfig"];
        lastRunAt: string | null;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "agents.disable": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        role: string;
    } & {
        config?: import("../types.js").AgentConfig;
    }, {
        id: string;
        role: string;
        enabled: boolean;
        config: import("../generated/schemas.js").components["schemas"]["AgentConfig"];
        lastRunAt: string | null;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        role: string;
        enabled: boolean;
        config: import("../generated/schemas.js").components["schemas"]["AgentConfig"];
        lastRunAt: string | null;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "bulletin.list": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        kind?: string;
        status?: string;
        cursor?: string;
        limit?: number | string;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["BulletinPost"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["BulletinPost"][];
        nextCursor: string | null;
    }, false>;
    "bulletin.read": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        postId: string;
    }, {
        id: string;
        kind: string;
        role: string;
        title: string;
        body: string;
        dataJson: {
            [key: string]: unknown;
        };
        severity: string;
        status: string;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        kind: string;
        role: string;
        title: string;
        body: string;
        dataJson: {
            [key: string]: unknown;
        };
        severity: string;
        status: string;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "bulletin.ack": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        postId: string;
    }, {
        id: string;
        kind: string;
        role: string;
        title: string;
        body: string;
        dataJson: {
            [key: string]: unknown;
        };
        severity: string;
        status: string;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        kind: string;
        role: string;
        title: string;
        body: string;
        dataJson: {
            [key: string]: unknown;
        };
        severity: string;
        status: string;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "bulletin.resolve": import("./define.js").OperationEntry<{
        businessId: string;
    } & {
        postId: string;
    }, {
        id: string;
        kind: string;
        role: string;
        title: string;
        body: string;
        dataJson: {
            [key: string]: unknown;
        };
        severity: string;
        status: string;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        kind: string;
        role: string;
        title: string;
        body: string;
        dataJson: {
            [key: string]: unknown;
        };
        severity: string;
        status: string;
        createdAt: string;
        updatedAt: string;
    }, false>;
};
export type OperationTable = typeof OPERATION_TABLE;
/** A dotted method path, e.g. `"secretKeys.revoke"`. */
export type MethodPath = Extract<keyof OperationTable, string>;
