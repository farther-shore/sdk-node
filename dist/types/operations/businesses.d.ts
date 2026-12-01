import type { BrandAssetUploadResult, BusinessUpdateInput, PublishBusinessBody, ReleaseBusinessBody } from "../types.js";
import { type ListQuery } from "./define.js";
type BusinessRef = {
    businessId: string;
};
/** One docs file sent to `businesses.docs.validate`, by repo-relative path. */
export type DocsValidateFile = {
    path: string;
    content: string;
};
/** `env` selects a preview environment by name; omit it for production. */
type EnvScoped = BusinessRef & {
    env?: string;
};
export declare const businessOperations: {
    "businesses.list": import("./define.js").OperationEntry<{
        limit?: number;
        offset?: number;
        query?: ListQuery;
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
        createdAt: string;
        updatedAt: string;
    }[], false>;
    "businesses.read": import("./define.js").OperationEntry<EnvScoped, {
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
        defaultKey?: {
            id: string;
            lastFour: string;
            envVars: ["FS_SECRET_KEY"];
            token: string;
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
        defaultKey?: {
            id: string;
            lastFour: string;
            envVars: ["FS_SECRET_KEY"];
            token: string;
        };
    }, false>;
    "businesses.routes.read": import("./define.js").OperationEntry<EnvScoped, {
        routes: import("../generated/schemas.js").components["schemas"]["BusinessRoute"][];
    }, {
        routes: import("../generated/schemas.js").components["schemas"]["BusinessRoute"][];
    }, false>;
    "businesses.contract.read": import("./define.js").OperationEntry<EnvScoped, {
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
    "businesses.config.read": import("./define.js").OperationEntry<EnvScoped, {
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
    "businesses.configAttempts.read": import("./define.js").OperationEntry<BusinessRef, {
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
    "businesses.status": import("./define.js").OperationEntry<EnvScoped, {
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
    "businesses.publish": import("./define.js").OperationEntry<BusinessRef & PublishBusinessBody, {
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
        createdAt: string;
        updatedAt: string;
        _release: import("../generated/schemas.js").components["schemas"]["PublishRelease"];
    }, true>;
    "businesses.release": import("./define.js").OperationEntry<BusinessRef & ReleaseBusinessBody, {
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
        createdAt: string;
        updatedAt: string;
        _release: import("../generated/schemas.js").components["schemas"]["PublishRelease"];
    }, true>;
    "businesses.compile": import("./define.js").OperationEntry<BusinessRef & {
        ir: unknown;
        env?: string;
    }, {
        success: boolean;
        environment: {
            name: string | null;
            production: boolean;
        };
        errors: import("../generated/schemas.js").components["schemas"]["BusinessDiagnostic"][];
        warnings: import("../generated/schemas.js").components["schemas"]["BusinessDiagnostic"][];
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
            riskLevel: "safe" | "non_blocking" | "economic_risk" | "blocking" | "unknown";
            hasChanges: boolean;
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
            riskLevel: "safe" | "non_blocking" | "economic_risk" | "blocking" | "unknown";
            hasChanges: boolean;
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
    "businesses.docs.validate": import("./define.js").OperationEntry<BusinessRef & {
        env?: string;
    } & {
        files: readonly DocsValidateFile[];
    }, {
        issues: import("../generated/schemas.js").components["schemas"]["DocsCheckIssue"][];
    }, {
        issues: import("../generated/schemas.js").components["schemas"]["DocsCheckIssue"][];
    }, false>;
    "businesses.brand.update": import("./define.js").OperationEntry<BusinessRef & {
        env?: string;
    } & {
        body: BusinessUpdateInput;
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
        createdAt: string;
        updatedAt: string;
    }, false>;
    "businesses.brand.uploadAsset": import("./define.js").OperationEntry<BusinessRef & {
        kind: "icon" | "logo";
        body: Uint8Array;
        contentType: string;
    }, BrandAssetUploadResult, BrandAssetUploadResult, false>;
    "businesses.brand.deleteAsset": import("./define.js").OperationEntry<BusinessRef & {
        kind: "icon" | "logo";
    }, void, void, false>;
    "businesses.previewEnv.set": import("./define.js").OperationEntry<BusinessRef & {
        env?: string;
    } & {
        body: BusinessUpdateInput;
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
        createdAt: string;
        updatedAt: string;
    }, false>;
    "businesses.releaseTag.set": import("./define.js").OperationEntry<BusinessRef & {
        env?: string;
    } & {
        body: BusinessUpdateInput;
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
        createdAt: string;
        updatedAt: string;
    }, false>;
    "businesses.docs.enable": import("./define.js").OperationEntry<EnvScoped, {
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
        createdAt: string;
        updatedAt: string;
    }, false>;
    "businesses.docs.disable": import("./define.js").OperationEntry<EnvScoped, {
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
        createdAt: string;
        updatedAt: string;
    }, false>;
    "businesses.cors.update": import("./define.js").OperationEntry<BusinessRef & {
        env?: string;
    } & {
        body: BusinessUpdateInput;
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
        createdAt: string;
        updatedAt: string;
    }, false>;
    "businesses.rbac.read": import("./define.js").OperationEntry<BusinessRef, {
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
    "businesses.rbac.enable": import("./define.js").OperationEntry<BusinessRef, {
        rbacEnabled: boolean;
    }, {
        rbacEnabled: boolean;
    }, false>;
    "businesses.rbac.disable": import("./define.js").OperationEntry<BusinessRef, {
        rbacEnabled: boolean;
    }, {
        rbacEnabled: boolean;
    }, false>;
    "businesses.rbac.subjects.read": import("./define.js").OperationEntry<BusinessRef, {
        subjects: import("../generated/schemas.js").components["schemas"]["CustomPermissionSubject"][];
    }, {
        subjects: import("../generated/schemas.js").components["schemas"]["CustomPermissionSubject"][];
    }, false>;
};
export {};
