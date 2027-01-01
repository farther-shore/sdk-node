type NetworkRef = {
    networkId: string;
};
/** Why a rule, or every rule on a network, carries no traffic. */
export type NetworkRulesStoppedReason = "awaiting_provisioning" | "connector_revoked" | "network_suspended";
/** `pending` until the network's connection has been set up. */
export type NetworkState = "pending" | "active" | "grace" | "suspended";
export type NetworkRuleSummary = {
    id: string;
    businessId: string;
    backendId: string;
    environmentId: string | null;
    environmentVersion: number;
    originHostname: string | null;
    desiredState: string;
    observedState: string;
    /** Why this rule carries no traffic; null while it does. */
    stoppedReason: NetworkRulesStoppedReason | null;
    createdAt: string;
};
export type NetworkConnectorSummary = {
    credentialId: string;
    /** The version of the network's connection this connector enrolled on. */
    connectorVersion: number;
    desiredState: string;
    authorityExpiresAt: string;
    createdAt: string;
};
export type NetworkOverviewItem = {
    id: string;
    organizationId: string;
    name: string;
    /** `org` only for a network several businesses shared before each had one. */
    scope: "org" | "business";
    businessId?: string;
    state: NetworkState;
    graceUntil: string | null;
    /** Why none of this network's rules carry traffic; null otherwise. */
    rulesStoppedReason: NetworkRulesStoppedReason | null;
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
/** Each business has one network, on every plan. */
export type NetworkCreateInput = {
    businessId: string;
    /**
     * Always sent as "business". An API from before each business had its own
     * network would otherwise make one for the whole organization and ignore
     * the business.
     */
    scope?: "business";
    /** Unique in the organization. The business's name when not given. */
    name?: string;
};
export type NetworkSummary = {
    id: string;
    organizationId: string;
    name: string;
    scope: "org" | "business";
    businessId?: string;
    state: NetworkState;
    graceUntil: string | null;
};
/**
 * The credential is returned once and must be stored without logging it. It
 * is single-use, expires a few minutes after it is issued, and works only on
 * the machine whose public key was given.
 */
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
        /** How long the enrollment can be used, 60..3600 seconds. Default 300. */
        ttlSeconds?: number;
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
