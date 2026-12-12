type SubscriberRef = {
    businessId: string;
    subscriberId: string;
};
type RoleRef = SubscriberRef & {
    roleKey: string;
};
export declare const consumerOperations: {
    "consumers.data.export": import("./define.js").OperationEntry<SubscriberRef, {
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
    "consumers.data.erasure.read": import("./define.js").OperationEntry<SubscriberRef, {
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
    "consumers.block": import("./define.js").OperationEntry<SubscriberRef, {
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
    "consumers.remove": import("./define.js").OperationEntry<SubscriberRef, {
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
    "consumers.migrateLatest": import("./define.js").OperationEntry<SubscriberRef, {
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
    "consumers.roles.assign": import("./define.js").OperationEntry<SubscriberRef & {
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
    "consumers.rbac.enable": import("./define.js").OperationEntry<SubscriberRef & {
        defaultRoleKey?: string | null;
    }, {
        enabled: boolean;
        defaultRoleKey: string | null;
    }, {
        enabled: boolean;
        defaultRoleKey: string | null;
    }, false>;
    "consumers.rbac.disable": import("./define.js").OperationEntry<SubscriberRef & {
        defaultRoleKey?: string | null;
    }, {
        enabled: boolean;
        defaultRoleKey: string | null;
    }, {
        enabled: boolean;
        defaultRoleKey: string | null;
    }, false>;
    "consumers.role.list": import("./define.js").OperationEntry<SubscriberRef, {
        roles: import("../generated/schemas.js").components["schemas"]["ConsumerRbacRole"][];
    }, {
        roles: import("../generated/schemas.js").components["schemas"]["ConsumerRbacRole"][];
    }, false>;
    "consumers.role.create": import("./define.js").OperationEntry<SubscriberRef & {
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
    "consumers.role.update": import("./define.js").OperationEntry<SubscriberRef & {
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
    "consumers.role.delete": import("./define.js").OperationEntry<RoleRef, void, void, false>;
    "consumers.apiKeys.list": import("./define.js").OperationEntry<SubscriberRef, {
        apiKeys: import("../generated/schemas.js").components["schemas"]["ConsumerApiKey"][];
    }, {
        apiKeys: import("../generated/schemas.js").components["schemas"]["ConsumerApiKey"][];
    }, false>;
    "consumers.balance.read": import("./define.js").OperationEntry<SubscriberRef, {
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
    "consumers.apiKeys.revoke": import("./define.js").OperationEntry<SubscriberRef & {
        keyId: string;
    }, void, void, false>;
};
export {};
