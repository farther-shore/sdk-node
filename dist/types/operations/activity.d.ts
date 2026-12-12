/** Query parameters of `GET /businesses/{businessId}/activity`. */
export interface ActivityListQuery {
    readonly range?: {
        readonly from: string;
        readonly to: string;
    };
    readonly last?: string;
    readonly around?: string;
    readonly window?: string;
    readonly since?: string;
    readonly customer?: string;
    readonly object?: string;
    readonly type?: string;
    readonly category?: string;
    readonly environment?: string;
    readonly limit?: number;
}
export declare const activityOperations: {
    "activity.list": import("./define.js").OperationEntry<{
        businessId: string;
        query?: ActivityListQuery;
    }, {
        rows: ({
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        } | {
            kind: "request_summary";
            day: string;
            requests: number;
            source: "requests";
        })[];
        next: string | null;
        sources: {
            source: "current" | "archive" | "requests";
            as_of: string;
            complete_through: string | null;
        }[];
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
        rows: ({
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        } | {
            kind: "request_summary";
            day: string;
            requests: number;
            source: "requests";
        })[];
        next: string | null;
        sources: {
            source: "current" | "archive" | "requests";
            as_of: string;
            complete_through: string | null;
        }[];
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
    "activity.retrieve": import("./define.js").OperationEntry<{
        businessId: string;
        activityId: string;
        diff?: boolean;
        environment?: string;
    }, {
        activity: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        };
        sources: {
            source: "current" | "archive" | "requests";
            as_of: string;
            complete_through: string | null;
        }[];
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
        activity: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        };
        sources: {
            source: "current" | "archive" | "requests";
            as_of: string;
            complete_through: string | null;
        }[];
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
    "activity.trace": import("./define.js").OperationEntry<{
        businessId: string;
        activityId: string;
        environment?: string;
    }, {
        attribution: {
            status: "unavailable";
            reason: "Outcome attribution is not available yet.";
        };
        root: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        };
        nodes: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        }[];
        links: {
            parent: string;
            child: string;
            relationship: "causation";
        }[];
        sources: {
            source: "current" | "archive" | "requests";
            as_of: string;
            complete_through: string | null;
        }[];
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
        attribution: {
            status: "unavailable";
            reason: "Outcome attribution is not available yet.";
        };
        root: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        };
        nodes: {
            id: string;
            type: string;
            category: string;
            occurred_at: string;
            object_name?: {
                untrusted: string;
            };
            object_type: string;
            object_id: {
                untrusted: string;
            };
            customer_id: string | null;
            actor: unknown | null;
            summary: string;
            payload?: {
                [key: string]: unknown;
            };
            diff?: {
                [key: string]: {
                    before: unknown;
                    after: unknown;
                    changed?: true;
                };
            };
            causation_id: string | null;
        }[];
        links: {
            parent: string;
            child: string;
            relationship: "causation";
        }[];
        sources: {
            source: "current" | "archive" | "requests";
            as_of: string;
            complete_through: string | null;
        }[];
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
};
