import type { components } from "../generated/schemas.js";
/**
 * The catalog index from `analytics.catalog`: every metric, dimension, table
 * and activity in production, with its availability. Tracked events are not
 * catalog entries: `analytics.fields` lists them.
 */
export type AnalyticsCatalogIndex = components["schemas"]["AnalyticsCatalogIndex"];
/**
 * One catalog entry from `analytics.catalogEntry`, described in full: its
 * unit and grains for a metric, values for a dimension, columns for a table,
 * or the fields of an activity.
 */
export type AnalyticsCatalogEntry = components["schemas"]["AnalyticsCatalogEntry"];
/**
 * The field list from `analytics.fields`: the measures a business declares,
 * and the properties, events and event properties its backend sent in the
 * last 30 days, each with a query that charts it.
 */
export type AnalyticsFields = components["schemas"]["AnalyticsFields"];
/** The kind of a catalog entry: metric, dimension, table or activity. */
export type CatalogKind = AnalyticsCatalogEntry["kind"];
/** Options for reading the analytics catalog. */
export interface AnalyticsCatalogInput {
    /** The business whose catalog to read. */
    businessId: string;
    /** Keep only entries whose name or summary contains this text. */
    search?: string;
    /** Include names retired by a later release. */
    includeRetired?: boolean;
    /** Read the catalog as it was when this release was activated. */
    asOfRelease?: string;
    /** Read the catalog as it was at this ISO-8601 timestamp. */
    asOf?: string;
}
export declare const analyticsCatalogOperations: {
    "analytics.fields": import("./define.js").OperationEntry<{
        businessId: string;
    }, {
        fields: {
            name: string;
            kind: "measure" | "property" | "event" | "event_property";
            type: "number" | "text" | "event";
            source: "declared" | "sent";
            meter: string | null;
            event: string | null;
            reports: number;
            distinct_values: number | null;
            last_seen: string | null;
            example: string;
        }[];
        range: {
            from: string;
            to: string;
        };
        as_of: string;
        truncated: boolean;
        notes: string[];
    }, {
        fields: {
            name: string;
            kind: "measure" | "property" | "event" | "event_property";
            type: "number" | "text" | "event";
            source: "declared" | "sent";
            meter: string | null;
            event: string | null;
            reports: number;
            distinct_values: number | null;
            last_seen: string | null;
            example: string;
        }[];
        range: {
            from: string;
            to: string;
        };
        as_of: string;
        truncated: boolean;
        notes: string[];
    }, false>;
    "analytics.catalog": import("./define.js").OperationEntry<AnalyticsCatalogInput, {
        entries: ({
            kind: "metric" | "dimension" | "table" | "activity";
            name: string;
            availability: "locked";
            missing_permissions: ("account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:rbac_update" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
        } | {
            kind: "metric" | "dimension" | "table" | "activity";
            name: string;
            summary?: string;
            notes?: string[];
            availability: string;
        })[];
        notes: string[];
        as_of: string;
        range: {
            from: string;
            to: string;
        };
        retired_count: number;
    }, {
        entries: ({
            kind: "metric" | "dimension" | "table" | "activity";
            name: string;
            availability: "locked";
            missing_permissions: ("account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:rbac_update" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
        } | {
            kind: "metric" | "dimension" | "table" | "activity";
            name: string;
            summary?: string;
            notes?: string[];
            availability: string;
        })[];
        notes: string[];
        as_of: string;
        range: {
            from: string;
            to: string;
        };
        retired_count: number;
    }, false>;
    "analytics.catalogEntry": import("./define.js").OperationEntry<AnalyticsCatalogInput & {
        kind: CatalogKind;
        name: string;
    }, {
        kind: "metric" | "dimension" | "table" | "activity";
        name: string;
        availability: "locked";
        missing_permissions: ("account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:rbac_update" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "metric";
        unit: string;
        aggregation: string;
        additivity: "additive" | "semi_additive" | "non_additive";
        grains: ("hour" | "day" | "week" | "month" | "none")[];
        max_range_days: {
            [key: string]: number;
        };
        allowed_dimensions: string[];
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "dimension";
        quasiIdentifier: boolean;
        values: {
            value: string | number;
            name: string;
            measures?: string[];
            available_since_release_id: string | null;
            retired_after_release_id: string | null;
            availability: string;
        }[];
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "table";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            queryable: boolean;
            redacted?: boolean;
            description: string;
        }[];
        retention: {
            kind: "days" | "months" | "business_lifetime" | "forever";
            value?: number;
        };
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "activity";
        category: string;
        object_type: string;
        summary_template: string;
        example_payload: {
            [key: string]: unknown;
        };
    }, {
        kind: "metric" | "dimension" | "table" | "activity";
        name: string;
        availability: "locked";
        missing_permissions: ("account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:rbac_update" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "customer_notice:send" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "metric";
        unit: string;
        aggregation: string;
        additivity: "additive" | "semi_additive" | "non_additive";
        grains: ("hour" | "day" | "week" | "month" | "none")[];
        max_range_days: {
            [key: string]: number;
        };
        allowed_dimensions: string[];
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "dimension";
        quasiIdentifier: boolean;
        values: {
            value: string | number;
            name: string;
            measures?: string[];
            available_since_release_id: string | null;
            retired_after_release_id: string | null;
            availability: string;
        }[];
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "table";
        columns: {
            name: string;
            type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
            queryable: boolean;
            redacted?: boolean;
            description: string;
        }[];
        retention: {
            kind: "days" | "months" | "business_lifetime" | "forever";
            value?: number;
        };
    } | {
        name: string;
        description: string;
        notes?: string[];
        availability: string;
        trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
        freshness: string;
        example: string;
        kind: "activity";
        category: string;
        object_type: string;
        summary_template: string;
        example_payload: {
            [key: string]: unknown;
        };
    }, false>;
};
