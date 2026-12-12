import type { components } from "../generated/schemas.js";
/** Closed analytics query. The platform validates metric and dimension names. */
export interface AnalyticsQueryV2Input {
    metrics: {
        name: string;
        params?: Record<string, string>;
    }[];
    by?: string[];
    where?: {
        dimension: string;
        op: "=" | "!=" | "in" | "not_in" | "<" | "<=" | ">" | ">=";
        value: string | number | boolean | (string | number | boolean)[];
    }[];
    grain: "hour" | "day" | "week" | "month" | "none";
    range: string | {
        from: string;
        to: string;
    };
    tz?: string;
    compare?: string;
    detect?: "change";
    order?: {
        by: string;
        direction: "asc" | "desc";
    };
    limit?: number;
}
/** Analytics result rows, freshness, suppression and structured query notes. */
export type AnalyticsQueryV2Result = components["schemas"]["AnalyticsResponseV2"];
/** Customer path inputs mirror the public wire contract without a private package dependency. */
interface AnalyticsPathInput {
    by?: string[];
    range: string | {
        from: string;
        to: string;
    };
    tz?: string;
}
/** Ordered customer steps and the maximum elapsed time allowed for conversion. */
export interface AnalyticsFunnelInput extends AnalyticsPathInput {
    steps: string[];
    window: string;
}
/** Customer entry and return steps grouped into calendar periods. */
export interface AnalyticsCohortInput extends AnalyticsPathInput {
    start: string;
    return: string;
    grain: "day" | "week" | "month";
    periods: number;
}
/** Recent request rows to read: an absolute or relative time range, the columns to return, filters, an optional customer, a page size and a continuation cursor (a cursor needs the same absolute range). */
export type AnalyticsRequestsInput = components["schemas"]["RequestRowsRequest"];
/** One page of request rows in the requested columns, with the cursor for the next page when more rows exist. */
export type AnalyticsRequestsResult = components["schemas"]["RequestRowsResponse"];
export declare const analyticsQueryOperations: {
    "analytics.requests": import("./define.js").OperationEntry<{
        businessId: string;
        query: AnalyticsRequestsInput;
    }, {
        kind: "request_rows";
        rows: {
            occurred_at?: string | null;
            request_id?: string | null;
            route_key?: string | null;
            status_code?: number | null;
            status_class?: string | null;
            decision?: ("allow" | "deny") | null;
            deny_reason?: string | null;
            latency_ms?: number | null;
            upstream_ms?: number | null;
            gateway_ms?: number | null;
            plan_key?: string | null;
            caller?: string | null;
        }[];
        next_cursor: string | null;
        as_of: string;
        complete_through: string | null;
        scannedBytes: number;
        notes: {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:rbac_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        }[];
    }, {
        kind: "request_rows";
        rows: {
            occurred_at?: string | null;
            request_id?: string | null;
            route_key?: string | null;
            status_code?: number | null;
            status_class?: string | null;
            decision?: ("allow" | "deny") | null;
            deny_reason?: string | null;
            latency_ms?: number | null;
            upstream_ms?: number | null;
            gateway_ms?: number | null;
            plan_key?: string | null;
            caller?: string | null;
        }[];
        next_cursor: string | null;
        as_of: string;
        complete_through: string | null;
        scannedBytes: number;
        notes: {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:rbac_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        }[];
    }, false>;
    "analytics.funnel": import("./define.js").OperationEntry<{
        businessId: string;
        query: AnalyticsFunnelInput;
    }, {
        query_id: string;
        scannedBytes: number;
        as_of: string;
        complete_through: {
            [key: string]: string;
        };
        tz: string;
        range: {
            from: string;
            to: string;
        };
        grain: "hour" | "day" | "week" | "month" | "none";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            unit: string;
        }[];
        rows: (string | number | boolean | null)[][];
        suppressed?: boolean[][];
        rolled_up?: string[][];
        truncated: boolean;
        next: string | null;
        notes: (string | {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:rbac_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        })[];
        detections?: {
            metric: string;
            group: {
                [key: string]: string | number | boolean | null;
            };
            at: string;
            before: number;
            after: number;
            confidence: number;
        }[];
    }, {
        query_id: string;
        scannedBytes: number;
        as_of: string;
        complete_through: {
            [key: string]: string;
        };
        tz: string;
        range: {
            from: string;
            to: string;
        };
        grain: "hour" | "day" | "week" | "month" | "none";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            unit: string;
        }[];
        rows: (string | number | boolean | null)[][];
        suppressed?: boolean[][];
        rolled_up?: string[][];
        truncated: boolean;
        next: string | null;
        notes: (string | {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:rbac_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        })[];
        detections?: {
            metric: string;
            group: {
                [key: string]: string | number | boolean | null;
            };
            at: string;
            before: number;
            after: number;
            confidence: number;
        }[];
    }, false>;
    "analytics.cohorts": import("./define.js").OperationEntry<{
        businessId: string;
        query: AnalyticsCohortInput;
    }, {
        query_id: string;
        scannedBytes: number;
        as_of: string;
        complete_through: {
            [key: string]: string;
        };
        tz: string;
        range: {
            from: string;
            to: string;
        };
        grain: "hour" | "day" | "week" | "month" | "none";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            unit: string;
        }[];
        rows: (string | number | boolean | null)[][];
        suppressed?: boolean[][];
        rolled_up?: string[][];
        truncated: boolean;
        next: string | null;
        notes: (string | {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:rbac_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        })[];
        detections?: {
            metric: string;
            group: {
                [key: string]: string | number | boolean | null;
            };
            at: string;
            before: number;
            after: number;
            confidence: number;
        }[];
    }, {
        query_id: string;
        scannedBytes: number;
        as_of: string;
        complete_through: {
            [key: string]: string;
        };
        tz: string;
        range: {
            from: string;
            to: string;
        };
        grain: "hour" | "day" | "week" | "month" | "none";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            unit: string;
        }[];
        rows: (string | number | boolean | null)[][];
        suppressed?: boolean[][];
        rolled_up?: string[][];
        truncated: boolean;
        next: string | null;
        notes: (string | {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:rbac_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        })[];
        detections?: {
            metric: string;
            group: {
                [key: string]: string | number | boolean | null;
            };
            at: string;
            before: number;
            after: number;
            confidence: number;
        }[];
    }, false>;
    "analytics.query": import("./define.js").OperationEntry<{
        businessId: string;
        query: AnalyticsQueryV2Input;
    }, {
        query_id: string;
        scannedBytes: number;
        as_of: string;
        complete_through: {
            [key: string]: string;
        };
        tz: string;
        range: {
            from: string;
            to: string;
        };
        grain: "hour" | "day" | "week" | "month" | "none";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            unit: string;
        }[];
        rows: (string | number | boolean | null)[][];
        suppressed?: boolean[][];
        rolled_up?: string[][];
        truncated: boolean;
        next: string | null;
        notes: (string | {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:rbac_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        })[];
        detections?: {
            metric: string;
            group: {
                [key: string]: string | number | boolean | null;
            };
            at: string;
            before: number;
            after: number;
            confidence: number;
        }[];
    }, {
        query_id: string;
        scannedBytes: number;
        as_of: string;
        complete_through: {
            [key: string]: string;
        };
        tz: string;
        range: {
            from: string;
            to: string;
        };
        grain: "hour" | "day" | "week" | "month" | "none";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            unit: string;
        }[];
        rows: (string | number | boolean | null)[][];
        suppressed?: boolean[][];
        rolled_up?: string[][];
        truncated: boolean;
        next: string | null;
        notes: (string | {
            code: "unknown_metric" | "unknown_dimension" | "unknown_meter" | "unknown_environment" | "unknown_release" | "range_too_large" | "too_many_groups" | "budget_exceeded" | "query_limit_exceeded" | "forbidden_field" | "forbidden_permission" | "not_yet_complete" | "allowed_only" | "customers_partially_identified" | "unsupported_query" | "analytics_unavailable" | "unknown_step" | "mixed_step_sources";
            message: string;
            missing_permissions?: ("agent:configure" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "agent:read" | "analytics_retention:update" | "analytics:read" | "billing:read" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:read" | "auth_context:issue" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "account_erasure:request" | "account_erasure:read" | "personal_data:export" | "platform_legal:read" | "platform_legal:accept" | "business:create" | "business:compile" | "business:delete" | "business:docs_update" | "business:rbac_update" | "business:cors_update" | "business:preview_env_update" | "business:publish" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:ownership_transfer" | "organization:read" | "organization:manage_networks" | "organization:manage_billing" | "organization_role:read" | "organization_role:create" | "organization_role:update" | "organization_role:delete" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "plan:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            did_you_mean: string[];
            valid_values: string[];
            steps?: {
                activity: string[];
                requests_and_events: string[];
            };
            hint: string;
        })[];
        detections?: {
            metric: string;
            group: {
                [key: string]: string | number | boolean | null;
            };
            at: string;
            before: number;
            after: number;
            confidence: number;
        }[];
    }, false>;
};
export {};
