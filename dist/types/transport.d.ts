import type { CredentialSource } from "./credentials.js";
import type { components } from "./generated/schemas.js";
export declare const SURFACE_HEADER = "x-fs-surface";
export declare const CLIENT_HEADER = "x-fs-client";
/** Per-attempt deadline; it bounds the response body read too. */
export declare const REQUEST_TIMEOUT_MS = 30000;
/**
 * Per-request retry choice:
 * - omitted — derived from the method (GET/HEAD read, everything else write;
 *   a verified read-only `dryRun` preview reads);
 * - `"read"` — the request is read-only (a POST query or preview): retried on
 *   transient failures, never reported as an unknown outcome;
 * - `"write"` — treat as a write even for GET/HEAD;
 * - `"none"` — one attempt; failures keep the derived classification, so a
 *   lost write is still `OUTCOME_UNKNOWN`. As in every mode, a renewable
 *   sign-in rejected with 401 is renewed and the request resent once: a 401
 *   means the request did not run.
 */
export type RetryMode = "read" | "write" | "none";
export type TransportRequestOptions = {
    /** Append `dry_run=true` (supported previews answer `wouldHave`). */
    dryRun?: boolean;
    retry?: RetryMode;
    /**
     * Classify the request as read-only while combining with `retry: "none"`
     * (single attempt, read classification). Same as `retry: "read"` otherwise.
     */
    readOnly?: boolean;
    /** Cancels the request (and any retry wait); never retried. */
    signal?: AbortSignal;
    /** Extra request headers (they cannot replace authentication). */
    headers?: Readonly<Record<string, string>>;
};
/** Options for {@link Transport.raw}. */
export type RawRequestOptions = Omit<TransportRequestOptions, "readOnly"> & {
    query?: Readonly<Record<string, string | number | boolean | readonly string[] | undefined>>;
    body?: unknown;
};
/** The parsed answer of {@link Transport.raw}. */
export type RawResponse = {
    status: number;
    headers: Headers | undefined;
    /** Parsed JSON, the text body when it is not JSON, `undefined` for 204. */
    data: unknown;
};
export type RetryOptions = {
    /**
     * Total attempts for a retryable request: a whole number (default 3; values
     * below 1 mean 1). `NaN`, `Infinity` and fractions throw a `TypeError`.
     */
    attempts?: number;
    /** Backoff sleep (test seam). */
    sleep?: (ms: number, signal?: AbortSignal) => Promise<void>;
};
export type CreateTransportOptions = {
    /** API origin, e.g. `https://api.example.com` (no trailing slash). */
    baseUrl: string;
    /** Injected fetch; defaults to `globalThis.fetch` at call time. */
    fetch?: typeof fetch;
    credentials: CredentialSource;
    /** Organization id or slug selected for a user-bound credential. */
    organizationId?: string;
    /**
     * Rejects an organization other than this one (directory links): a grant
     * that names another organization fails with
     * `AUTH_ORGANIZATION_LINK_MISMATCH` before the request is sent.
     */
    requiredOrganizationId?: string;
    /** Sent as `x-fs-surface` on every request (e.g. `"cli"`, `"dashboard"`). */
    surface: string;
    /** Appended to the `x-fs-client` header, e.g. `"farthershore-cli/1.2.3"`. */
    clientInfo?: string;
    /** CLI version for API upgrade enforcement; other clients omit it. */
    cliVersion?: string;
    retry?: RetryOptions;
};
/** An organization a sign-in can act in, with the person's role key. */
export type OrganizationSummary = components["schemas"]["CliOrganizationSummary"];
/** `GET /auth/cli/organizations` (generated from the contracts zod schema). */
export type OrganizationsResponse = components["schemas"]["CliOrganizationsResponse"];
export type Transport = {
    /** The API origin this transport targets. */
    readonly baseUrl: string;
    /** The credential source kind (never the credential itself). */
    readonly credentialKind: string;
    /** Authenticated JSON request; 204 resolves `undefined`. */
    request<T>(method: string, path: string, body?: unknown, options?: TransportRequestOptions): Promise<T>;
    /** Authenticated request with a binary body; JSON answer. */
    requestRaw<T>(method: string, path: string, body: Uint8Array, contentType: string, options?: TransportRequestOptions): Promise<T>;
    /** Authenticated request whose answer is text (CSV exports). */
    requestText(method: string, path: string, options?: TransportRequestOptions): Promise<string>;
    /**
     * Untyped request for arbitrary API paths: query object, JSON body, extra
     * headers. Non-2xx answers throw {@link FartherShoreError}.
     */
    raw(method: string, path: string, options?: RawRequestOptions): Promise<RawResponse>;
    /** The organization this credential acts in, resolving it if needed. */
    selectedOrganizationId(options?: {
        signal?: AbortSignal;
        /** `"none"`: one attempt per request made to resolve it. */
        retry?: "none";
    }): Promise<string | undefined>;
    /** Organizations a user credential can act in. */
    listOrganizations(options?: {
        signal?: AbortSignal;
        /** `"none"`: one attempt. */
        retry?: "none";
    }): Promise<OrganizationsResponse>;
};
/** Settle with `promise`, or reject as soon as `signal` aborts. */
export declare function untilAborted<T>(promise: Promise<T>, signal: AbortSignal | undefined): Promise<T>;
/** Raw requests do not follow redirects; the refusal's code. */
export declare const REDIRECT_NOT_FOLLOWED = "REDIRECT_NOT_FOLLOWED";
/**
 * Create the authenticated transport. It holds the credential source in its
 * closure; no method returns or exposes a token.
 */
export declare function createTransport(options: CreateTransportOptions): Transport;
