import type { CallerContext } from "../types.js";
export declare const authOperations: {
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
    "auth.context.read": import("./define.js").OperationEntry<void, CallerContext, CallerContext, false>;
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
};
