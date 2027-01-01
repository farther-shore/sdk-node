import { type RawRequestOptions, type RawResponse } from "./transport.js";
/** Options for creating a secret-key-authenticated runtime tunnel client. */
export type RuntimeTunnelClientOptions = {
    apiUrl: string;
    secretKey: string;
    fetch?: typeof fetch;
    surface?: string;
    clientInfo?: string;
    cliVersion?: string;
};
/** Exact `(backend, environment)` target tuple sent to runtime tunnel endpoints. */
export type RuntimeTargetRef = {
    backend: string;
    environment: string;
};
/** Payload returned by `POST /v1/runtime/bootstrap` for a resolved backend and environment. */
export type RuntimeBootstrapResponse = {
    transport?: {
        mode?: string;
    };
    business?: {
        id: string;
        slug: string;
    };
    backend?: {
        id: string;
        slug: string;
    };
    environment?: {
        id: string | null;
        epoch?: number;
        scope?: string;
    };
    [key: string]: unknown;
};
/** Input for `POST /v1/runtime/networks/:networkId/rules/prepare`. */
export type RuntimePrepareRuleInput = {
    networkId: string;
    target: RuntimeTargetRef;
    localTargetUrl: string;
    idempotencyKey: string;
};
/**
 * The ingress rule returned by `POST /v1/runtime/rules/prepare`. The reply is
 * the rule itself (there is no `rule` wrapper); `identity.environmentId` is
 * `"prod"` for production.
 */
export type RuntimePrepareRuleResponse = {
    id: string;
    networkId: string;
    identity: {
        organizationId: string;
        businessId: string;
        backendId: string;
        environmentId: string;
        environmentVersion: number;
    };
    localTargetUrl: string;
    /** True when this call made the rule, false when it already existed. */
    created?: boolean;
    /** False while the network is still being set up; prepare again to ask. */
    serving?: boolean;
};
/** Input for removing an exact tunnel ingress rule by identity and rule ID. */
export type RuntimeRemoveRuleInput = {
    networkId: string;
    ruleId: string;
    identity: {
        organizationId: string;
        businessId: string;
        backendId: string;
        environmentId: string | null;
        environmentVersion: number;
    };
};
/** Short-lived connect grant returned for a non-production local preview relay. */
export type RuntimeEphemeralRelayGrantResponse = {
    grant?: string;
    relayUrl?: string;
    businessId?: string;
    backendId?: string;
    environmentId?: string;
    environmentVersion?: number;
    expiresAt?: string;
};
/**
 * Runtime-plane client authenticated with a BYO-backend `FS_SECRET_KEY`
 * (`fsrt_live_*` / `fsrt_test_*`). Wraps `/v1/runtime/*` tunnel and preview
 * relay endpoints over `@farthershore/sdk`'s shared transport (timeouts,
 * redirect protection, and typed error classification).
 */
export declare function createRuntimeTunnelClient(opts: RuntimeTunnelClientOptions): {
    bootstrap(target: RuntimeTargetRef): Promise<RuntimeBootstrapResponse>;
    prepareRule(input: RuntimePrepareRuleInput): Promise<RuntimePrepareRuleResponse>;
    removeRule(input: RuntimeRemoveRuleInput): Promise<Record<string, unknown>>;
    issueEphemeralRelayGrant(target: RuntimeTargetRef): Promise<RuntimeEphemeralRelayGrantResponse>;
    raw: (method: string, path: string, rawOpts?: RawRequestOptions) => Promise<RawResponse>;
};
/** Secret-key-authenticated client returned by `createRuntimeTunnelClient`. */
export type RuntimeTunnelClient = ReturnType<typeof createRuntimeTunnelClient>;
