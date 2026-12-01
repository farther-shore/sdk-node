type BusinessRef = {
    businessId: string;
};
/**
 * Backends and secret keys are per-(business, environment) rows.
 * `environmentId` filters a listing: an environment id, `"production"` for the
 * production rows, or omitted for every scope.
 */
type ScopeFilter = BusinessRef & {
    environmentId?: string;
    limit?: number;
    offset?: number;
};
export declare const backendOperations: {
    "backends.read": import("./define.js").OperationEntry<ScopeFilter, {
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
    "backends.create": import("./define.js").OperationEntry<BusinessRef & {
        name: string;
        slug?: string;
        /**
         * The environments this deployment serves: all | production |
         * non-production | kind:<kind> | env:<environment>. Default all.
         */
        scope?: string;
        /** One environment directly (= scope env:<environment>). */
        environmentId?: string | null;
        transportMode?: "direct" | "tunnel";
        runner?: "embedded" | "sidecar" | null;
        runtime?: string | null;
        originUrl?: string | null;
        /** Per-environment origin (`{env}`) of a non-production / kind: deployment. */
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
        defaultKey?: {
            id: string;
            lastFour: string;
            envVars: ["FS_SECRET_KEY"];
            token: string;
        };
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
    "backends.bind": import("./define.js").OperationEntry<BusinessRef & ({
        /** The backend slug, or one deployment's id. */
        backend: string;
        /**
         * Which deployment: all (default for a fixed origin) | production |
         * non-production (default for a template) | kind:<kind> |
         * env:<environment>. Created when the backend has none of that scope.
         */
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
        defaultKey?: {
            id: string;
            lastFour: string;
            envVars: ["FS_SECRET_KEY"];
            token: string;
        };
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
    "backends.delete": import("./define.js").OperationEntry<BusinessRef & {
        backendId: string;
    }, {
        id: string;
        deleted: true;
    }, {
        id: string;
        deleted: true;
    }, false>;
    "secretKeys.read": import("./define.js").OperationEntry<ScopeFilter, {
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
    "secretKeys.mint": import("./define.js").OperationEntry<BusinessRef & {
        /** The environments the key may act for. Default all. */
        scope?: string;
        /** One environment directly (= scope env:<environment>). */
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
        operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report" | "webhook_secrets")[];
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
        operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report" | "webhook_secrets")[];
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
    "secretKeys.rotate": import("./define.js").OperationEntry<BusinessRef & {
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
        operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report" | "webhook_secrets")[];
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
        operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report" | "webhook_secrets")[];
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
    "secretKeys.revoke": import("./define.js").OperationEntry<BusinessRef & {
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
        operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report" | "webhook_secrets")[];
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
        operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report" | "webhook_secrets")[];
        allowedMeters: string[];
        allowedRoutes: string[];
        status: "active" | "revoked";
        rotatedFromId: string | null;
        createdAt: string;
        revokedAt: string | null;
        lastUsedAt: string | null;
    }, false>;
};
export {};
