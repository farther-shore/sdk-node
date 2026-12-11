type NetworkRef = {
    networkId: string;
};
export type NetworkRuleSummary = {
    id: string;
    businessId: string;
    backendId: string;
    environmentId: string | null;
    environmentVersion: number;
    originHostname: string | null;
    desiredState: string;
    observedState: string;
    createdAt: string;
};
export type NetworkConnectorSummary = {
    credentialId: string;
    providerGeneration: number;
    desiredState: string;
    authorityExpiresAt: string;
    createdAt: string;
};
export type NetworkOverviewItem = {
    id: string;
    organizationId: string;
    name: string;
    scope: "org" | "business";
    businessId?: string;
    state: "active" | "grace" | "suspended";
    graceUntil: string | null;
    rules: NetworkRuleSummary[];
    connectors: NetworkConnectorSummary[];
};
export type NetworkListResult = {
    entitlement: {
        plan: "starter" | "pro" | "scale";
        networks: number;
        businessScoped: boolean;
        used: number;
    };
    networks: NetworkOverviewItem[];
};
export type NetworkCreateInput = {
    name: string;
    scope?: "org" | "business";
    businessId?: string;
};
export type NetworkSummary = {
    id: string;
    organizationId: string;
    name: string;
    scope: "org" | "business";
    businessId?: string;
    state: "active" | "grace" | "suspended";
    graceUntil: string | null;
};
/** The credential is returned once and must be stored without logging it. */
export type NetworkEnrollment = {
    enrollmentId: string;
    enrollmentToken: string;
    expiresAt: string;
};
export declare const networkOperations: {
    "networks.list": import("./define.js").OperationEntry<void | Record<string, never>, NetworkListResult, NetworkListResult, false>;
    "networks.create": import("./define.js").OperationEntry<NetworkCreateInput, NetworkSummary, NetworkSummary, false>;
    "networks.delete": import("./define.js").OperationEntry<NetworkRef, {
        id: string;
        deletedAt: string;
    }, {
        id: string;
        deletedAt: string;
    }, false>;
    "networks.rules.list": import("./define.js").OperationEntry<NetworkRef, {
        rules: NetworkRuleSummary[];
    }, {
        rules: NetworkRuleSummary[];
    }, false>;
    "networks.enrollment.issue": import("./define.js").OperationEntry<NetworkRef & {
        machinePublicKey: string;
    }, NetworkEnrollment, NetworkEnrollment, false>;
    "networks.connector.revoke": import("./define.js").OperationEntry<NetworkRef & {
        credentialId: string;
    }, {
        status: "pending";
    }, {
        status: "pending";
    }, false>;
};
export {};
