import type { AnalyticsEventFeedResult } from "../types.js";
/** Which part of the event archive to read. */
export type AnalyticsDomain = "usage" | "telemetry" | "denials" | "lifecycle" | "consumer_activity" | "audit";
/** An event type, as returned in `analytics.log` rows. */
export type AnalyticsEventType = AnalyticsEventFeedResult["result"][number]["type"];
/** An environment id (a UUID). */
export type AnalyticsEnvironmentId = `${string}-${string}-${string}-${string}-${string}`;
/**
 * The time window. Either relative (`{ last: "24h" }`: a whole number of
 * minutes `m`, hours `h` or days `d` ending now) or absolute ISO-8601
 * timestamps (`to` defaults to now).
 */
export type AnalyticsRangeInput = {
    /** A whole number of minutes, hours or days ending now: "90m", "24h", "7d". */
    last: string;
} | {
    /** ISO-8601 timestamp with an offset, e.g. "2026-01-01T00:00:00Z". */
    from: string;
    /** ISO-8601 timestamp with an offset. Default: now. */
    to?: string;
};
export type AnalyticsFiltersInput = {
    /** Only this event type. It must belong to the query's `domain`. */
    type?: AnalyticsEventType;
    /** Only this caller (the `key` of an `analytics.top` row broken down by `actor_id`). */
    actorId?: string;
    /**
     * Which environment's traffic to read. Default: "production". Pass an
     * environment id for one preview environment, or "all" to combine production
     * with every preview environment.
     */
    environmentId?: "production" | "all" | AnalyticsEnvironmentId;
};
export type AnalyticsTimeseriesQuery = {
    /** Default: "usage". */
    domain?: AnalyticsDomain;
    /** Count events, or distinct callers. Default: "events". */
    metric?: "events" | "unique_actors";
    /** Bucket size. Default: "hour". */
    interval?: "hour" | "day";
    /** Default: `{ last: "24h" }`. */
    range?: AnalyticsRangeInput;
    filters?: AnalyticsFiltersInput;
};
export type AnalyticsTopQuery = {
    /** Default: "usage". */
    domain?: AnalyticsDomain;
    /** What to rank. Default: "actor_id" (callers). */
    by?: "actor_id" | "type" | "environment_id";
    /** How many rows, 1 to 50. Default: 10. */
    k?: number;
    /** Default: `{ last: "24h" }`. */
    range?: AnalyticsRangeInput;
    filters?: AnalyticsFiltersInput;
};
export type AnalyticsLatencyQuery = {
    /**
     * Which duration to measure. "latency_ms": the whole request. "upstream_ms":
     * only the time spent in the backend. "gateway_ms": the rest. Default:
     * "latency_ms".
     */
    metric?: "latency_ms" | "upstream_ms" | "gateway_ms";
    /** Up to 10 distinct values between 0 and 1. Default: [0.5, 0.95, 0.99]. */
    percentiles?: number[];
    /** Default: `{ last: "24h" }`. */
    range?: AnalyticsRangeInput;
    filters?: Omit<AnalyticsFiltersInput, "type">;
};
export type AnalyticsLogQuery = {
    /** Default: "usage". */
    domain?: AnalyticsDomain;
    /** How many rows, newest first, 1 to 100. Default: 50. */
    limit?: number;
    /** Default: `{ last: "24h" }`. */
    range?: AnalyticsRangeInput;
    filters?: AnalyticsFiltersInput;
};
/** The query each verb of `analytics.query` takes. */
export type AnalyticsVerbQueries = {
    timeseries: AnalyticsTimeseriesQuery;
    topK: AnalyticsTopQuery;
    percentiles: AnalyticsLatencyQuery;
    eventFeed: AnalyticsLogQuery;
};
export type AnalyticsVerb = keyof AnalyticsVerbQueries;
/** What an omitted field means, per verb. The CLI's help text reads these. */
export declare const ANALYTICS_QUERY_DEFAULTS: {
    readonly range: "24h";
    readonly environment: "production";
    readonly timeseries: {
        readonly domain: "usage";
        readonly metric: "events";
        readonly interval: "hour";
    };
    readonly topK: {
        readonly domain: "usage";
        readonly by: "actor_id";
        readonly k: 10;
    };
    readonly percentiles: {
        readonly domain: "usage";
        readonly metric: "latency_ms";
        readonly percentiles: readonly [0.5, 0.95, 0.99];
    };
    readonly eventFeed: {
        readonly domain: "usage";
    };
};
/**
 * Turn the query a caller wrote into the request the platform accepts: fill
 * the defaults, resolve a relative range against `now`, and apply the
 * production default. Fields this function does not know are kept, so the
 * platform, not this client, refuses a misspelt one.
 */
export declare function resolveAnalyticsQuery(verb: string, query: unknown, now?: Date): Record<string, unknown>;
type AnyVerbInput = {
    [V in AnalyticsVerb]: {
        businessId: string;
        verb: V;
        query?: AnalyticsVerbQueries[V];
    };
}[AnalyticsVerb];
export declare const analyticsOperations: {
    "analytics.timeseries": import("./define.js").OperationEntry<{
        businessId: string;
        query?: AnalyticsTimeseriesQuery | undefined;
    }, {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsTimeseriesBucket"][];
    }, {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsTimeseriesBucket"][];
    }, false>;
    "analytics.latency": import("./define.js").OperationEntry<{
        businessId: string;
        query?: AnalyticsLatencyQuery | undefined;
    }, {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsPercentileRow"][];
    }, {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsPercentileRow"][];
    }, false>;
    "analytics.top": import("./define.js").OperationEntry<{
        businessId: string;
        query?: AnalyticsTopQuery | undefined;
    }, {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsTopKRow"][];
    }, {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsTopKRow"][];
    }, false>;
    "analytics.log": import("./define.js").OperationEntry<{
        businessId: string;
        query?: AnalyticsLogQuery | undefined;
    }, {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsEventFeedRow"][];
    }, {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsEventFeedRow"][];
    }, false>;
    "analytics.query": import("./define.js").OperationEntry<AnyVerbInput, {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsEventFeedRow"][];
    } | {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsPercentileRow"][];
    } | {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsTimeseriesBucket"][];
    } | {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsTopKRow"][];
    }, {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsEventFeedRow"][];
    } | {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsPercentileRow"][];
    } | {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsTimeseriesBucket"][];
    } | {
        result: import("../generated/schemas.js").components["schemas"]["AnalyticsTopKRow"][];
    }, false>;
};
export {};
