import type { PersonaLocalPreviewLease } from "../types.js";
type EnvironmentRef = {
    businessId: string;
    environmentId: string;
};
type PersonaRef = EnvironmentRef & {
    personaId: string;
};
type LeaseInput = PersonaRef & {
    /** The process-held lease; it travels in the body, never a URL. */
    localProxyLease: string;
    /** The exact localhost origin the CLI proxy serves. */
    localOrigin: string;
};
export declare const personaOperations: {
    "personas.bootstrap": import("./define.js").OperationEntry<EnvironmentRef & {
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
    "personas.read": import("./define.js").OperationEntry<EnvironmentRef, {
        data: import("../generated/schemas.js").components["schemas"]["TestPersona"][];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["TestPersona"][];
    }, false>;
    "personas.login": import("./define.js").OperationEntry<PersonaRef, {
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
    "personas.rotate": import("./define.js").OperationEntry<PersonaRef, {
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
    "personas.delete": import("./define.js").OperationEntry<PersonaRef, {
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
    "personas.localPreview.issue": import("./define.js").OperationEntry<EnvironmentRef & {
        personaId: string;
    } & {
        localOrigin: string;
    }, PersonaLocalPreviewLease, PersonaLocalPreviewLease, false>;
    "personas.localPreview.renew": import("./define.js").OperationEntry<LeaseInput, {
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
    "personas.localPreview.revoke": import("./define.js").OperationEntry<LeaseInput, {
        data: {
            revoked: boolean;
        };
    }, {
        data: {
            revoked: boolean;
        };
    }, false>;
};
export {};
