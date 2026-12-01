import { FartherShoreTransportError } from "../errors.js";
/** The error a helper throws when its caller cancels it. */
export declare function abortedError(_signal: AbortSignal): FartherShoreTransportError;
/** Throw when `signal` has fired. */
export declare function throwIfAborted(signal: AbortSignal | undefined): void;
/** Sleep `ms`, settling early (rejected) when `signal` fires. */
export declare function sleepFor(ms: number, signal?: AbortSignal): Promise<void>;
