/**
 * How long analytics records of one kind are kept: a number of days or
 * months, forever, or for as long as the business exists.
 */
export type AnalyticsRetentionWindow = {
    kind: "days" | "months";
    value: number;
} | {
    kind: "forever" | "business_lifetime";
};
/**
 * Retention for every analytics table of a business, from
 * `analytics.retention.read`: the platform default, the business's shorter
 * override (or `null`), and the window in effect.
 */
export type AnalyticsRetentionList = {
    tables: Array<{
        table: string;
        default: AnalyticsRetentionWindow;
        override: AnalyticsRetentionWindow | null;
        effective: AnalyticsRetentionWindow;
        adjustable: boolean;
    }>;
};
export declare const analyticsOperations: {
    "analytics.retention.read": import("./define.js").OperationEntry<{
        businessId: string;
    }, AnalyticsRetentionList, AnalyticsRetentionList, false>;
    "analytics.retention.update": import("./define.js").OperationEntry<{
        businessId: string;
        table: string;
        retention: {
            kind: "days" | "months";
            value: number;
        };
    }, void, void, false>;
    "analytics.retention.reset": import("./define.js").OperationEntry<{
        businessId: string;
        table: string;
    }, void, void, false>;
};
