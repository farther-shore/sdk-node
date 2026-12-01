import type { CallOptions, ListQuery } from "../operations/define.js";
import type { BusinessSummary, EnvironmentListResult, EnvironmentSummary } from "../types.js";
/** What the business lookups call. `fs` satisfies it. */
export type BusinessListSource = {
    businesses: {
        list(input: {
            limit: number;
            offset: number;
            query?: ListQuery;
        }, options?: CallOptions): Promise<readonly BusinessSummary[]>;
    };
};
/** What the environment lookups call. `fs` satisfies it. */
export type EnvironmentListSource = {
    environments: {
        read(input: {
            businessId: string;
            limit: number;
            offset: number;
            query?: ListQuery;
        }, options?: CallOptions): Promise<EnvironmentListResult>;
    };
};
export type RefSource = BusinessListSource & EnvironmentListSource;
export type LookupOptions = {
    signal?: AbortSignal;
};
/**
 * Whether `ref` names a business: its id, its name (case-insensitive), or a
 * runtime/portal hostname or the hostname's first label.
 */
export declare function findBusinessByRef<B extends {
    id: string;
    name: string;
    runtimeHostname?: string | null;
    portalHostname?: string | null;
}>(businesses: readonly B[], ref: string): B | undefined;
/**
 * Walk the caller's business list up to the page cap. `complete` is false
 * when the walk stopped at the cap with the last page still full.
 */
export declare function listAllBusinesses(source: BusinessListSource, query?: ListQuery, options?: LookupOptions): Promise<{
    businesses: BusinessSummary[];
    complete: boolean;
}>;
/**
 * Paged business-ref lookup:
 *   - `matched`: the ref names this business (sound at any page depth);
 *   - `absent`: PROVEN absence — the FIRST page came back short, so one
 *     request saw the whole list. A short page deeper in the walk is not
 *     proof: a row deleted between two fetches shifts the window;
 *   - `inconclusive`: no proof either way (page cap, or a deep short page).
 */
export declare function findBusinessPaged(source: BusinessListSource, ref: string, options?: LookupOptions): Promise<{
    outcome: "matched";
    business: BusinessSummary;
} | {
    outcome: "absent";
} | {
    outcome: "inconclusive";
}>;
/** Every environment of a business (the server's own paging, to the end). */
export declare function listAllEnvironments(source: EnvironmentListSource, businessId: string, query?: ListQuery, options?: LookupOptions): Promise<EnvironmentSummary[]>;
/** Resolve a business id, slug, name or hostname to the business id. */
export declare function resolveBusiness(source: BusinessListSource, ref: string, options?: LookupOptions): Promise<string>;
/** Resolve an environment name (case-insensitive) or id to its row. */
export declare function resolveEnvironment(source: EnvironmentListSource, businessId: string, ref: string, options?: LookupOptions): Promise<EnvironmentSummary>;
