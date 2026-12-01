/** Documentation page kinds recognized by search. */
export declare const DOCS_KINDS: readonly ["guide", "how-to", "concept", "operation", "command", "symbol", "reference"];
/** Category of a documentation page. Pass it to `searchDocs` to limit results to that kind of page. */
export type DocsKind = (typeof DOCS_KINDS)[number];
/** A matching documentation section or whole page. */
export type DocsSearchResult = {
    /** Docs page path, e.g. `cookbook/add-trial`. */
    page: string;
    /** Heading anchor, or null for a whole-page result. */
    section?: string | null;
    collection?: string;
    /** Documentation kind of the matching page. */
    kind?: DocsKind;
    title: string;
    /** A short passage of the page that matches the query. */
    excerpt: string;
    /** Every `fs.<namespace>.<method>` the matching passage names. */
    methods: string[];
};
/**
 * The answer: the matching pages, or why there are none.
 *
 * - `invalid`: the query or one of its search options is invalid.
 * - `limited`: too many searches from this client; retry after
 *   `retryAfterSeconds` when the platform names it.
 * - `unavailable`: search is not answering right now (or the request failed).
 */
export type DocsSearchAnswer = {
    ok: true;
    results: DocsSearchResult[];
} | {
    ok: false;
    reason: "invalid" | "limited" | "unavailable";
    retryAfterSeconds?: number;
};
/** A search gives up after this long (the platform allows itself 15 s). */
export declare const DOCS_SEARCH_TIMEOUT_MS = 20000;
/**
 * Search the platform docs. Needs no credential; never throws (a failed
 * request answers `unavailable`).
 *
 * ```ts
 * const answer = await searchDocs({
 *   baseUrl: "https://core.farthershore.com",
 *   query: "add a free trial",
 * });
 * if (answer.ok) for (const hit of answer.results) console.log(hit.page);
 * ```
 */
export declare function searchDocs(options: {
    /** The platform API origin (the same `baseUrl` a transport uses). */
    baseUrl: string;
    query: string;
    /** Number of results, from 1 to 20. Defaults to 8. */
    limit?: number;
    collection?: string;
    kind?: DocsSearchResult["kind"];
    fetch?: typeof fetch;
    signal?: AbortSignal;
}): Promise<DocsSearchAnswer>;
