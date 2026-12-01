import type { OrganizationsResponse } from "./transport.js";
/** What a source hands the transport for one request. */
export type AccessGrant = {
    token: string;
    /** The organization the token acts in, when known. */
    organizationId?: string;
    /** Extra headers that travel with this token (organization selection). */
    headers?: Readonly<Record<string, string>>;
};
/**
 * What the transport lends a source: the organization selection it was
 * created with, and an UNAUTHENTICATED JSON sender that shares its retry,
 * timeout, and error classification (for a source's own lookups).
 */
export type CredentialContext = {
    readonly organizationId?: string;
    readonly requiredOrganizationId?: string;
    sendJson<T>(method: string, path: string, init: {
        headers?: Readonly<Record<string, string>>;
        body?: string;
        signal?: AbortSignal;
        /** `"none"`: one attempt. */
        retry?: "none";
    }, policy: "read" | "write"): Promise<{
        data: T;
        headers: Headers | undefined;
        /** Local clock when the answer was read. */
        receivedAt: number;
    }>;
};
export type AccessTokenRequest = {
    signal?: AbortSignal;
    /**
     * The server rejected `rejectedToken` (401): hand back a different token,
     * or fail.
     */
    forceRefresh?: boolean;
    rejectedToken?: string;
    context: CredentialContext;
    /** `"none"`: every request made to resolve the organization is one attempt. */
    retry?: "none";
};
export interface CredentialSource {
    /**
     * `"access_token"`, `"sign_in"`, `"bearer"`, `"consumer"`, or a custom
     * kind.
     */
    readonly kind: string;
    /** True when a 401 can be cured by renewing the token. */
    readonly refreshable?: boolean;
    getAccessToken(request: AccessTokenRequest): Promise<AccessGrant>;
    /** Organizations the credential can act in (user credentials only). */
    listOrganizations?(context: CredentialContext, signal?: AbortSignal, options?: {
        retry?: "none";
    }): Promise<OrganizationsResponse>;
    /**
     * The organization the credential acts in, resolving it if needed.
     * `retry: "none"`: every request made to resolve it is a single attempt.
     */
    selectedOrganizationId?(context: CredentialContext, signal?: AbortSignal, options?: {
        retry?: "none";
    }): Promise<string | undefined>;
}
/** A static bearer token, sent as is. */
export declare function bearerCredentials(token: string): CredentialSource;
/**
 * A subscriber (consumer) session for the portal plane: the bearer plus the
 * environment and subscribing organization it acts for.
 */
export declare function consumerCredentials(input: {
    token: string;
    environmentId: string;
    organizationId: string;
}): CredentialSource;
/**
 * An access token (`mk_…`), sent as is on every request. It acts only in its
 * own organization, so no organization is ever chosen here: a selected one
 * only travels with the request for the platform to check.
 */
export declare function accessTokenCredentials(token: string): CredentialSource;
/**
 * Supplies the current token of a sign-in. Called before every request, so
 * the provider can renew a token that is about to expire. When the platform
 * rejected a token (401) it is called once more with `rejected` set to that
 * token: return a different one to retry, or the same one (or throw) to give
 * up.
 */
export type SignInTokenProvider = (request: {
    rejected?: string;
    signal?: AbortSignal;
}) => Promise<string>;
/**
 * A sign-in token, sent as is on every request together with the one
 * organization this source acts in.
 *
 * `token` is the token itself, or a provider asked for the current token
 * before every request (a stored sign-in the caller renews).
 *
 * The organization is decided ONCE per source and then never changes:
 *
 * - `options.organizationId`: this organization id, with no lookup;
 * - else the transport's selection (an id or a slug), resolved to an id
 *   through the person's organizations;
 * - else the person's default organization, read from the platform.
 *
 * Every request carries that id. A later default, or a slug that has since
 * moved to another organization, changes nothing; using the source with a
 * different selection is refused (`CREDENTIAL_SOURCE_ORGANIZATION_CONFLICT`).
 */
export declare function signInCredentials(token: string | SignInTokenProvider, options?: {
    organizationId?: string;
}): CredentialSource;
