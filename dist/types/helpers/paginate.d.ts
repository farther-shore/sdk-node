import type { CallOptions } from "../operations/define.js";
import type { OperationMeta } from "../surface-types.js";
/** A namespaced method `paginate` can walk. */
export type PaginatedMethod<I, O> = ((input: I, options?: CallOptions) => Promise<O>) & {
    readonly meta: Pick<OperationMeta, "path" | "pagination"> & Partial<Pick<OperationMeta, "maxPageSize">>;
};
/** The element type of one page. */
export type PageItem<O> = O extends readonly (infer T)[] ? T : O extends {
    data: readonly (infer T)[];
} ? T : O extends {
    items: readonly (infer T)[];
} ? T : O extends {
    candidates: readonly (infer T)[];
} ? T : unknown;
export type PaginateOptions = {
    /** Stop after this many items (across pages). */
    maxItems?: number;
    /** Cancels the walk (and the in-flight page request). */
    signal?: AbortSignal;
};
export declare const NOT_PAGINATED = "NOT_PAGINATED";
export declare const PAGINATION_NOT_ADVANCING = "PAGINATION_NOT_ADVANCING";
/** A starting `offset` or `limit` that is not a non-negative whole number. */
export declare const INVALID_PAGE_PARAMETER = "INVALID_PAGE_PARAMETER";
/**
 * Iterate every item of a paginated method, page by page.
 *
 * ```ts
 * for await (const env of paginate(fs.environments.read, { businessId })) …
 * ```
 */
export declare function paginate<I extends object | undefined, O>(method: PaginatedMethod<I, O>, input: I, options?: PaginateOptions): AsyncGenerator<PageItem<O>, void, undefined>;
/** Collect a paginated method into one array (bounded by `maxItems`). */
export declare function collect<I extends object | undefined, O>(method: PaginatedMethod<I, O>, input: I, options?: PaginateOptions): Promise<PageItem<O>[]>;
