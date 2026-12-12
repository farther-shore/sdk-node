/**
 * Required recovery protocol for a failed mutation, as the server states it:
 * `safe_to_repeat` — nothing ran, the same request may be sent again;
 * `reconcile_before_repeat` — it may have run, read current state first.
 */
export type RetryDisposition = "safe_to_repeat" | "reconcile_before_repeat";
/** Stable codes for a request that got no authoritative HTTP answer. */
export type TransportErrorCode = "NETWORK_ERROR" | "TIMEOUT" | "REQUEST_ABORTED" | "OUTCOME_UNKNOWN";
export type FartherShoreErrorOptions = {
    code?: string;
    /** As the server sent it: an object, a validator's issue array, … */
    details?: unknown;
    param?: string;
    retryable?: boolean;
    retryDisposition?: RetryDisposition;
    outcomeUnknown?: boolean;
    /** The underlying failure (a network error, a body parse error). */
    cause?: unknown;
    /** Response headers of the HTTP answer that failed, when one arrived. */
    headers?: Headers;
    /**
     * The id the server logged the failed request under (the envelope's
     * `error.requestId`). Defaults to a valid `x-request-id` response header.
     */
    requestId?: string;
};
/** The plain-data form of a {@link FartherShoreError} (`toJSON()`). */
export type FartherShoreErrorJSON = {
    name: string;
    message: string;
    status?: number;
    code?: string;
    /** As the server sent it: an object, a validator's issue array, … */
    details?: unknown;
    param?: string;
    retryable?: boolean;
    retryDisposition?: RetryDisposition;
    outcomeUnknown?: boolean;
    /** The server's reference for the failed request, when it gave one. */
    requestId?: string;
};
/**
 * Every failure the client reports. Carries the canonical `code` from the
 * `{ error: { code, message, details? } }` envelope, the HTTP `status` (0 when
 * no HTTP answer arrived), and the server's retry verdict, so callers can
 * branch on data instead of message text.
 *
 * `code`/`details` are optional because the same class is used for local
 * failures (bad input, missing configuration) where there is no server code.
 */
export declare class FartherShoreError extends Error {
    status?: number | undefined;
    readonly code?: string;
    /** As the server sent it: an object, a validator's issue array, … */
    readonly details?: unknown;
    /** Offending field/param, when known. */
    readonly param?: string;
    /** Authoritative server retry verdict, when the response supplied one. */
    readonly retryable?: boolean;
    /** Required recovery protocol for the failed mutation, when supplied. */
    readonly retryDisposition?: RetryDisposition;
    /**
     * True when a write was sent but no authoritative answer proves whether it
     * ran (a 5xx or a lost response). Read current state before repeating it;
     * the client never repeats such a write on its own.
     */
    readonly outcomeUnknown?: boolean;
    /**
     * Response headers of the HTTP answer that failed (`Retry-After`, request
     * ids), when one arrived. Non-enumerable and not part of {@link toJSON},
     * so spreading or serializing an error never copies them.
     */
    readonly headers?: Headers;
    /**
     * The id the server logged the failed request under — quote it when
     * reporting the failure. From the error envelope, else a valid
     * `x-request-id` response header; absent when no answer arrived.
     */
    readonly requestId?: string;
    constructor(message: string, status?: number | undefined, extra?: FartherShoreErrorOptions);
    /** Plain data (no `cause`, no stack) — safe to serialize and log. */
    toJSON(): FartherShoreErrorJSON;
}
/**
 * A request reached the fetch boundary but no authoritative HTTP response
 * arrived. It IS a `FartherShoreError` (status 0) so callers keep its code and
 * retryability: `NETWORK_ERROR` / `TIMEOUT` on a read are retryable; a write
 * that may have reached the server is `OUTCOME_UNKNOWN` (reconcile first); a
 * caller-aborted request is `REQUEST_ABORTED`. The original failure is kept
 * as `cause`.
 */
export declare class FartherShoreTransportError extends FartherShoreError {
    readonly code: TransportErrorCode;
    constructor(message: string, cause: unknown, extra?: {
        code: TransportErrorCode;
        retryable: boolean;
        outcomeUnknown?: boolean;
    });
}
declare const ANALYTICS_CODES: {
    readonly allowed_only: true;
    readonly customers_partially_identified: true;
    readonly unknown_metric: true;
    readonly unknown_dimension: true;
    readonly unknown_meter: true;
    readonly unknown_environment: true;
    readonly unknown_release: true;
    readonly range_too_large: true;
    readonly too_many_groups: true;
    readonly query_limit_exceeded: true;
    readonly budget_exceeded: true;
    readonly forbidden_field: true;
    readonly forbidden_permission: true;
    readonly not_yet_complete: true;
    readonly unsupported_query: true;
    readonly analytics_unavailable: true;
    readonly unknown_step: true;
    readonly mixed_step_sources: true;
};
type AnalyticsErrorCode = keyof typeof ANALYTICS_CODES;
type AnalyticsErrorDetails = {
    did_you_mean: string[];
    valid_values: string[];
    hint: string;
    steps?: {
        activity: string[];
        requests_and_events: string[];
    };
};
/** A strict vocabulary check; arbitrary server codes retain the base error. */
export declare function isAnalyticsErrorCode(code: unknown): code is AnalyticsErrorCode;
/** Validate the teaching fields without importing the runtime schema library. */
export declare function isAnalyticsErrorDetails(details: unknown): details is AnalyticsErrorDetails;
/** A query refusal with the server's suggested next steps. */
export declare class AnalyticsQueryError extends FartherShoreError {
    readonly code: AnalyticsErrorCode;
    readonly didYouMean: string[];
    readonly validValues: string[];
    readonly hint: string;
    constructor(message: string, status: number, extra: FartherShoreErrorOptions & {
        code: AnalyticsErrorCode;
        details: AnalyticsErrorDetails;
    });
    toJSON(): FartherShoreErrorJSON & {
        didYouMean: string[];
        validValues: string[];
        hint: string;
    };
}
export {};
