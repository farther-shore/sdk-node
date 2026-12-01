import type { RetryDisposition } from "./errors.js";
/**
 * The ONE reader of the platform's error envelope. The canonical shape is
 * `{ error: { code, message, details?, retryable?, retryDisposition? } }`; a
 * few legacy routes still answer `{ error: "message" }`, and the compiler
 * reports diagnostics in TOP-LEVEL `errors` / `warnings` arrays beside it.
 */
export type ErrorEnvelope = {
    code?: string;
    message?: string;
    /** Any JSON value: Core's `AppError.details` is `unknown`. */
    details?: unknown;
    /** The offending request field, when the server names one. */
    param?: string;
    retryable?: boolean;
    retryDisposition?: RetryDisposition;
    /** The id the server logged the request under (a support reference). */
    requestId?: string;
};
/** The server's retry verdict on a failed request. */
export type RetrySignal = {
    retryable?: boolean;
    retryDisposition?: RetryDisposition;
};
/**
 * Normalize a parsed response body's `error` member. `undefined` when the body
 * carries no envelope (not JSON, `error` absent or `null`).
 */
export declare function errorEnvelopeOf(body: unknown): ErrorEnvelope | undefined;
/**
 * The retry verdict an envelope carries. A disposition counts only alongside
 * an explicit boolean `retryable`; without one the status policy decides.
 */
export declare function retrySignalOf(envelope: ErrorEnvelope | undefined): RetrySignal;
/**
 * The server's own proof that a failed request did not run: it marks the
 * error `retryable` AND `safe_to_repeat`. Honoured at ANY status — the server
 * answers some 5xx (a delete whose teardown failed before anything was
 * deleted) with this verdict.
 */
export declare function isServerSafeToRepeat(signal: RetrySignal | undefined): boolean;
/**
 * Compiler diagnostics live in TOP-LEVEL `errors` / `warnings` arrays beside
 * `error`. Surface them as `details` so normal error handling prints them;
 * `undefined` when there are none.
 */
export declare function diagnosticsOf(parsed: unknown): {
    errors?: unknown[];
    warnings?: unknown[];
} | undefined;
