export type PollOptions<T> = {
    /** Read the current state. */
    check: (signal?: AbortSignal) => Promise<T>;
    /** True once `value` is the state being waited for. */
    until: (value: T) => boolean;
    /** Wait between checks (default 1000 ms). */
    intervalMs?: number;
    /** Give up after this many milliseconds from the start. */
    deadlineMs: number;
    /** Cancels the wait. */
    signal?: AbortSignal;
    /** Test seams. */
    sleep?: (ms: number, signal?: AbortSignal) => Promise<void>;
    now?: () => number;
};
export type PollResult<T> = {
    /** The last value read. */
    value: T;
    /** True when the deadline passed before `until` held. */
    timedOut: boolean;
};
/**
 * Check until `until(value)` holds or the deadline passes. Always checks at
 * least once; the last value is returned either way.
 */
export declare function poll<T>(options: PollOptions<T>): Promise<PollResult<T>>;
