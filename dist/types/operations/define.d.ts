import type { Transport, TransportRequestOptions } from "../transport.js";
/** Options every namespaced method accepts as its second argument. */
export type CallOptions = {
    /** Cancels the request (and any retry wait). */
    signal?: AbortSignal;
    /**
     * Ask for a preview (`?dry_run=true`) instead of applying the change.
     * Allowed only on operations whose `meta.preview` is true; any other
     * operation refuses it locally with `DRY_RUN_NOT_SUPPORTED`.
     */
    dryRun?: boolean;
    /** `"none"`: a single attempt, even for a read. */
    retry?: "none";
};
/** What an operation implementation receives besides its input. */
export type OperationContext = {
    readonly transport: Transport;
    /** The transport options for this call (`signal`, `dryRun`, `retry`). */
    readonly options: TransportRequestOptions;
};
/**
 * One implemented operation (or helper call) of the namespaced surface. `W` is
 * what a preview (`{ dryRun: true }`) would have returned, inside the
 * `{ dryRun, wouldHave }` envelope; it is the output itself unless the
 * operation previews a different shape.
 */
export type OperationEntry<I, O, W = O, P extends boolean = boolean> = {
    /**
     * The opKey this method serves, or `null` for the few calls that have none
     * (credential introspection, the portal plane).
     */
    readonly op: string | null;
    /** Literal capability carried into the public method overloads. */
    readonly preview: P;
    /**
     * One line, for a method that is not the opKey's primary method (it shares
     * the opKey with it) or that has no opKey. Primary methods take their
     * summary from the operation spec.
     */
    readonly summary?: string;
    /** Overrides the opKey's side effect (a read-only preview of a write op). */
    readonly sideEffect?: "read" | "write";
    /**
     * Safety metadata for a method without an opKey (the portal plane), where
     * no operation spec supplies it. A method with an opKey takes these from
     * its spec.
     */
    readonly destructive?: boolean;
    readonly oneTimeSecret?: boolean;
    /**
     * Paging style. For a method with an opKey it overrides the spec's (which
     * describes the operation's list endpoint): `null` marks a primary method
     * that is not that list.
     */
    readonly pagination?: "offset" | "cursor" | null;
    /** The largest page the server returns; larger `limit`s are clamped. */
    readonly maxPageSize?: number;
    readonly run: (ctx: OperationContext, input: I) => Promise<O>;
    /** Type-only: carries `W`. Never set at runtime. */
    readonly __wouldHave?: W;
};
/**
 * Declare an operation; the type parameters are its input, its output, and
 * (when a preview returns a different shape than the write) the preview's
 * `wouldHave`.
 */
export declare function operation<I, O, W = O>(entry: Omit<OperationEntry<I, O, W, false>, "preview">): OperationEntry<I, O, W, false>;
/** Declare a primary method whose operation spec supports dry-run previews. */
export declare function previewOperation<I, O, W = O>(entry: Omit<OperationEntry<I, O, W, true>, "preview">): OperationEntry<I, O, W, true>;
/** Input type of an entry. */
export type InputOf<E> = E extends OperationEntry<infer I, unknown> ? I : never;
/** Output type of an entry. */
export type OutputOf<E> = E extends OperationEntry<never, infer O, any> ? O : never;
/**
 * Encode one caller-supplied value without letting it alter the path shape.
 * `encodeURIComponent` leaves `.` and `..` intact, and URL normalization would
 * resolve them against the route (`/businesses/b/secret-keys/..` is
 * `/businesses/b/`), so those, empty values and non-strings are refused: the
 * request a value builds must be the route the operation names.
 */
export declare function seg(value: string): string;
/**
 * Append a query string. Empty strings and `undefined` are omitted; an array
 * value repeats the key (empty entries skipped).
 */
export declare function withQuery(path: string, params: Record<string, string | readonly string[] | undefined>): string;
/** A numeric query value as a string, or `undefined` when absent. */
export declare function num(value: number | string | undefined): string | undefined;
/** A server-side list query: filters, a sort, and a free-text search. */
export type ListQuery = {
    readonly filters: ReadonlyArray<{
        readonly field: string;
        readonly value: string;
    }>;
    readonly sort?: {
        readonly field: string;
        readonly direction: "asc" | "desc";
    };
    readonly q?: string;
};
/** The `filter` / `sort` / `q` query parameters of a {@link ListQuery}. */
export declare function listQueryParams(query?: ListQuery): {
    filter: string[] | undefined;
    sort: string | undefined;
    q: string | undefined;
};
/** The call's options, classified as a read-only request. */
export declare function readOnly(ctx: OperationContext): TransportRequestOptions;
/** An open JSON request body, sent as given. */
export type RequestBody = object;
/** JSON request on the context's transport. */
export declare function send<T>(ctx: OperationContext, method: string, path: string, body?: unknown, options?: TransportRequestOptions): Promise<T>;
