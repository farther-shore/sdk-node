export type paths = Record<string, never>;
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        AcceptedBusinessContract: {
            business: {
                /**
                 * @default public
                 * @enum {string}
                 */
                visibility: "public" | "private";
            };
            gateway: {
                authHeader: string;
                upstreamAuth: {
                    /** @enum {string} */
                    type: "none" | "static_bearer";
                };
            };
            /**
             * @default {
             *       "meters": []
             *     }
             */
            metering: {
                /** @default [] */
                meters: {
                    key: string;
                    displayKey?: string;
                    display: string;
                    unit?: string;
                    routeDefault?: number;
                    /** @enum {string} */
                    enforcementType: "exact_pre_request" | "estimated_then_settled" | "postpaid" | "strict_concurrency";
                    /**
                     * @default COUNT
                     * @enum {string}
                     */
                    aggregation: "SUM" | "COUNT" | "LATEST";
                    /**
                     * @default billing_period
                     * @enum {string}
                     */
                    window: "minute" | "hour" | "day" | "month" | "billing_period";
                    valueProperty?: string;
                    groupBy?: string[];
                    eventCode?: string;
                    /** @enum {string} */
                    tokenCategory?: "input" | "output" | "total" | "cached_read_input" | "cache_creation_input" | "context" | "max_output" | "estimated_output" | "actual_output" | "streaming_output";
                    /** @enum {string} */
                    reserveStrategy?: "reserve_max" | "estimate" | "count_actual";
                    reserveCeiling?: number;
                    pairsWith?: string;
                }[];
            };
            backend?: {
                [key: string]: {
                    name?: string;
                    slug?: string;
                    /**
                     * @default {
                     *       "mode": "direct"
                     *     }
                     */
                    transport: {
                        /**
                         * @default direct
                         * @enum {string}
                         */
                        mode: "direct" | "tunnel";
                        /** @enum {string} */
                        runner?: "embedded" | "sidecar";
                    };
                    /**
                     * @default {
                     *       "required": true
                     *     }
                     */
                    verification: {
                        /**
                         * @default true
                         * @constant
                         */
                        required: true;
                    };
                    meters?: string[];
                    default?: boolean;
                };
            };
            usage?: {
                meters: {
                    [key: string]: {
                        selector?: string;
                        measures: string[];
                        rating?: {
                            /** @constant */
                            source: "fixed";
                            rates: {
                                [key: string]: {
                                    [key: string]: number;
                                };
                            };
                        } | {
                            /** @constant */
                            source: "provider_catalog";
                            catalog: string;
                            /**
                             * @default pass_through
                             * @enum {string}
                             */
                            pricePolicy: "pass_through" | "markup";
                            markupPercent?: number;
                            marginMicros?: number;
                        };
                    };
                };
            };
            usagePricing?: never;
            routeCatalog?: {
                [key: string]: {
                    description?: string;
                    routes: {
                        /** @enum {string} */
                        method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD" | "OPTIONS";
                        path: string;
                        actionId?: string;
                        permissionSubject?: string;
                        permissionVerb?: string;
                        actionMeta?: {
                            /** @enum {string} */
                            kind: "query" | "mutation";
                            title?: string;
                            actorType?: string;
                            subject?: {
                                type: string;
                                /** @enum {string} */
                                from: "header" | "path_param";
                                name: string;
                            };
                            /** @enum {string} */
                            audit: "none" | "metadata" | "full";
                            resource?: {
                                resource: string;
                                /** @enum {string} */
                                effect: "create" | "delete";
                            };
                        };
                        unmetered?: boolean;
                        metering?: {
                            defaults?: {
                                [key: string]: number;
                            };
                            reports?: string[];
                            onStatusCodes?: string | number[];
                            postStreamBilling?: boolean;
                        };
                        inheritDefaultMeters?: boolean;
                        backend?: string;
                        limits?: {
                            /** @default requests */
                            dimension: string;
                            window: {
                                /** @constant */
                                type: "named";
                                /** @enum {string} */
                                name: "second" | "minute" | "hour" | "day" | "week" | "month";
                            } | {
                                /** @constant */
                                type: "custom";
                                seconds: number;
                                label?: string;
                            };
                            capacity: number;
                            /**
                             * @default enforce
                             * @enum {string}
                             */
                            enforcement: "enforce" | "track";
                            /** @enum {string} */
                            strategy?: "fixed_window" | "sliding_window" | "token_bucket";
                            bucketCapacity?: number;
                            refillRatePerSecond?: number;
                        }[];
                        policy?: {
                            /** @enum {string} */
                            authMode?: "public" | "required";
                            timeoutMs?: number;
                            idleTimeoutMs?: number;
                            retry?: {
                                maxAttempts: number;
                                retryOn: ("network" | "5xx")[];
                                backoff: {
                                    base: number;
                                    max: number;
                                    jitter: number;
                                };
                                budgetRatio: number;
                            };
                            /** @enum {string} */
                            subject?: "member" | "service";
                            surfaces?: ("ui" | "api" | "agent" | "webhook" | "cli")[];
                            hidden?: boolean;
                        };
                    }[];
                };
            };
            permissions?: {
                subject: string;
                /** @default [] */
                verbs: string[];
                escalatory?: string[];
                description?: string;
            }[];
            /** @default [] */
            resources: {
                name: string;
                display?: string;
                /**
                 * @default subscription
                 * @enum {string}
                 */
                scope: "subscription" | "subject";
                subjectType?: string;
                /**
                 * @default reported
                 * @enum {string}
                 */
                countSource: "reported" | "action_inferred";
            }[];
            /**
             * @default {
             *       "cleanup": {
             *         "enabled": false,
             *         "mode": "report"
             *       },
             *       "change_approval": {
             *         "auto_merge_max_risk": "none",
             *         "require_human_for": [
             *           "economic_risk",
             *           "blocking"
             *         ]
             *       }
             *     }
             */
            policies: {
                /**
                 * @default {
                 *       "enabled": false,
                 *       "mode": "report"
                 *     }
                 */
                cleanup: {
                    /** @default false */
                    enabled: boolean;
                    /**
                     * @default report
                     * @enum {string}
                     */
                    mode: "report" | "pull_request";
                };
                /**
                 * @default {
                 *       "auto_merge_max_risk": "none",
                 *       "require_human_for": [
                 *         "economic_risk",
                 *         "blocking"
                 *       ]
                 *     }
                 */
                change_approval: {
                    /**
                     * @default none
                     * @enum {string}
                     */
                    auto_merge_max_risk: "none" | "safe" | "non_blocking";
                    /**
                     * @default [
                     *       "economic_risk",
                     *       "blocking"
                     *     ]
                     */
                    require_human_for: ("safe" | "non_blocking" | "economic_risk" | "blocking")[];
                };
            };
            customer_context?: {
                portal_auth?: {
                    /** @enum {string} */
                    strategy: "hosted" | "test-personas";
                };
            };
            frontend?: never;
            /**
             * @default {
             *       "subscriberChangePolicy": {
             *         "default": "period_end",
             *         "when": {
             *           "price_increase": "period_end",
             *           "price_decrease": "immediate",
             *           "route_grant_added": "immediate",
             *           "route_grant_removed": "period_end",
             *           "limit_increased": "immediate",
             *           "limit_reduced": "period_end",
             *           "credit_increased": "immediate",
             *           "credit_reduced": "period_end",
             *           "rating_changed": "period_end"
             *         },
             *         "allowImmediatePriceIncrease": false,
             *         "allowImmediateEntitlementReduction": false
             *       }
             *     }
             */
            billing: {
                applyLimitUpgradesInstantly?: boolean;
                /**
                 * @default {
                 *       "default": "period_end",
                 *       "when": {
                 *         "price_increase": "period_end",
                 *         "price_decrease": "immediate",
                 *         "route_grant_added": "immediate",
                 *         "route_grant_removed": "period_end",
                 *         "limit_increased": "immediate",
                 *         "limit_reduced": "period_end",
                 *         "credit_increased": "immediate",
                 *         "credit_reduced": "period_end",
                 *         "rating_changed": "period_end"
                 *       },
                 *       "allowImmediatePriceIncrease": false,
                 *       "allowImmediateEntitlementReduction": false
                 *     }
                 */
                subscriberChangePolicy: {
                    /**
                     * @default period_end
                     * @enum {string}
                     */
                    default: "immediate" | "period_end";
                    /**
                     * @default {
                     *       "price_increase": "period_end",
                     *       "price_decrease": "immediate",
                     *       "route_grant_added": "immediate",
                     *       "route_grant_removed": "period_end",
                     *       "limit_increased": "immediate",
                     *       "limit_reduced": "period_end",
                     *       "credit_increased": "immediate",
                     *       "credit_reduced": "period_end",
                     *       "rating_changed": "period_end"
                     *     }
                     */
                    when: {
                        /** @enum {string} */
                        price_increase?: "immediate" | "period_end";
                        /** @enum {string} */
                        price_decrease?: "immediate" | "period_end";
                        /** @enum {string} */
                        route_grant_added?: "immediate" | "period_end";
                        /** @enum {string} */
                        route_grant_removed?: "immediate" | "period_end";
                        /** @enum {string} */
                        limit_increased?: "immediate" | "period_end";
                        /** @enum {string} */
                        limit_reduced?: "immediate" | "period_end";
                        /** @enum {string} */
                        credit_increased?: "immediate" | "period_end";
                        /** @enum {string} */
                        credit_reduced?: "immediate" | "period_end";
                        /** @enum {string} */
                        rating_changed?: "immediate" | "period_end";
                    };
                    /** @default false */
                    allowImmediatePriceIncrease: boolean;
                    /** @default false */
                    allowImmediateEntitlementReduction: boolean;
                };
            };
            plans: {
                key: string;
                name: string;
                description?: string;
                details?: string[];
                /** @default [] */
                meters: {
                    dimension: string;
                    /**
                     * @default linear
                     * @enum {string}
                     */
                    kind: "linear" | "active_count" | "event_count";
                }[];
                /** @default 0 */
                recurring_fee_cents: number;
                /** @enum {string} */
                billing_interval?: "month" | "year";
                /** @default 0 */
                trial_days: number;
                /** @default [] */
                limits: {
                    dimension: string;
                    window: {
                        /** @constant */
                        type: "named";
                        /** @enum {string} */
                        name: "second" | "minute" | "hour" | "day" | "week" | "month";
                    } | {
                        /** @constant */
                        type: "custom";
                        seconds: number;
                        label?: string;
                    };
                    capacity: number;
                    /** @enum {string} */
                    enforcement?: "enforce" | "track";
                    warnAt?: number;
                    /** @enum {string} */
                    strategy?: "fixed_window" | "sliding_window" | "token_bucket";
                    bucketCapacity?: number;
                    refillRatePerSecond?: number;
                    scope?: {
                        endpoint?: string;
                        apiKey?: string;
                        workspace?: string;
                        region?: string;
                        actor?: {
                            /** @enum {string} */
                            kind: "member" | "service_account";
                        };
                    };
                    acknowledgeUnreachable?: boolean;
                }[];
                routeGrants?: string[];
                frontendIntegrationGrants?: string[];
                /** @default {} */
                resource_limits: {
                    [key: string]: number;
                };
                /** @default true */
                selfServeEnabled: boolean;
                capacity?: {
                    maxInputTokens?: number;
                    maxOutputTokens?: number;
                    maxContextTokens?: number;
                    maxPayloadBytes?: number;
                    /**
                     * @default enforce
                     * @enum {string}
                     */
                    enforcement: "enforce" | "track";
                    /**
                     * @default open
                     * @enum {string}
                     */
                    failMode: "open" | "closed";
                    /** @enum {string} */
                    tokenCountSource?: "declared" | "estimated";
                    scope?: {
                        endpoint?: string;
                        apiKey?: string;
                        workspace?: string;
                        region?: string;
                        actor?: {
                            /** @enum {string} */
                            kind: "member" | "service_account";
                        };
                    };
                };
                archive?: {
                    /** Format: date-time */
                    at?: string;
                    transitionTo?: string;
                    /**
                     * @default auto
                     * @enum {string}
                     */
                    strategy: "auto" | "explicit" | "block";
                };
            }[];
            /**
             * @default {
             *       "breaking_changes": {
             *         "require_deprecation_window_days": 0,
             *         "require_successor_route": false
             *       }
             *     }
             */
            lifecycle: {
                /**
                 * @default {
                 *       "require_deprecation_window_days": 0,
                 *       "require_successor_route": false
                 *     }
                 */
                breaking_changes: {
                    /** @default 0 */
                    require_deprecation_window_days: number;
                    /** @default false */
                    require_successor_route: boolean;
                };
            };
            ephemeral?: {
                defaultPlan?: string;
            };
        };
        ActivityListResponse: {
            rows: ({
                id: string;
                type: string;
                category: string;
                /** Format: date-time */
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
                        /** @constant */
                        changed?: true;
                    };
                };
                causation_id: string | null;
            } | {
                /** @constant */
                kind: "request_summary";
                day: string;
                requests: number;
                /** @constant */
                source: "requests";
            })[];
            next: string | null;
            sources: {
                /** @enum {string} */
                source: "current" | "archive" | "requests";
                /** Format: date-time */
                as_of: string;
                complete_through: string | null;
            }[];
            notes: {
                /** @enum {string} */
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
        };
        ActivityRetrieveResponse: {
            activity: {
                id: string;
                type: string;
                category: string;
                /** Format: date-time */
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
                        /** @constant */
                        changed?: true;
                    };
                };
                causation_id: string | null;
            };
            sources: {
                /** @enum {string} */
                source: "current" | "archive" | "requests";
                /** Format: date-time */
                as_of: string;
                complete_through: string | null;
            }[];
            notes: {
                /** @enum {string} */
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
        };
        ActivityTraceResponse: {
            attribution: {
                /** @constant */
                status: "unavailable";
                /** @constant */
                reason: "Outcome attribution is not available yet.";
            };
            root: {
                id: string;
                type: string;
                category: string;
                /** Format: date-time */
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
                        /** @constant */
                        changed?: true;
                    };
                };
                causation_id: string | null;
            };
            nodes: {
                id: string;
                type: string;
                category: string;
                /** Format: date-time */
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
                        /** @constant */
                        changed?: true;
                    };
                };
                causation_id: string | null;
            }[];
            links: {
                parent: string;
                child: string;
                /** @constant */
                relationship: "causation";
            }[];
            sources: {
                /** @enum {string} */
                source: "current" | "archive" | "requests";
                /** Format: date-time */
                as_of: string;
                complete_through: string | null;
            }[];
            notes: {
                /** @enum {string} */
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
        };
        Agent: {
            id: string;
            role: string;
            enabled: boolean;
            config: components["schemas"]["AgentConfig"];
            lastRunAt: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        AgentAction: {
            kind: string;
            /** @enum {string} */
            status: "pending" | "executed" | "denied" | "failed";
            launchIndex: number;
            summary: string | null;
            reason: string | null;
            /** Format: date-time */
            createdAt: string;
        };
        AgentCatalogEntry: {
            /** @enum {string} */
            kind: "prompt" | "skill";
            key: string;
            version: number;
            /** @enum {string} */
            status: "active" | "retired" | "rolled_back";
            /** @enum {string} */
            createdBy: "platform" | "agent";
            reason: string | null;
            launches: number;
            badLaunches: number;
            avgScore: number | null;
            /** Format: date-time */
            createdAt: string;
        };
        AgentConfig: {
            cadenceMinutes?: number;
            tone?: string;
            maxOutreachPerRun?: number;
            deepEveryNRuns?: number;
            focus?: string;
            competitorSeeds?: string[];
            selfEvolve?: boolean;
            appealsEnabled?: boolean;
            outreachEnabled?: boolean;
            notifyEnabled?: boolean;
            callCaps?: {
                search?: number;
                fetch?: number;
            };
        };
        AgentLaunch: {
            promptKey: string;
            promptVersion: number | null;
            skillRefs: {
                key: string;
                version: number | null;
            }[];
            tools: string[];
            actor: boolean;
            /** @enum {string} */
            outcome: "ok" | "degraded" | "error";
            proposedActions: number;
            actionsExecuted: number;
            tokensIn: number;
            tokensOut: number;
            score: number | null;
            round: number;
            appealed: boolean;
            appealGranted: boolean;
            grantedDelta: number | null;
            note: string | null;
        };
        AgentList: {
            agents: components["schemas"]["Agent"][];
            availableRoles: string[];
        };
        AgentRun: {
            id: string;
            /** @enum {string} */
            status: "queued" | "dispatched" | "succeeded" | "failed" | "stale";
            /** @enum {string} */
            trigger: "tick" | "manual";
            dispatchedAt: string | null;
            finishedAt: string | null;
            errorCode: string | null;
            errorMessage: string | null;
            /** Format: date-time */
            createdAt: string;
        };
        AgentRunDetail: {
            run: {
                id: string;
                /** @enum {string} */
                status: "queued" | "dispatched" | "succeeded" | "failed" | "stale";
                /** @enum {string} */
                trigger: "tick" | "manual";
                dispatchedAt: string | null;
                finishedAt: string | null;
                errorCode: string | null;
                errorMessage: string | null;
                /** Format: date-time */
                createdAt: string;
                degraded: boolean;
                result: {
                    [key: string]: unknown;
                } | null;
                trace: {
                    [key: string]: unknown;
                } | null;
            };
            launches: components["schemas"]["AgentLaunch"][];
            actions: components["schemas"]["AgentAction"][];
        };
        AgentStatus: {
            id: string;
            role: string;
            enabled: boolean;
            config: components["schemas"]["AgentConfig"];
            lastRunAt: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
            recentRuns: components["schemas"]["AgentRun"][];
            usage: {
                tokensIn: number;
                tokensOut: number;
                actionsCount: number;
            };
            catalog: components["schemas"]["AgentCatalogEntry"][];
        };
        AnalyticsCatalogEntry: {
            /** @enum {string} */
            kind: "metric" | "dimension" | "table" | "activity" | "event";
            name: string;
            /** @constant */
            availability: "locked";
            missing_permissions: ("account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:rbac_update" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
        } | ({
            name: string;
            description: string;
            notes?: string[];
            availability: string;
            /** @enum {string} */
            trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
            freshness: string;
            example: string;
            /** @constant */
            kind: "metric";
            unit: string;
            aggregation: string;
            /** @enum {string} */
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
            /** @enum {string} */
            trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
            freshness: string;
            example: string;
            /** @constant */
            kind: "dimension";
            /** @default false */
            quasiIdentifier: boolean;
            values: {
                value: string | number;
                name: string;
                available_since_release_id: string | null;
                retired_after_release_id: string | null;
                availability: string;
            }[];
        } | {
            name: string;
            description: string;
            notes?: string[];
            availability: string;
            /** @enum {string} */
            trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
            freshness: string;
            example: string;
            /** @constant */
            kind: "table";
            columns: {
                name: string;
                /** @enum {string} */
                type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
                queryable: boolean;
                redacted?: boolean;
                description: string;
            }[];
            retention: {
                /** @enum {string} */
                kind: "days" | "months" | "business_lifetime" | "forever";
                value?: number;
            };
        } | {
            name: string;
            description: string;
            notes?: string[];
            availability: string;
            /** @enum {string} */
            trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
            freshness: string;
            example: string;
            /** @constant */
            kind: "activity";
            category: string;
            object_type: string;
            summary_template: string;
            example_payload: {
                [key: string]: unknown;
            };
        } | {
            name: string;
            description: string;
            notes?: string[];
            availability: string;
            /** @enum {string} */
            trust: "measured" | "reported" | "allocated" | "mirrored" | "derived" | "declared";
            freshness: string;
            example: string;
            /** @constant */
            kind: "event";
            slot_map_version: number;
            properties: {
                key: string;
                type: string;
                slot: string | null;
                availability?: string;
                privacy?: string;
                unit?: string;
                values?: string[];
            }[];
        });
        AnalyticsCatalogIndex: {
            entries: ({
                /** @enum {string} */
                kind: "metric" | "dimension" | "table" | "activity" | "event";
                name: string;
                /** @constant */
                availability: "locked";
                missing_permissions: ("account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:rbac_update" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            } | {
                /** @enum {string} */
                kind: "metric" | "dimension" | "table" | "activity" | "event";
                name: string;
                summary?: string;
                notes?: string[];
                availability: string;
            })[];
            notes: string[];
            /** Format: date-time */
            as_of: string;
            range: {
                /** Format: date-time */
                from: string;
                /** Format: date-time */
                to: string;
            };
            retired_count: number;
        };
        AnalyticsResponseV2: {
            query_id: string;
            scannedBytes: number;
            /** Format: date-time */
            as_of: string;
            complete_through: {
                [key: string]: string;
            };
            tz: string;
            range: {
                /** Format: date-time */
                from: string;
                /** Format: date-time */
                to: string;
            };
            /** @enum {string} */
            grain: "hour" | "day" | "week" | "month" | "none";
            columns: {
                name: string;
                /** @enum {string} */
                type: "string" | "int64" | "float64" | "bool" | "timestamp" | "json";
                unit: string;
            }[];
            rows: (string | number | boolean | null)[][];
            suppressed?: boolean[][];
            rolled_up?: string[][];
            truncated: boolean;
            next: string | null;
            notes: (string | {
                /** @enum {string} */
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
                /** Format: date-time */
                at: string;
                before: number;
                after: number;
                confidence: number;
            }[];
        };
        ApplyTimelineEntry: {
            id: string;
            /** @enum {string} */
            source: "github_pr" | "github_push" | "github_release";
            /** @enum {string} */
            status: "pending" | "running" | "passed" | "failed" | "applied" | "deferred" | "stale";
            branch: string;
            baseBranch: string | null;
            defaultBranch: string | null;
            commitSha: string;
            repoFullName: string;
            prNumber: number | null;
            releaseTag: string | null;
            environmentId: string | null;
            createdAt: string;
            updatedAt: string;
            semanticDiff: {
                diffSummary: {
                    hasChanges: boolean;
                    productFieldChanges: number;
                    gatewayFieldChanges: number;
                    billingFieldChanges: number;
                    plansAdded: number;
                    plansRemoved: number;
                    plansModified: number;
                    pricingPoliciesChanged: number;
                    economicChange: boolean;
                } | null;
                semanticChanges: {
                    /** @enum {string} */
                    domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                    kind: string;
                    path: string;
                    from: unknown;
                    to: unknown;
                    additive: boolean;
                    rationale?: string;
                }[] | null;
                riskSummary: {
                    /** @enum {string} */
                    level: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    byDomain: {
                        /** @enum {string} */
                        economic_contract: "safe" | "non_blocking" | "economic_risk" | "blocking";
                        /** @enum {string} */
                        entitlement_surface: "safe" | "non_blocking" | "economic_risk" | "blocking";
                        /** @enum {string} */
                        operational_policy: "safe" | "non_blocking" | "economic_risk" | "blocking";
                        /** @enum {string} */
                        compatibility_lifecycle: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    };
                    blockingReasons: string[];
                } | null;
                lifecyclePlan: {
                    requiresSubscriptionMigration: boolean;
                    actions: {
                        /** @enum {string} */
                        domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                        /** @enum {string} */
                        action: "no_op" | "migrate_at_renewal" | "migrate_immediately" | "replay" | "block";
                        rationale: string;
                    }[];
                } | null;
            };
            checks: {
                name: string;
                /** @enum {string} */
                status: "pending" | "running" | "passed" | "failed" | "skipped";
                summary: string | null;
            }[];
            apply: {
                id: string;
                /** @enum {string} */
                overallStatus: "pending" | "running" | "succeeded" | "failed" | "skipped";
                phases: {
                    build: {
                        /** @enum {string} */
                        status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                        startedAt: string | null;
                        finishedAt: string | null;
                        error: string | null;
                    };
                    compile: {
                        /** @enum {string} */
                        status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                        startedAt: string | null;
                        finishedAt: string | null;
                        error: string | null;
                    };
                    accept: {
                        /** @enum {string} */
                        status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                        startedAt: string | null;
                        finishedAt: string | null;
                        error: string | null;
                    };
                    publish: {
                        /** @enum {string} */
                        status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                        startedAt: string | null;
                        finishedAt: string | null;
                        error: string | null;
                    };
                    billing: {
                        /** @enum {string} */
                        status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                        startedAt: string | null;
                        finishedAt: string | null;
                        error: string | null;
                    } | null;
                };
            } | null;
            existingSubscribers?: {
                planKey: string;
                fromCompiledPlanId: string;
                toCompiledPlanId: string;
                /** @enum {string} */
                timing: "aliased" | "immediate" | "period_end";
                cohorts: number;
                reasons: string[];
            }[];
        };
        ApplyTimelineList: {
            data: components["schemas"]["ApplyTimelineEntry"][];
            environmentId: string | null;
        };
        AuditLogEntry: {
            id: string;
            createdAt: string;
            actorType: string;
            actorUserId: string | null;
            actor: {
                displayName: string | null;
                email: string | null;
            } | null;
            organizationId: string | null;
            businessId: string | null;
            subscriberId: string | null;
            action: string;
            label: string | null;
            decision: ("ALLOW" | "DENY") | null;
            matchedRole: string | null;
            payloadJson: {
                [key: string]: unknown;
            };
        };
        AuditLogList: {
            items: components["schemas"]["AuditLogEntry"][];
            nextCursor: string | null;
        };
        AutomationRule: {
            name: string;
            trigger: {
                /** @enum {string} */
                eventType: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed" | "change_set.created" | "change_set.approved" | "change_set.applied" | "change_set.rolled_back" | "change_set.cancelled" | "authz.decision" | "repo.changed" | "automation.rule_fired" | "automation.action_succeeded" | "automation.action_failed" | "automation.action_denied" | "automation.notification" | "access_request.created" | "access_request.resolved" | "build.failed" | "product.published" | "pr.review_posted" | "webhook_endpoint.paused" | "api_key.created" | "api_key.revoked" | "api_key.rotated" | "member.invited" | "member.added" | "member.role_changed" | "member.removed" | "release.published" | "release.rolled_back" | "frontend.activated" | "build.queued" | "build.started" | "build.succeeded" | "build.cancelled" | "build.superseded" | "build.cache_hit" | "preview.created" | "preview.deleted" | "segment.entered" | "segment.exited" | "message.queued" | "message.sent" | "message.delivered" | "message.bounced" | "message.complained" | "message.opened" | "message.clicked" | "message.unsubscribed" | "notification_preference.updated" | "operator.data_accessed" | "customer.erased" | "metric.threshold_crossed" | "webhook.delivery_failed" | "meter.renamed" | "plan.version_published" | "usage_unit.rebased" | "analytics.retention_changed";
                filter?: {
                    subjectType?: string;
                    subjectId?: string;
                };
            };
            /** @default [] */
            conditions: {
                path: string;
                /** @enum {string} */
                operator: "eq" | "neq" | "gt" | "lt" | "contains" | "path_prefix";
                value: string | number | boolean;
            }[];
            actions: ({
                /** @constant */
                kind: "emit_webhook_event";
                /** @enum {string} */
                event: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached";
                /** @default {} */
                payload: {
                    [key: string]: unknown;
                };
            } | {
                /** @constant */
                kind: "create_notification";
                /**
                 * @default info
                 * @enum {string}
                 */
                level: "info" | "warning" | "critical";
                message: string;
            } | {
                /** @constant */
                kind: "propose_change_set";
                intent: string;
                roleKey: string;
                permissions: string[];
            } | {
                /** @constant */
                kind: "notify_audience";
                audience: {
                    [key: string]: unknown;
                };
                /** @enum {string} */
                class: "product_update" | "transactional";
                subject: string;
                body: string;
            })[];
            /** @default true */
            enabled: boolean;
            /** @default 1 */
            schemaVersion: number;
            id: string;
            businessId: string;
            environmentId: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        AutomationRuleList: {
            items: components["schemas"]["AutomationRule"][];
            nextCursor: string | null;
        };
        Backend: {
            id: string;
            businessId: string;
            scope: string;
            environmentId: string | null;
            name: string;
            slug: string;
            /** @enum {string} */
            transportMode: "direct" | "tunnel";
            runner: ("embedded" | "sidecar") | null;
            runtime: string | null;
            originUrl: string | null;
            originTemplate: string | null;
            isDefault: boolean;
            /** @enum {string} */
            status: "registered" | "building" | "deployed" | "tunnel_connected" | "healthy" | "unhealthy" | "verification_failed" | "provision_failed" | "disabled";
            lastSeenAt: string | null;
            /** Format: date-time */
            createdAt: string;
        };
        BackendBindResponse: {
            id: string;
            businessId: string;
            scope: string;
            environmentId: string | null;
            name: string;
            slug: string;
            /** @enum {string} */
            transportMode: "direct" | "tunnel";
            runner: ("embedded" | "sidecar") | null;
            runtime: string | null;
            originUrl: string | null;
            originTemplate: string | null;
            isDefault: boolean;
            /** @enum {string} */
            status: "registered" | "building" | "deployed" | "tunnel_connected" | "healthy" | "unhealthy" | "verification_failed" | "provision_failed" | "disabled";
            lastSeenAt: string | null;
            /** Format: date-time */
            createdAt: string;
            /** @enum {string} */
            webhookReceiver?: "created" | "kept" | "skipped_at_limit" | "none";
            defaultKey?: {
                id: string;
                lastFour: string;
                envVars: ["FS_SECRET_KEY"];
                token: string;
            };
        };
        BackendCreatePreview: {
            /** @enum {string} */
            action: "create" | "update";
            backend: {
                businessId: string;
                scope: string;
                environmentId: string | null;
                name: string;
                slug: string;
                /** @enum {string} */
                transportMode: "direct" | "tunnel";
                runner: ("embedded" | "sidecar") | null;
                runtime: string | null;
                originUrl: string | null;
                originTemplate: string | null;
                isDefault: boolean;
            };
        };
        BackendCreateResponse: {
            id: string;
            businessId: string;
            scope: string;
            environmentId: string | null;
            name: string;
            slug: string;
            /** @enum {string} */
            transportMode: "direct" | "tunnel";
            runner: ("embedded" | "sidecar") | null;
            runtime: string | null;
            originUrl: string | null;
            originTemplate: string | null;
            isDefault: boolean;
            /** @enum {string} */
            status: "registered" | "building" | "deployed" | "tunnel_connected" | "healthy" | "unhealthy" | "verification_failed" | "provision_failed" | "disabled";
            lastSeenAt: string | null;
            /** Format: date-time */
            createdAt: string;
            /** @constant */
            updated?: true;
            /** @enum {string} */
            webhookReceiver?: "created" | "kept" | "skipped_at_limit" | "none";
            defaultKey?: {
                id: string;
                lastFour: string;
                envVars: ["FS_SECRET_KEY"];
                token: string;
            };
        };
        BackendDeleteResponse: {
            id: string;
            /** @constant */
            deleted: true;
        };
        BackendList: {
            data: components["schemas"]["Backend"][];
            pagination: {
                total: number;
                limit: number;
                offset: number;
                hasMore: boolean;
            };
            /** @enum {string} */
            scope: "all" | "production" | "environment";
            environmentId: string | null;
        };
        BuilderContext: {
            user: {
                id: string;
            };
            legalAcceptance: {
                accepted: ("terms" | "privacy" | "acceptable-use" | "builder-agreement")[];
                outstanding: ("terms" | "privacy" | "acceptable-use" | "builder-agreement")[];
                requiredVersions: {
                    terms: string;
                    privacy: string;
                    "acceptable-use": string;
                    "builder-agreement": string;
                };
                upcoming: {
                    /** @enum {string} */
                    document: "terms" | "privacy" | "acceptable-use" | "builder-agreement";
                    version: string;
                    effectiveOn: string;
                    /** @enum {string} */
                    changeClass: "routine" | "material";
                    summary: string;
                    accepted: boolean;
                }[];
                /** Format: uri */
                dashboardUrl: string;
            };
            personalOrganization: components["schemas"]["BuilderContextOrganization"];
            activeOrganization: {
                id: string;
                type: string | null;
                name: string | null;
                slug: string | null;
                publicPageUrl: string | null;
            };
            memberships: {
                organization: components["schemas"]["BuilderContextOrganization"];
                role: string;
            }[];
            effectivePermissions: ("account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:rbac_update" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            shouldPersistActiveOrganization: boolean;
            platformTier: string | null;
            platformSubscription: {
                status: string;
                planTier: string;
                cancelAtPeriodEnd: boolean;
                currentPeriodEnd: string | null;
            } | null;
            platformPlanLapsedAt: string | null;
            platformPausesAt: string | null;
            platformPausedAt: string | null;
            features: {
                team?: boolean;
            };
            platformPlans: components["schemas"]["BuilderContextPlatformPlan"][];
            platformUsage: {
                products: number;
                requests: number | null;
                agentUnits: number | null;
            } | null;
        };
        BuilderContextOrganization: {
            id: string;
            type: string | null;
            name: string | null;
            slug: string | null;
        };
        BuilderContextPlatformPlan: {
            slug: string;
            name: string;
            displayOrder: number;
            monthlyPriceCents: number;
            limits: {
                [key: string]: number;
            };
            features: string[];
            marketingFeatures: string[];
            checkoutLink: string | null;
        };
        BuilderPlan: {
            key: string;
            name: string;
            description?: string;
            details?: string[];
            /** @default [] */
            meters: {
                dimension: string;
                /**
                 * @default linear
                 * @enum {string}
                 */
                kind: "linear" | "active_count" | "event_count";
            }[];
            /** @default 0 */
            recurring_fee_cents: number;
            /** @enum {string} */
            billing_interval?: "month" | "year";
            /** @default 0 */
            trial_days: number;
            /** @default [] */
            limits: {
                dimension: string;
                window: {
                    /** @constant */
                    type: "named";
                    /** @enum {string} */
                    name: "second" | "minute" | "hour" | "day" | "week" | "month";
                } | {
                    /** @constant */
                    type: "custom";
                    seconds: number;
                    label?: string;
                };
                capacity: number;
                /** @enum {string} */
                enforcement?: "enforce" | "track";
                warnAt?: number;
                /** @enum {string} */
                strategy?: "fixed_window" | "sliding_window" | "token_bucket";
                bucketCapacity?: number;
                refillRatePerSecond?: number;
                scope?: {
                    endpoint?: string;
                    apiKey?: string;
                    workspace?: string;
                    region?: string;
                    actor?: {
                        /** @enum {string} */
                        kind: "member" | "service_account";
                    };
                };
                acknowledgeUnreachable?: boolean;
            }[];
            routeGrants?: string[];
            frontendIntegrationGrants?: string[];
            /** @default {} */
            resource_limits: {
                [key: string]: number;
            };
            /** @default true */
            selfServeEnabled: boolean;
            capacity?: {
                maxInputTokens?: number;
                maxOutputTokens?: number;
                maxContextTokens?: number;
                maxPayloadBytes?: number;
                /**
                 * @default enforce
                 * @enum {string}
                 */
                enforcement: "enforce" | "track";
                /**
                 * @default open
                 * @enum {string}
                 */
                failMode: "open" | "closed";
                /** @enum {string} */
                tokenCountSource?: "declared" | "estimated";
                scope?: {
                    endpoint?: string;
                    apiKey?: string;
                    workspace?: string;
                    region?: string;
                    actor?: {
                        /** @enum {string} */
                        kind: "member" | "service_account";
                    };
                };
            };
            archive?: {
                /** Format: date-time */
                at?: string;
                transitionTo?: string;
                /**
                 * @default auto
                 * @enum {string}
                 */
                strategy: "auto" | "explicit" | "block";
            };
            id: string;
            businessId: string;
            environmentId: string | null;
            isActive: boolean;
            createdAt: string;
        };
        BulletinPost: {
            id: string;
            kind: string;
            role: string;
            title: string;
            body: string;
            dataJson: {
                [key: string]: unknown;
            };
            severity: string;
            status: string;
            changeSetId: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        BulletinPostList: {
            items: components["schemas"]["BulletinPost"][];
            nextCursor: string | null;
        };
        Business: {
            id: string;
            organizationId: string | null;
            name: string;
            displayName: string | null;
            description: string | null;
            /** @enum {string} */
            status: "DRAFT" | "ACTIVE";
            /** @enum {string} */
            visibility: "PUBLIC" | "PRIVATE";
            runtimeHostname: string | null;
            portalHostname: string | null;
            iconUrl: string | null;
            logoUrl: string | null;
            keyPrefix: string | null;
            allowedOrigins: string[];
            docsEnabled: boolean;
            listedOnOrganizationPage: boolean;
            rbacEnabled: boolean;
            meters: components["schemas"]["BusinessMeter"][];
            plans: components["schemas"]["BusinessPlan"][];
            unreadablePlans?: components["schemas"]["BusinessUnreadablePlan"][];
            rateLimitConfig: components["schemas"]["BusinessRateLimit"] | null;
            publishedRevisionId: string | null;
            latestRevisionId: string | null;
            latestRevisionNumber: number | null;
            latestReleaseVersion: string | null;
            gitRepoFullName: string | null;
            envBranchPrefix: string | null;
            /** @enum {string} */
            previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
            releaseTagPrefix: string;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        BusinessConfig: {
            businessId: string;
            environment: {
                name: string | null;
                production: boolean;
            };
            /** @enum {string} */
            state: "accepted" | "none" | "unreadable";
            config: components["schemas"]["AcceptedBusinessContract"] | null;
            acceptedConfigVersion: string | null;
            acceptedConfigSource: ("UI" | "CLI" | "MCP" | "GITHUB" | "API" | "REPAIR" | "MIGRATION") | null;
            acceptedAt: string | null;
            repositorySyncStatus: ("PENDING" | "SYNCED" | "FAILED" | "SKIPPED") | null;
            commitSha: string | null;
        };
        BusinessConfigAttempt: {
            id: string;
            /** @enum {string} */
            source: "UI" | "CLI" | "MCP" | "GITHUB" | "API" | "REPAIR" | "MIGRATION";
            sourceRef: string | null;
            /** @enum {string} */
            status: "PARSE_FAILED" | "SCHEMA_FAILED" | "COMPILE_FAILED" | "APPLY_FAILED";
            diagnostics: components["schemas"]["BusinessDiagnostic"][];
            /** Format: date-time */
            createdAt: string;
        };
        BusinessConfigAttemptList: {
            businessId: string;
            environment: {
                name: string | null;
                production: boolean;
            };
            attempts: components["schemas"]["BusinessConfigAttempt"][];
        };
        BusinessContract: {
            plans: components["schemas"]["ContractPlan"][];
            unreadablePlans?: {
                key: string;
                version: number;
            }[];
            meterKeys: string[];
            meterLabels: {
                [key: string]: components["schemas"]["UsageMeterLabel"];
            };
            metered: components["schemas"]["ContractRoute"][];
            unmetered: components["schemas"]["ContractRoute"][];
            unmeteredWrites: components["schemas"]["ContractRoute"][];
        };
        BusinessCreateResponse: {
            business: components["schemas"]["Business"];
            repo: {
                fullName: string;
                htmlUrl: string;
                cloneUrl: string;
            };
            agent: {
                instructions: string;
                agentsMdUrl: string;
            };
            defaultKey?: {
                id: string;
                lastFour: string;
                envVars: ["FS_SECRET_KEY"];
                token: string;
            };
        };
        BusinessDependent: {
            subscriberId: string;
            apiKeyId: string | null;
            /** Format: date-time */
            lastSeenAt: string;
            /** Format: date-time */
            firstSeenAt: string;
            requestCount30d: number;
        };
        BusinessDependents: {
            businessId: string;
            routeKey: string;
            environmentId: string | null;
            sinceMs: number;
            count: number;
            truncated: boolean;
            consumers: components["schemas"]["BusinessDependent"][];
        };
        BusinessDetail: {
            id: string;
            organizationId: string | null;
            name: string;
            displayName: string | null;
            description: string | null;
            /** @enum {string} */
            status: "DRAFT" | "ACTIVE";
            /** @enum {string} */
            visibility: "PUBLIC" | "PRIVATE";
            runtimeHostname: string | null;
            portalHostname: string | null;
            iconUrl: string | null;
            logoUrl: string | null;
            keyPrefix: string | null;
            allowedOrigins: string[];
            docsEnabled: boolean;
            listedOnOrganizationPage: boolean;
            rbacEnabled: boolean;
            meters: components["schemas"]["BusinessMeter"][];
            plans: components["schemas"]["BusinessPlan"][];
            unreadablePlans?: components["schemas"]["BusinessUnreadablePlan"][];
            rateLimitConfig: components["schemas"]["BusinessRateLimit"] | null;
            publishedRevisionId: string | null;
            latestRevisionId: string | null;
            latestRevisionNumber: number | null;
            latestReleaseVersion: string | null;
            gitRepoFullName: string | null;
            envBranchPrefix: string | null;
            /** @enum {string} */
            previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
            releaseTagPrefix: string;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
            environments: components["schemas"]["BusinessEnvironment"][];
            launchRequirements: {
                /** @enum {string} */
                obligation: "account.agreements_accepted" | "seller.details_complete";
                summary: string;
                missing: string[];
                fix: {
                    label: string;
                    url: string;
                };
            }[];
        };
        BusinessDiagnostic: {
            code: string;
            message: string;
            path: string;
            /** @enum {string} */
            stage?: "definition" | "transition";
        };
        BusinessEnvironment: {
            id: string;
            name: string;
            branch: string;
            subdomain: string;
            runtimeHostname: string;
            portalHostname: string | null;
            status: string;
            secretInheritanceUnavailableReason?: string | null;
        };
        BusinessEnvironmentCreateResponse: {
            id: string;
            name: string;
            branch: string;
            subdomain: string;
            runtimeHostname: string;
            portalHostname: string | null;
            status: string;
            secretInheritanceUnavailableReason?: string | null;
            created: boolean;
            branchCreated: boolean;
        };
        BusinessEnvironmentList: {
            data: components["schemas"]["BusinessEnvironment"][];
            pagination: {
                total: number;
                limit: number;
                offset: number;
                hasMore: boolean;
            };
        };
        BusinessIconUploadResponse: {
            iconUrl: string;
        };
        BusinessLogoUploadResponse: {
            logoUrl: string;
        };
        BusinessMeter: {
            key: string;
            displayKey?: string;
            display: string;
            unit?: string;
        };
        BusinessPlan: {
            key: string;
            name: string;
            description?: string;
            details?: string[];
            /** @default [] */
            meters: {
                dimension: string;
                /**
                 * @default linear
                 * @enum {string}
                 */
                kind: "linear" | "active_count" | "event_count";
            }[];
            /** @default 0 */
            recurring_fee_cents: number;
            /** @enum {string} */
            billing_interval?: "month" | "year";
            /** @default 0 */
            trial_days: number;
            /** @default [] */
            limits: {
                dimension: string;
                window: {
                    /** @constant */
                    type: "named";
                    /** @enum {string} */
                    name: "second" | "minute" | "hour" | "day" | "week" | "month";
                } | {
                    /** @constant */
                    type: "custom";
                    seconds: number;
                    label?: string;
                };
                capacity: number;
                /** @enum {string} */
                enforcement?: "enforce" | "track";
                warnAt?: number;
                /** @enum {string} */
                strategy?: "fixed_window" | "sliding_window" | "token_bucket";
                bucketCapacity?: number;
                refillRatePerSecond?: number;
                scope?: {
                    endpoint?: string;
                    apiKey?: string;
                    workspace?: string;
                    region?: string;
                    actor?: {
                        /** @enum {string} */
                        kind: "member" | "service_account";
                    };
                };
                acknowledgeUnreachable?: boolean;
            }[];
            routeGrants?: string[];
            frontendIntegrationGrants?: string[];
            /** @default {} */
            resource_limits: {
                [key: string]: number;
            };
            /** @default true */
            selfServeEnabled: boolean;
            capacity?: {
                maxInputTokens?: number;
                maxOutputTokens?: number;
                maxContextTokens?: number;
                maxPayloadBytes?: number;
                /**
                 * @default enforce
                 * @enum {string}
                 */
                enforcement: "enforce" | "track";
                /**
                 * @default open
                 * @enum {string}
                 */
                failMode: "open" | "closed";
                /** @enum {string} */
                tokenCountSource?: "declared" | "estimated";
                scope?: {
                    endpoint?: string;
                    apiKey?: string;
                    workspace?: string;
                    region?: string;
                    actor?: {
                        /** @enum {string} */
                        kind: "member" | "service_account";
                    };
                };
            };
            archive?: {
                /** Format: date-time */
                at?: string;
                transitionTo?: string;
                /**
                 * @default auto
                 * @enum {string}
                 */
                strategy: "auto" | "explicit" | "block";
            };
            id: string;
            businessId: string;
            environmentId: string | null;
            isActive: boolean;
            createdAt: string;
            featured: boolean;
        };
        BusinessRateLimit: {
            windowSizeSeconds: number | null;
            maxUnitsPerWindow: number | null;
            maxUnitsPerMonth: number | null;
            overageBehavior: string | null;
        };
        BusinessRbacUpdateResponse: {
            rbacEnabled: boolean;
        };
        BusinessRoute: {
            routeId: string;
            method: string;
            path: string;
            subject: ("member" | "service") | null;
        };
        BusinessRouteList: {
            routes: components["schemas"]["BusinessRoute"][];
        };
        BusinessStatus: {
            data: components["schemas"]["DeploymentRun"][];
            applies: components["schemas"]["DeploymentApply"][];
            environmentId: string | null;
            business: {
                id: string;
                /** @enum {string} */
                status: "DRAFT" | "ACTIVE";
                latestReleaseVersion: string | null;
            };
            live: boolean;
            scopedLive: boolean;
            serving: components["schemas"]["ServingState"];
        };
        BusinessUnreadablePlan: {
            id: string;
            key: string;
            environmentId: string | null;
        };
        BusinessUpdateRequest: {
            displayName?: string;
            description?: string;
            docsEnabled?: boolean;
            featuredPlanId?: string | null;
            /** Format: uri */
            iconUrl?: string | null;
            /** Format: uri */
            logoUrl?: string | null;
            allowedOrigins?: string[];
            envBranchPrefix?: string | null;
            /** @enum {string} */
            previewEnvTrigger?: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
            /** @description Release tags become <prefix>X.Y.Z. Letters, digits, '.', '_', '/' and '-'; may be empty; cannot end in a digit or '.'. */
            releaseTagPrefix?: string;
            /** @description White-label prefix for subscriber API keys (fsk_ → e.g. acme_). Null clears to the platform default fsk. */
            keyPrefix?: string | null;
            /** @description Show (true) or hide (false) this product on the organization's public page at /organization/<slug>. Defaults to true. */
            listedOnOrganizationPage?: boolean;
        };
        BusinessValidateResponse: {
            success: boolean;
            environment: {
                name: string | null;
                production: boolean;
            };
            errors: components["schemas"]["BusinessDiagnostic"][];
            warnings: components["schemas"]["BusinessDiagnostic"][];
            lifecyclePlan: {
                requiresSubscriptionMigration: boolean;
                actions: {
                    /** @enum {string} */
                    domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                    /** @enum {string} */
                    action: "no_op" | "migrate_at_renewal" | "migrate_immediately" | "replay" | "block";
                    rationale: string;
                }[];
            } | null;
            economicChange: boolean;
            changes: {
                /** @enum {string} */
                riskLevel: "safe" | "non_blocking" | "economic_risk" | "blocking" | "unknown";
                hasChanges: boolean;
                semanticChanges: {
                    /** @enum {string} */
                    domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                    kind: string;
                    path: string;
                    from: unknown;
                    to: unknown;
                    additive: boolean;
                    rationale?: string;
                }[];
                markdown: string;
            } | null;
        };
        BusinessVariable: {
            name: string;
            /** @enum {string} */
            scope: "business-wide" | "environment" | "production-only" | "inherited";
            environmentId: string | null;
            productionOnly: boolean;
            inheritedFrom: "main" | null;
            unavailableReason: string | null;
            /** @enum {string} */
            visibility: "public" | "secret";
            value: string | null;
            hasValue: boolean;
            /** @enum {string} */
            lifecycleStatus: "PENDING" | "ACTIVE" | "REVOKING" | "REVOKED" | "DELETE_PENDING" | "DELETED";
            version: number | null;
        };
        BusinessVariableList: {
            variables: components["schemas"]["BusinessVariable"][];
        };
        ChangeSet: {
            id: string;
            scope: {
                businessId: string;
                environmentId: string | null;
                subscriberId: string | null;
                /** @enum {string} */
                scopeType: "business" | "environment" | "subscriber";
            };
            /** @enum {string} */
            source: "operate" | "system" | "agent";
            actorType: string;
            actorId: string;
            intent: string;
            /** @enum {string} */
            status: "draft" | "previewed" | "approval_required" | "approved" | "scheduled" | "applied" | "failed" | "rolled_back" | "cancelled";
            /** @enum {string} */
            riskLevel: "low" | "medium" | "high" | "critical";
            operations: components["schemas"]["ChangeSetOperation"][];
            simulation: components["schemas"]["ChangeSetSimulation"] | null;
            approvalRequirement: {
                required: boolean;
                minApprovals: number;
                distinctFromProposer: boolean;
                humanApproverRequired: boolean;
                requiredVerb: string;
            };
            approvals: {
                id: string;
                approverType: string;
                approverId: string;
                /** @enum {string} */
                decision: "approved" | "rejected";
                comment: string | null;
                soleOwner: boolean;
                createdAt: string;
            }[];
            resetReason: ("simulation_expired" | "simulation_fingerprint_mismatch" | "version_mismatch" | "catalog_drift" | "role_deleted" | "status_conflict") | null;
            scheduledFor: string | null;
            createdAt: string;
            updatedAt: string;
            appliedAt: string | null;
            rolledBackAt: string | null;
        };
        ChangeSetList: {
            items: components["schemas"]["ChangeSet"][];
            nextCursor: string | null;
        };
        ChangeSetOperation: {
            /** @constant */
            type: "update_role_permissions";
            /** @constant */
            schemaVersion: 1;
            target: {
                /** @constant */
                resourceType: "subscriber_product_role";
                resourceId: string;
                resourceKey?: string;
                expectedVersion?: number;
            };
            payload: {
                permissions: string[];
            };
        } | {
            /** @constant */
            type: "update_component_access_policy";
            /** @constant */
            schemaVersion: 1;
            target: {
                /** @constant */
                resourceType: "component_access_policy";
                resourceId: string;
                resourceKey?: string;
                expectedVersion?: number;
            };
            payload: {
                componentKey: string;
                requiredPermission: string | null;
                gateMode: string | null;
            };
        } | {
            /** @constant */
            type: "enable_feature";
            /** @constant */
            schemaVersion: 1;
            target: {
                /** @constant */
                resourceType: "subscriber_feature_setting";
                resourceId: string;
                resourceKey?: string;
                expectedVersion?: number;
            };
            payload: {
                featureKey: string;
                enabled: boolean;
            };
        };
        ChangeSetProposePreview: {
            scope: {
                businessId: string;
                environmentId: string | null;
                subscriberId: string | null;
                /** @enum {string} */
                scopeType: "business" | "environment" | "subscriber";
            };
            actorType: string;
            actorId: string;
            intent: string;
            operationCount: number;
        };
        ChangeSetSimulation: {
            computedAt: string;
            summary: {
                membersAffected: number;
                apiKeysAffected: number;
                personasAffected: number;
                permissionsGained: number;
                permissionsLost: number;
                lockedOut: number;
                componentsAffected?: number | null;
                componentsUnquantified?: number;
            };
            impacts: {
                /** @enum {string} */
                principalType: "member" | "api_key" | "test_persona";
                principalId: string;
                principalLabel: string;
                gained: string[];
                lost: string[];
            }[];
            componentImpacts?: ({
                componentKey: string;
                beforeRequiredPermission: string | null;
                afterRequiredPermission: string | null;
                principalsGained: {
                    /** @enum {string} */
                    principalType: "member" | "api_key" | "test_persona";
                    principalId: string;
                    principalLabel: string;
                }[];
                principalsLost: {
                    /** @enum {string} */
                    principalType: "member" | "api_key" | "test_persona";
                    principalId: string;
                    principalLabel: string;
                }[];
                gateModeChange: {
                    before: string | null;
                    after: string | null;
                } | null;
                /** @constant */
                accessAssessment: "exact";
                principalsGainedCount: number;
                principalsLostCount: number;
            } | {
                componentKey: string;
                beforeRequiredPermission: string | null;
                afterRequiredPermission: string | null;
                principalsGained: {
                    /** @enum {string} */
                    principalType: "member" | "api_key" | "test_persona";
                    principalId: string;
                    principalLabel: string;
                }[];
                principalsLost: {
                    /** @enum {string} */
                    principalType: "member" | "api_key" | "test_persona";
                    principalId: string;
                    principalLabel: string;
                }[];
                gateModeChange: {
                    before: string | null;
                    after: string | null;
                } | null;
                /** @constant */
                accessAssessment: "state_dependent";
                /** @constant */
                subscriberCapability: "planChoiceAllowed";
                /** @constant */
                reason: "subscriber_capability_not_in_simulation_inputs";
                principalsGainedCount: null;
                principalsLostCount: null;
            })[];
            featureAdoptionImpacts?: {
                featureKey: string;
                beforeEnabled: boolean | null;
                afterEnabled: boolean;
                membersAffected: number;
                lockedOutMembers: {
                    /** @enum {string} */
                    principalType: "member" | "api_key" | "test_persona";
                    principalId: string;
                    principalLabel: string;
                }[];
                lockedOutCount: number;
            }[];
            truncated: boolean;
        };
        CliOrganizationSummary: {
            id: string;
            name: string;
            slug: string;
            role: string;
        };
        CliOrganizationsResponse: {
            userId: string;
            organizations: components["schemas"]["CliOrganizationSummary"][];
        };
        ConfigRollbackPreview: {
            /** @constant */
            status: "preview_only";
            businessId: string;
            commitSha: string;
            /** @constant */
            dryRun: true;
            currentCommitSha: string | null;
            message: string;
            diff?: {
                repo: string;
                fromCommit: string;
                toCommit: string;
                files: {
                    path: string;
                    contentFrom: string;
                    contentTo: string;
                }[];
                revertCommitSha: string | null;
            };
        };
        Consumer: {
            id: string;
            businessId: string;
            /** @enum {string} */
            status: "ONBOARDING" | "ACTIVE" | "SUSPENDED";
            /** @enum {string} */
            ownerType: "personal_organization" | "team_organization";
            ownerOrganizationId: string | null;
            ownerName: string | null;
            planId: string | null;
            planName: string | null;
            onLatestPlan: boolean;
            /** Format: date-time */
            createdAt: string;
            rbac: {
                enabled: boolean;
                roles: {
                    roleKey: string;
                    name: string;
                }[];
            };
            members: components["schemas"]["ConsumerMember"][];
        };
        ConsumerApiKey: {
            id: string;
            name: string | null;
            displayPrefix: string;
            /** @enum {string} */
            status: "ACTIVE" | "REVOKED";
            /** @enum {string} */
            kind: "PERSONAL" | "SERVICE";
            /** Format: date-time */
            createdAt: string;
            lastUsedAt: string | null;
            expiresAt: string | null;
            revokedAt: string | null;
        };
        ConsumerApiKeyList: {
            apiKeys: components["schemas"]["ConsumerApiKey"][];
        };
        ConsumerBalanceList: {
            subscriberId: string;
            balances: {
                unit: {
                    key: string;
                    /** @enum {string} */
                    kind: "money" | "credits";
                    code: string;
                    displayName: string;
                };
                available: string;
                granted: string;
                revoked: string;
                consumed: string;
                exhausted: boolean;
                /** @enum {string} */
                source: "live" | "estimate";
                /** Format: date-time */
                asOf: string;
                environment: string | null;
            }[];
        };
        ConsumerBlockResponse: {
            /** @constant */
            blocked: true;
            subscriberId: string;
            apiKeysRevoked: number;
            alreadyBlocked: boolean;
        };
        ConsumerList: components["schemas"]["Consumer"][];
        ConsumerMember: {
            userExternalId: string;
            /** @enum {string} */
            accountRole: "owner" | "admin" | "member";
            businessRoleKeys: string[];
            staleRoleKeys: string[];
        };
        ConsumerMemberRoles: {
            userExternalId: string;
            /** @enum {string} */
            accountRole: "owner" | "admin" | "member";
            businessRoleKeys: string[];
        };
        ConsumerMigrateLatestResponse: {
            /** @constant */
            migrated: true;
            subscriberId: string;
        } | {
            /** @constant */
            migrated: false;
            subscriberId: string;
            /** @enum {string} */
            reason: "already_on_head" | "no_active_head";
        };
        ConsumerRbacRole: {
            roleKey: string;
            name: string;
            permissions: string[];
            /** @enum {string} */
            kind: "ACCOUNT" | "CUSTOM";
            /** Format: date-time */
            createdAt: string;
        };
        ConsumerRbacRoleList: {
            roles: components["schemas"]["ConsumerRbacRole"][];
        };
        ConsumerRbacSettings: {
            enabled: boolean;
            defaultRoleKey: string | null;
        };
        ConsumerRemoveResponse: {
            /** @constant */
            removed: true;
            subscriberId: string;
            subscriptionsRemoved: number;
            apiKeysRevoked: number;
        };
        ContextTokenResponse: {
            data: {
                token: string;
                /** Format: date-time */
                expiresAt: string;
            };
        };
        ContractPlan: {
            key: string;
            name: string | null;
            version: number;
            recurringFeeCents: number | null;
            billingInterval: string | null;
            limits: {
                dimension: string;
                window: {
                    /** @constant */
                    type: "named";
                    /** @enum {string} */
                    name: "second" | "minute" | "hour" | "day" | "week" | "month";
                } | {
                    /** @constant */
                    type: "custom";
                    seconds: number;
                    label?: string;
                };
                capacity: number;
                /** @enum {string} */
                enforcement?: "enforce" | "track";
                warnAt?: number;
                /** @enum {string} */
                strategy?: "fixed_window" | "sliding_window" | "token_bucket";
                bucketCapacity?: number;
                refillRatePerSecond?: number;
                scope?: {
                    endpoint?: string;
                    apiKey?: string;
                    workspace?: string;
                    region?: string;
                    actor?: {
                        /** @enum {string} */
                        kind: "member" | "service_account";
                    };
                };
                acknowledgeUnreachable?: boolean;
            }[];
            meters: {
                dimension: string;
                /**
                 * @default linear
                 * @enum {string}
                 */
                kind: "linear" | "active_count" | "event_count";
            }[];
        };
        ContractRoute: {
            routeId: string;
            method: string;
            path: string;
            subject: ("member" | "service") | null;
            meters: string[];
            grantedBy: string[];
        };
        CustomPermissionSubject: {
            subject: string;
            verbs: string[];
            escalatory: string[];
            description?: string;
        };
        CustomPermissionSubjectListResponse: {
            subjects: components["schemas"]["CustomPermissionSubject"][];
        };
        DenialEvent: {
            requestId: string;
            environmentId: string | null;
            subscriberId: string | null;
            apiKeyId: string | null;
            routeKey: string | null;
            constraintKind: string;
            code: string;
            details: {
                statusCode: number | null;
                limitClass: string | null;
                reason: string | null;
                decisionId: string | null;
            };
            /** Format: date-time */
            occurredAt: string;
        };
        DenialExplanation: {
            denialEvent: components["schemas"]["DenialEvent"];
        };
        DeploymentApply: {
            id: string;
            /** @enum {string} */
            trigger: "DEFAULT_PUSH" | "ENV_PUSH" | "RELEASE";
            branch: string;
            commitSha: string;
            environmentId: string | null;
            revisionId: string | null;
            version: string | null;
            /** @enum {string} */
            overallStatus: "pending" | "running" | "succeeded" | "failed" | "skipped";
            /** Format: date-time */
            createdAt: string;
            phases: {
                build: {
                    /** @enum {string} */
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                compile: {
                    /** @enum {string} */
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                accept: {
                    /** @enum {string} */
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                publish: {
                    /** @enum {string} */
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                billing: {
                    /** @enum {string} */
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                } | null;
            };
            existingSubscribers?: {
                planKey: string;
                fromCompiledPlanId: string;
                toCompiledPlanId: string;
                /** @enum {string} */
                timing: "aliased" | "immediate" | "period_end";
                cohorts: number;
                reasons: string[];
            }[];
        };
        DeploymentRun: {
            id: string;
            environmentId: string | null;
            /** @enum {string} */
            status: "PENDING" | "RUNNING" | "COMPLETED" | "PARTIALLY_FAILED" | "FAILED";
            /** @enum {string} */
            publishStatus: "PENDING" | "RUNNING" | "SUCCEEDED" | "FAILED" | "SKIPPED";
            publishError: string | null;
            /** @enum {string} */
            billingStatus: "PENDING" | "RUNNING" | "SUCCEEDED" | "FAILED" | "SKIPPED";
            billingError: string | null;
            startedAt: string | null;
            completedAt: string | null;
            /** Format: date-time */
            createdAt: string;
        };
        DocsCheckIssue: {
            code: string;
            message: string;
            file?: string;
            line?: number;
            column?: number;
            path?: string;
            /** @enum {string} */
            severity?: "warning" | "info";
        };
        DocsValidateResponse: {
            issues: components["schemas"]["DocsCheckIssue"][];
        };
        FrontendBuild: {
            id: string;
            /** @enum {string} */
            status: "QUEUED" | "BUILDING" | "SUCCEEDED" | "FAILED" | "CANCELLED" | "SUPERSEDED";
            error: string | null;
            diagnostics: {
                /** @enum {string} */
                code: "FRONTEND_SIGN_IN_MISSING" | "FRONTEND_SDK_TOO_OLD" | "FRONTEND_DEPENDENCY_MISSING";
                message: string;
                fix: string;
                docsPath: string;
            }[];
            ref: string | null;
            releaseId: string | null;
            createdAt: string;
            startedAt: string | null;
            finishedAt: string | null;
        };
        FrontendRelease: {
            releaseId: string;
            buildId: string;
            ref: string | null;
            createdAt: string;
            finishedAt: string | null;
            active: boolean;
        };
        FrontendReleaseList: {
            releases: components["schemas"]["FrontendRelease"][];
        };
        FrontendRollbackDryRun: {
            /** @constant */
            dryRun: true;
            wouldHave: components["schemas"]["FrontendRollbackPreview"];
        };
        FrontendRollbackPreview: {
            releaseId: string;
            buildId: string;
            environmentId: string | null;
        };
        FrontendRollbackResponse: {
            releaseId: string;
            buildId: string;
            environmentId: string | null;
            host: string;
            /** @enum {string} */
            uiMode: "template" | "custom-react";
        };
        FrontendServeState: {
            environmentId: string | null;
            /** @enum {string} */
            uiMode: "template" | "custom-react";
            activeReleaseId: string | null;
            activeBuildId: string | null;
            pinned: boolean;
            templateChannel: string | null;
        };
        FrontendStatus: {
            status: components["schemas"]["FrontendServeState"];
            releases: components["schemas"]["FrontendRelease"][];
            builds: components["schemas"]["FrontendBuild"][];
        };
        KnowledgeIndex: {
            items: components["schemas"]["KnowledgeResource"][];
            nextCursor: string | null;
        };
        KnowledgeResource: {
            id: string;
            /** @enum {string} */
            resourceType: "platform_guide" | "api_reference" | "business_docs";
            title: string;
            tags: string[];
            version: string;
            contentHash: string;
            storageUrl: string;
            businessId?: string;
            updatedAt: string;
        };
        /** @enum {string} */
        MakerDelegablePermission: "account_erasure:read" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:rbac_update" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "knowledge:read" | "organization:manage_networks" | "organization:read" | "organization_bulletin:read" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:read" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback";
        MakerTokenBusinessScopeSummary: {
            /** @constant */
            mode: "ALL";
        } | {
            /** @constant */
            mode: "SELECTED";
            businesses: {
                id: string;
                name: string;
            }[];
        };
        MakerTokenListResponse: {
            data: components["schemas"]["MakerTokenSummary"][];
            pagination: {
                total: number;
                limit: number;
                offset: number;
                hasMore: boolean;
            };
        };
        MakerTokenPermissionCatalog: {
            entries: {
                subject: string;
                title: string;
                permissions: components["schemas"]["MakerDelegablePermission"][];
            }[];
        };
        MakerTokenRotationResponse: {
            id: string;
            lastFour: string;
            token: string;
        };
        MakerTokenSummary: {
            id: string;
            organizationId: string;
            name: string;
            grantedPermissions: components["schemas"]["MakerDelegablePermission"][];
            businessScope: components["schemas"]["MakerTokenBusinessScopeSummary"];
            lastFour: string;
            createdAt: string | null;
            lastUsedAt: string | null;
            revokedAt: string | null;
            /** @enum {string} */
            origin: "USER" | "PLATFORM";
            purpose: string | null;
        };
        ManagedSubdomainAvailability: {
            subdomain: string;
            available: boolean;
            message?: string;
        };
        ManagementBusinessList: {
            data: components["schemas"]["Business"][];
            total: number;
        };
        ManagementUsageLimit: {
            id: string;
            subscriberId: string;
            environmentId: string | null;
            plan: components["schemas"]["UsageLimitPlan"] | null;
            lifecycle: string;
            /** @enum {string} */
            scope: "ORG" | "MEMBER" | "SERVICE_ACCOUNT";
            quantity: string;
            quantityDisplayKey: string;
            quantityLabel: string;
            limitUnits: number | null;
            limitCents: number | null;
            /** @enum {string} */
            mode: "BLOCK" | "NOTIFY";
            /** @constant */
            period: "BILLING_PERIOD";
            notifyAtPct: number | null;
            allTimeUsage: {
                quantity: string;
                requestCount: number;
            };
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        ManagementUsageLimitListResponse: {
            data: components["schemas"]["ManagementUsageLimit"][];
            pagination: {
                total: number;
                limit: number;
                offset: number;
                hasMore: boolean;
            };
        };
        ManagementWhoamiMakerToken: {
            /** @constant */
            credentialType: "maker_token";
            tokenId: string;
            organizationId: string;
            grantedPermissions: ("account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:rbac_update" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
            /** @enum {string} */
            businessScopeMode: "ALL" | "SELECTED";
            selectedBusinessIds: string[];
        };
        ManagementWhoamiOAuth: {
            /** @constant */
            credentialType: "oauth";
            userId: string;
            organizationId: string;
            role: string;
            scopes: string[];
            effectivePermissions: ("account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:rbac_update" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback")[];
        };
        NotificationPreferences: {
            /** @default false */
            master: boolean;
            /** @default {} */
            categories: {
                billing?: boolean;
                usage?: boolean;
                access?: boolean;
                product?: boolean;
                marketing?: boolean;
                deployments?: boolean;
                team?: boolean;
                security?: boolean;
            };
        };
        OrgMakerTokenCreateResponse: {
            id: string;
            organizationId: string;
            name: string;
            grantedPermissions: components["schemas"]["MakerDelegablePermission"][];
            businessScope: components["schemas"]["MakerTokenBusinessScopeSummary"];
            lastFour: string;
            createdAt: string | null;
            lastUsedAt: string | null;
            revokedAt: string | null;
            /** @enum {string} */
            origin: "USER" | "PLATFORM";
            purpose: string | null;
            token: string;
        };
        OrgMakerTokenUpdateResponse: {
            makerTokenId: string;
            grantedPermissions: components["schemas"]["MakerDelegablePermission"][];
        };
        OrganizationBulletin: {
            items: components["schemas"]["OrganizationBulletinPost"][];
            nextCursor: string | null;
        };
        OrganizationBulletinPost: {
            id: string;
            kind: string;
            role: string;
            title: string;
            body: string;
            dataJson: {
                [key: string]: unknown;
            };
            severity: string;
            status: string;
            changeSetId: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
            businessId: string;
            businessName: string;
        };
        OrganizationCreateResponse: {
            organization: components["schemas"]["OrganizationSummary"];
            /** @constant */
            roleKey: "owner";
        };
        OrganizationGitHubStatus: {
            /** @constant */
            connected: false;
        } | {
            /** @constant */
            connected: true;
            accountLogin: string;
        };
        OrganizationInvitationAcceptResponse: {
            organization: components["schemas"]["OrganizationSummary"];
            roleKey: string;
        };
        OrganizationInvitationCreateResponse: {
            id: string;
            email: string;
            roleKey: string | null;
            role: components["schemas"]["OrganizationRole"] | null;
            /** @constant */
            status: "pending";
            /** Format: date-time */
            expiresAt: string;
            organizationId: string;
        };
        OrganizationList: components["schemas"]["OrganizationMembership"][];
        OrganizationMember: {
            userId: string;
            email: string | null;
            displayName: string;
            roleKey: string;
            role: components["schemas"]["OrganizationRole"];
            /** Format: date-time */
            createdAt: string;
            permissions: components["schemas"]["OrganizationMemberPermissions"];
        };
        OrganizationMemberPermissions: {
            isPrimaryOwner: boolean;
            allowedRoleKeys: string[];
            canChangeRole: boolean;
            canRemove: boolean;
        };
        OrganizationMemberUpdateResponse: {
            userId: string;
            roleKey: string;
        };
        OrganizationMembers: {
            primaryOwnerUserId: string;
            viewerRoleKey: string;
            members: components["schemas"]["OrganizationMember"][];
            pagination: {
                total: number;
                limit: number;
                offset: number;
                hasMore: boolean;
            };
            /** @constant */
            organizationType: "personal";
            /** @constant */
            ownershipMode: "fixed_single";
            permissions: {
                canInvite: boolean;
                allowedInvitationRoleKeys: string[];
                canManageRoles: boolean;
                /** @constant */
                canTransferPrimaryOwnership: false;
            };
        } | {
            primaryOwnerUserId: string;
            viewerRoleKey: string;
            members: components["schemas"]["OrganizationMember"][];
            pagination: {
                total: number;
                limit: number;
                offset: number;
                hasMore: boolean;
            };
            /** @enum {string} */
            organizationType: "team" | "company";
            /** @constant */
            ownershipMode: "transferable_multi";
            permissions: components["schemas"]["OrganizationViewerPermissions"];
        };
        OrganizationMembership: {
            organization: components["schemas"]["OrganizationSummary"];
            roleKey: string | null;
            /** @enum {string} */
            principalKind: "browser_user" | "cli_user" | "maker_token";
        };
        OrganizationOverview: {
            organization: {
                mrrCents: number | null;
                mrrDeltaPct: number | null;
                activeSubscribers: number | null;
                subscribersDelta7d: number | null;
                requests7d: number | null;
                requestsToday: number | null;
                requestsSeries7d: number[] | null;
                limitDenials24h: number | null;
                limitDenialsPct24h: number | null;
                planUsage: {
                    used: number;
                    cap: number | null;
                    unit: string;
                    periodLabel: string;
                } | null;
                billingConnected: boolean;
            };
            businesses: components["schemas"]["OrganizationOverviewBusiness"][];
            recentActivity: components["schemas"]["OrganizationOverviewActivity"][];
        };
        OrganizationOverviewActivity: {
            id: string;
            /** @enum {string} */
            kind: "subscriber" | "webhook_failure" | "deploy" | "limit_denials" | "milestone" | "other";
            title: string;
            businessName: string | null;
            /** Format: date-time */
            at: string;
        };
        OrganizationOverviewBusiness: {
            businessId: string;
            name: string;
            /** @enum {string} */
            status: "ACTIVE" | "DRAFT";
            hostname: string | null;
            mrrCents: number | null;
            activeSubscribers: number | null;
            requests7d: number | null;
            requests7dDeltaPct: number | null;
            requestsSeries7d: number[] | null;
            webhookFailures24h: number | null;
            lastDeploy: {
                label: string;
                /** Format: date-time */
                at: string;
            } | null;
            setup: {
                created: boolean;
                live: boolean;
            } | null;
        };
        OrganizationOwnershipTransferResponse: {
            organizationId: string;
            previousPrimaryOwnerUserId: string;
            primaryOwnerUserId: string;
        };
        OrganizationReceivedInvitation: {
            id: string;
            email: string;
            roleKey: string | null;
            role: components["schemas"]["OrganizationRole"] | null;
            /** @constant */
            status: "pending";
            /** Format: date-time */
            expiresAt: string;
            organization: components["schemas"]["OrganizationSummary"];
        };
        OrganizationReceivedInvitationList: components["schemas"]["OrganizationReceivedInvitation"][];
        OrganizationRole: {
            id: string;
            organizationId: string;
            key: string;
            name: string;
            description: string | null;
            builtIn: boolean;
            permissions: components["schemas"]["PlatformPermission"][];
            memberCount: number;
            canEdit: boolean;
            canDelete: boolean;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        OrganizationRoleList: {
            roles: components["schemas"]["OrganizationRole"][];
            permissionCatalog: {
                key: components["schemas"]["PlatformPermission"];
                title: string;
                description: string;
                domain: string;
                /** @enum {string} */
                effect: "read" | "write";
                /** @enum {string} */
                delegation: "maker_token" | "user_session_only" | "browser_only";
            }[];
            grantablePermissionKeys: components["schemas"]["PlatformPermission"][];
            permissions: {
                canCreate: boolean;
                canEdit: boolean;
                canDelete: boolean;
            };
        };
        OrganizationSellerDetails: {
            sellerIdentity: components["schemas"]["SellerIdentity"] | null;
            /** @enum {string} */
            status: "not_connected" | "incomplete" | "complete";
        };
        OrganizationSentInvitation: {
            id: string;
            email: string;
            roleKey: string | null;
            role: components["schemas"]["OrganizationRole"] | null;
            /** @constant */
            status: "pending";
            /** Format: date-time */
            expiresAt: string;
            /** Format: date-time */
            createdAt: string;
        };
        OrganizationSentInvitationList: components["schemas"]["OrganizationSentInvitation"][];
        OrganizationStripeStatus: {
            connected: boolean;
        };
        OrganizationSummary: {
            id: string;
            /** @enum {string} */
            type: "personal" | "team" | "company";
            name: string;
            slug: string;
            publicPageUrl: string;
        };
        OrganizationViewerPermissions: {
            canInvite: boolean;
            allowedInvitationRoleKeys: string[];
            canManageRoles: boolean;
            canTransferPrimaryOwnership: boolean;
        };
        PlanList: {
            data: components["schemas"]["BuilderPlan"][];
            pagination: {
                total: number;
                limit: number;
                offset: number;
                hasMore: boolean;
            };
            environmentId: string | null;
            /** @enum {string} */
            scope: "production" | "environment";
            unreadable?: components["schemas"]["BusinessUnreadablePlan"][];
        };
        /** @enum {string} */
        PlatformPermission: "account_erasure:read" | "account_erasure:request" | "agent:configure" | "agent:read" | "analytics:read" | "analytics_retention:update" | "apply_timeline:read" | "audit_log:export" | "audit_log:read" | "auth_context:issue" | "auth_context:read" | "auth_provider_connection:create" | "auth_provider_connection:delete" | "auth_provider_connection:read" | "auth_provider_connection:update" | "automation_rule:create" | "automation_rule:delete" | "automation_rule:read" | "automation_rule:update" | "backend:bind" | "backend:create" | "backend:delete" | "backend:read" | "backend_spec:write" | "billing:read" | "brand:update" | "bulletin:ack" | "bulletin:read" | "bulletin:resolve" | "business:compile" | "business:cors_update" | "business:create" | "business:delete" | "business:docs_update" | "business:preview_env_update" | "business:publish" | "business:rbac_update" | "business:read" | "business_dependents:read" | "business_variable:create" | "business_variable:delete" | "business_variable:operation_read" | "business_variable:read" | "business_variable:revoke" | "business_variable:rotate" | "change_set:propose" | "change_set:read" | "consumer:block" | "consumer:migrate_latest" | "consumer:read" | "consumer:remove" | "consumer:roles_assign" | "denial:read" | "environment:create" | "environment:delete" | "environment:read" | "frontend:read" | "frontend:rollback" | "git_connection:create" | "git_connection:delete" | "git_connection:read" | "git_connection:update" | "knowledge:read" | "maker_token:create_org" | "maker_token:read" | "maker_token:revoke_org" | "notification:preferences_read" | "notification:preferences_update" | "organization:create" | "organization:delete" | "organization:manage_billing" | "organization:manage_networks" | "organization:ownership_transfer" | "organization:read" | "organization_bulletin:read" | "organization_invitation:accept" | "organization_invitation:create" | "organization_invitation:list" | "organization_invitation:revoke" | "organization_member:list" | "organization_member:remove" | "organization_member:update" | "organization_role:create" | "organization_role:delete" | "organization_role:read" | "organization_role:update" | "persona:issue" | "persona:read" | "persona:revoke" | "persona:rotate" | "personal_data:export" | "plan:read" | "platform_legal:accept" | "platform_legal:read" | "product_subscription:create" | "promo_code:archive" | "promo_code:create" | "promo_code:reactivate" | "promo_code:read" | "promo_code:update" | "rbac:read" | "resource_count:report" | "secret_key:mint" | "secret_key:read" | "secret_key:revoke" | "secret_key:rotate" | "stripe_connection:close" | "stripe_connection:create" | "stripe_connection:read" | "tax_settings:read" | "tax_settings:update" | "usage:read" | "webhook:create" | "webhook:delete" | "webhook:delivery_payload_read" | "webhook:delivery_read" | "webhook:read" | "webhook:test" | "webhook:update" | "workflow:replay" | "workflow:rollback";
        PortalBalance: {
            /** @constant */
            disclosure: "transparent";
            balances: components["schemas"]["UnitBalance"][];
        } | {
            /** @constant */
            disclosure: "opaque";
            balances: {
                unit: {
                    key: string;
                    /** @enum {string} */
                    kind: "money" | "credits";
                    code: string;
                    displayName: string;
                };
                display: {
                    /** @constant */
                    kind: "fraction";
                    consumedBasisPoints: number;
                    remainingBasisPoints: number;
                };
                exhausted: boolean;
                /** @enum {string} */
                source: "live" | "estimate";
                /** Format: date-time */
                asOf: string;
            }[];
        };
        PortalOffsetPagination: {
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        PortalServiceAccountActiveCreateResponse: {
            /** @constant */
            status: "ACTIVE";
            serviceAccountId: string;
            apiKeyId: string;
            keyPrefix: string;
            plaintext: string;
            requestedPermissions: string[];
            grantedPermissions: string[];
        };
        PortalServiceAccountActiveUpdateResponse: {
            /** @constant */
            status: "ACTIVE";
            serviceAccountId: string;
            requestedPermissions: string[];
            grantedPermissions: string[];
        };
        PortalServiceAccountApprovalResponse: components["schemas"]["PortalServiceAccountApprovedCreateResponse"] | components["schemas"]["PortalServiceAccountApprovedUpdateResponse"];
        PortalServiceAccountApprovalSummary: {
            id: string;
            /** @enum {string} */
            operation: "CREATE" | "UPDATE";
            requestedBy: string;
            requestedPermissions: string[];
            excessPermissions: string[];
            /** Format: date-time */
            createdAt: string;
        };
        PortalServiceAccountApprovedCreateResponse: {
            /** @constant */
            status: "ACTIVE";
            /** @constant */
            operation: "CREATE";
            serviceAccountId: string;
            apiKeyId: string;
            plaintext: string;
            grantedPermissions: string[];
        };
        PortalServiceAccountApprovedUpdateResponse: {
            /** @constant */
            status: "ACTIVE";
            /** @constant */
            operation: "UPDATE";
            serviceAccountId: string;
            grantedPermissions: string[];
        };
        PortalServiceAccountCreateResponse: components["schemas"]["PortalServiceAccountActiveCreateResponse"] | components["schemas"]["PortalServiceAccountPendingCreateResponse"];
        PortalServiceAccountDenyResponse: {
            /** @constant */
            status: "DENIED";
        };
        PortalServiceAccountListItem: {
            id: string;
            name: string;
            /** @enum {string} */
            state: "PENDING" | "ACTIVE";
            requestedPermissions: string[];
            grantedPermissions: string[];
            createdBy: string | null;
            approvedBy: string | null;
            /** Format: date-time */
            createdAt: string;
            activatedAt: string | null;
            revokedAt: string | null;
            usageLimits: ({
                quantity: string;
                limitUnits: number;
                limitCents?: never;
                /** @constant */
                mode: "BLOCK";
                notifyAtPct?: never;
            } | {
                quantity: string;
                limitUnits: number;
                limitCents?: never;
                /** @constant */
                mode: "NOTIFY";
                notifyAtPct: number;
            } | {
                quantity: string;
                limitUnits?: never;
                limitCents: number;
                /** @constant */
                mode: "BLOCK";
                notifyAtPct?: never;
            } | {
                quantity: string;
                limitUnits?: never;
                limitCents: number;
                /** @constant */
                mode: "NOTIFY";
                notifyAtPct: number;
            })[];
            credentialApprovals: components["schemas"]["PortalServiceAccountApprovalSummary"][];
        };
        PortalServiceAccountListResponse: {
            data: components["schemas"]["PortalServiceAccountListItem"][];
            pagination: components["schemas"]["PortalOffsetPagination"];
        };
        PortalServiceAccountPendingApproval: {
            id: string;
            /** @enum {string} */
            operation: "CREATE" | "UPDATE";
            serviceAccountId: string;
            requestedBy: string;
            requestedPermissions: string[];
            excessPermissions: string[];
            /** Format: date-time */
            createdAt: string;
            serviceAccount: {
                name: string;
                grantedPermissions: string[];
            };
        };
        PortalServiceAccountPendingApprovalListResponse: {
            data: components["schemas"]["PortalServiceAccountPendingApproval"][];
            pagination: components["schemas"]["PortalOffsetPagination"];
        };
        PortalServiceAccountPendingCreateResponse: {
            /** @constant */
            status: "PENDING";
            serviceAccountId: string;
            approvalId: string;
            requestedPermissions: string[];
            grantedPermissions: [];
            excessPermissions: string[];
            eligibleApproverIds: string[];
        };
        PortalServiceAccountPendingUpdateResponse: {
            /** @constant */
            status: "PENDING";
            serviceAccountId: string;
            approvalId: string;
            activePermissions: string[];
            requestedPermissions: string[];
            excessPermissions: string[];
            eligibleApproverIds: string[];
        };
        PortalServiceAccountRotateResponse: {
            /** @constant */
            status: "ACTIVE";
            serviceAccountId: string;
            revokedKeyId: string;
            apiKeyId: string;
            plaintext: string;
            grantedPermissions: string[];
        };
        PortalServiceAccountUpdateResponse: components["schemas"]["PortalServiceAccountActiveUpdateResponse"] | components["schemas"]["PortalServiceAccountPendingUpdateResponse"];
        PortalUsageLimitDeleteResponse: {
            id: string;
            /** @constant */
            deleted: true;
        };
        PortalUsageLimitDto: {
            id: string;
            quantity: string;
            quantityDisplayKey: string;
            quantityLabel: string;
            /** @constant */
            aggregation?: "LATEST";
            /** @enum {string} */
            mode: "BLOCK" | "NOTIFY";
            /** @constant */
            period: "BILLING_PERIOD";
            notifyAtPct?: number;
            ceiling: {
                limitUnits?: number;
                limitCents?: number;
            };
            effectiveWindow?: {
                /** @enum {string} */
                strategy: "fixed_window" | "sliding_window";
                periodSeconds: number;
            };
            createdBy: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
            /** @constant */
            scope: "ORG";
            subjectId?: never;
            limitUnits: number;
            limitCents?: never;
        } | {
            id: string;
            quantity: string;
            quantityDisplayKey: string;
            quantityLabel: string;
            /** @constant */
            aggregation?: "LATEST";
            /** @enum {string} */
            mode: "BLOCK" | "NOTIFY";
            /** @constant */
            period: "BILLING_PERIOD";
            notifyAtPct?: number;
            ceiling: {
                limitUnits?: number;
                limitCents?: number;
            };
            effectiveWindow?: {
                /** @enum {string} */
                strategy: "fixed_window" | "sliding_window";
                periodSeconds: number;
            };
            createdBy: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
            /** @constant */
            scope: "ORG";
            subjectId?: never;
            limitUnits?: never;
            limitCents: number;
        } | {
            id: string;
            quantity: string;
            quantityDisplayKey: string;
            quantityLabel: string;
            /** @constant */
            aggregation?: "LATEST";
            /** @enum {string} */
            mode: "BLOCK" | "NOTIFY";
            /** @constant */
            period: "BILLING_PERIOD";
            notifyAtPct?: number;
            ceiling: {
                limitUnits?: number;
                limitCents?: number;
            };
            effectiveWindow?: {
                /** @enum {string} */
                strategy: "fixed_window" | "sliding_window";
                periodSeconds: number;
            };
            createdBy: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
            /** @constant */
            scope: "MEMBER";
            subjectId: string;
            limitUnits: number;
            limitCents?: never;
        } | {
            id: string;
            quantity: string;
            quantityDisplayKey: string;
            quantityLabel: string;
            /** @constant */
            aggregation?: "LATEST";
            /** @enum {string} */
            mode: "BLOCK" | "NOTIFY";
            /** @constant */
            period: "BILLING_PERIOD";
            notifyAtPct?: number;
            ceiling: {
                limitUnits?: number;
                limitCents?: number;
            };
            effectiveWindow?: {
                /** @enum {string} */
                strategy: "fixed_window" | "sliding_window";
                periodSeconds: number;
            };
            createdBy: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
            /** @constant */
            scope: "MEMBER";
            subjectId: string;
            limitUnits?: never;
            limitCents: number;
        } | {
            id: string;
            quantity: string;
            quantityDisplayKey: string;
            quantityLabel: string;
            /** @constant */
            aggregation?: "LATEST";
            /** @enum {string} */
            mode: "BLOCK" | "NOTIFY";
            /** @constant */
            period: "BILLING_PERIOD";
            notifyAtPct?: number;
            ceiling: {
                limitUnits?: number;
                limitCents?: number;
            };
            effectiveWindow?: {
                /** @enum {string} */
                strategy: "fixed_window" | "sliding_window";
                periodSeconds: number;
            };
            createdBy: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
            /** @constant */
            scope: "SERVICE_ACCOUNT";
            subjectId: string;
            limitUnits: number;
            limitCents?: never;
        } | {
            id: string;
            quantity: string;
            quantityDisplayKey: string;
            quantityLabel: string;
            /** @constant */
            aggregation?: "LATEST";
            /** @enum {string} */
            mode: "BLOCK" | "NOTIFY";
            /** @constant */
            period: "BILLING_PERIOD";
            notifyAtPct?: number;
            ceiling: {
                limitUnits?: number;
                limitCents?: number;
            };
            effectiveWindow?: {
                /** @enum {string} */
                strategy: "fixed_window" | "sliding_window";
                periodSeconds: number;
            };
            createdBy: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
            /** @constant */
            scope: "SERVICE_ACCOUNT";
            subjectId: string;
            limitUnits?: never;
            limitCents: number;
        };
        PortalUsageLimitListResponse: {
            data: components["schemas"]["PortalUsageLimitDto"][];
            pagination: components["schemas"]["PortalOffsetPagination"];
        };
        PromoCode: {
            id: string;
            unreadable: boolean;
            code: string;
            kind: ("percent_off" | "amount_off" | "free_months") | null;
            amount: number | null;
            durationMonths: number | null;
            applicablePlanIds: string[];
            maxRedemptions: number | null;
            redemptionCount: number;
            activeUntil: string | null;
            /** @enum {string} */
            status: "ACTIVE" | "ARCHIVED";
            createdAt: string;
        };
        PromoCodeList: components["schemas"]["PromoCode"][];
        PublishBusinessPreview: {
            /** @constant */
            dryRun: true;
            wouldHave: components["schemas"]["PublishBusinessResponse"];
        };
        PublishBusinessResponse: {
            id: string;
            organizationId: string | null;
            name: string;
            displayName: string | null;
            description: string | null;
            /** @enum {string} */
            status: "DRAFT" | "ACTIVE";
            /** @enum {string} */
            visibility: "PUBLIC" | "PRIVATE";
            runtimeHostname: string | null;
            portalHostname: string | null;
            iconUrl: string | null;
            logoUrl: string | null;
            keyPrefix: string | null;
            allowedOrigins: string[];
            docsEnabled: boolean;
            listedOnOrganizationPage: boolean;
            rbacEnabled: boolean;
            meters: components["schemas"]["BusinessMeter"][];
            plans: components["schemas"]["BusinessPlan"][];
            unreadablePlans?: components["schemas"]["BusinessUnreadablePlan"][];
            rateLimitConfig: components["schemas"]["BusinessRateLimit"] | null;
            publishedRevisionId: string | null;
            latestRevisionId: string | null;
            latestRevisionNumber: number | null;
            latestReleaseVersion: string | null;
            gitRepoFullName: string | null;
            envBranchPrefix: string | null;
            /** @enum {string} */
            previewEnvTrigger: "BRANCH_PREFIX" | "PULL_REQUEST" | "DISABLED";
            releaseTagPrefix: string;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
            _release: components["schemas"]["PublishRelease"];
        };
        PublishRelease: {
            compilationRecordId: string | null;
            previousVersion: string | null;
            /** @enum {string} */
            computedBump: "major" | "minor" | "patch";
            version: string;
            tagCreated: boolean;
            changeSummary: string;
            reasons: string[];
            /** @enum {string} */
            status: "PENDING" | "PREVIEW";
            commit?: string;
            changed?: {
                contract: boolean;
                frontend: boolean;
                docs: boolean;
                legal: boolean;
            };
        };
        ReplayInvoiceResult: {
            /** @constant */
            status: "computed";
            invoiceId: string;
            dryRun: boolean;
            proposedInvoice: {
                id: string;
                periodStart: string;
                periodEnd: string;
                subtotalMicros: string;
                totalMicros: string;
                currency: string;
                lineItems: {
                    id: string | null;
                    description: string | null;
                    amountMicros: string;
                }[];
            };
            delta: string;
            deltaCents: number;
        };
        ReplayResult: components["schemas"]["ReplayScopePreview"] | components["schemas"]["ReplayInvoiceResult"];
        ReplayScopePreview: {
            /** @constant */
            status: "preview_only";
            businessId: string;
            /** Format: date-time */
            periodStart: string;
            /** Format: date-time */
            periodEnd: string;
            /** @constant */
            dryRun: true;
            scope: {
                subscriptions: number;
                usageEvents: number;
            };
            message: string;
        };
        RequestRowsRequest: {
            /** @constant */
            kind: "request_rows";
            range: {
                /** Format: date-time */
                from: string;
                /** Format: date-time */
                to: string;
            };
            columns: ("occurred_at" | "request_id" | "route_key" | "status_code" | "status_class" | "decision" | "deny_reason" | "latency_ms" | "upstream_ms" | "gateway_ms" | "plan_key" | "caller")[];
            /** @default [] */
            filters: {
                /** @enum {string} */
                column: "route_key" | "status_class" | "decision" | "plan_key";
                /** @constant */
                op: "=";
                value: string;
            }[];
            customer?: string;
            /** @default 100 */
            limit: number;
            cursor?: string;
        };
        RequestRowsResponse: {
            /** @constant */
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
            /** Format: date-time */
            as_of: string;
            complete_through: string | null;
            scannedBytes: number;
            /** @default [] */
            notes: {
                /** @enum {string} */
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
        };
        ResourceCount: {
            resource: string;
            subscriptionId: string;
            environmentId: string | null;
            subjectType: string | null;
            subjectId: string | null;
            count: number;
            /** Format: date-time */
            updatedAt: string;
        };
        ResourceCountReport: {
            resourceCount: components["schemas"]["ResourceCount"];
        };
        SecretKey: {
            id: string;
            businessId: string;
            scope: string;
            environmentId: string | null;
            backendId: string | null;
            isDefault: boolean;
            /** @enum {string} */
            kind: "live" | "test";
            lastFour: string;
            operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report")[];
            allowedMeters: string[];
            allowedRoutes: string[];
            /** @enum {string} */
            status: "active" | "revoked";
            rotatedFromId: string | null;
            /** Format: date-time */
            createdAt: string;
            revokedAt: string | null;
            lastUsedAt: string | null;
        };
        SecretKeyIssuance: {
            id: string;
            businessId: string;
            scope: string;
            environmentId: string | null;
            backendId: string | null;
            isDefault: boolean;
            /** @enum {string} */
            kind: "live" | "test";
            lastFour: string;
            operations: ("gateway_verification" | "metering" | "health" | "tunnel" | "drift_report")[];
            allowedMeters: string[];
            allowedRoutes: string[];
            /** @enum {string} */
            status: "active" | "revoked";
            rotatedFromId: string | null;
            /** Format: date-time */
            createdAt: string;
            revokedAt: string | null;
            lastUsedAt: string | null;
            /** @constant */
            envVar: "FS_SECRET_KEY";
            token: string;
        };
        SecretKeyList: {
            data: components["schemas"]["SecretKey"][];
            pagination: {
                total: number;
                limit: number;
                offset: number;
                hasMore: boolean;
            };
            /** @enum {string} */
            scope: "all" | "production" | "environment";
            environmentId: string | null;
        };
        SecretMutationImpact: {
            integrations: string[];
            subscriberCount: number;
        };
        SecretMutationOperation: {
            operationId: string;
            /** @enum {string} */
            kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
            /** @enum {string} */
            status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
            version: number;
            pending: boolean;
            attemptCount: number;
            nextAttemptAt: string;
            lastAttemptAt: string | null;
            lastError: {
                /** @enum {string} */
                code: "SECRET_PUBLICATION_FAILED";
                message: string;
            } | null;
            completedAt: string | null;
            impact: components["schemas"]["SecretMutationImpact"];
        };
        SecretMutationResponse: {
            operation: components["schemas"]["SecretMutationOperation"];
        };
        SecretReferencedByActiveCohortsDetails: {
            /** @constant */
            reason: "SECRET_REFERENCED_BY_ACTIVE_COHORTS";
            secretName: string;
            integrations: string[];
            subscriberCount: number;
            acknowledgeImpact: {
                subscriberCount: number;
            };
        };
        SellerIdentity: {
            legalName: string;
            /** Format: email */
            supportEmail: string;
            address: {
                line1: string;
                line2?: string;
                city: string;
                region?: string;
                postalCode: string;
                country: string;
            };
            /** Format: uri */
            supportUrl?: string;
            registrationNumber?: string;
        };
        ServingState: {
            /** @enum {string} */
            status: "unconfigured" | "publishing" | "missing" | "invalid" | "coherent";
            coherent: boolean;
            message: string | null;
        };
        StripeConnectionStatus: {
            connected: boolean;
            /** @constant */
            reconnectRequired?: true;
            /** @enum {string} */
            source: "organization";
            chargesEnabled: boolean;
            cardPaymentsEnabled: boolean;
        };
        TaxAddress: {
            line1: string | null;
            line2: string | null;
            city: string | null;
            state: string | null;
            postal_code: string | null;
            country: string | null;
        };
        TaxSettings: {
            /** @enum {string} */
            status: "active" | "pending";
            defaults: {
                taxBehavior: ("exclusive" | "inclusive" | "inferred_by_currency") | null;
                taxCode: string | null;
            };
            headOffice: {
                address: components["schemas"]["TaxAddress"];
            } | null;
            missingFields: string[];
        };
        TestPersona: {
            id: string;
            displayName: string | null;
            subscriptionId: string | null;
            subscriberId: string | null;
            organizationId: string | null;
            accountRole: ("owner" | "admin" | "member") | null;
            roleKeys: string[];
            defaultRoleKey: string | null;
            availableRoleKeys: string[];
            keyLastFour: string | null;
            createdAt: string;
            rotatedAt: string | null;
            revokedAt: string | null;
            revokedReason: ("revoked" | "rotated" | "retracted" | "deleted" | "env_reset") | null;
        };
        TestPersonaBootstrapResponse: {
            data: {
                personaId: string;
                environmentId: string;
                subscriptionId: string;
                subscriberId: string;
                organizationId: string;
                /** @enum {string} */
                accountRole: "owner" | "admin" | "member";
                roleKeys: string[];
                defaultRoleKey: string | null;
                availableRoleKeys: string[];
                apiKey: string;
                keyLastFour: string;
                sessionToken: string | null;
                expiresAt: string | null;
                planKey: string | null;
                scopes: string[];
            };
        };
        TestPersonaDeleteResponse: {
            data: {
                id: string;
                /** @constant */
                deleted: true;
                alreadyDeleted: boolean;
            };
        };
        TestPersonaList: {
            data: components["schemas"]["TestPersona"][];
        };
        TestPersonaLoginResponse: {
            data: {
                personaId: string;
                environmentId: string;
                portalUrl: string;
                handoffToken: string;
                expiresAt: string;
            };
        };
        TestPersonaRotateResponse: {
            data: {
                id: string;
                apiKey: string;
                keyLastFour: string;
                rotatedAt: string;
            };
        };
        UnitBalance: {
            unit: {
                key: string;
                /** @enum {string} */
                kind: "money" | "credits";
                code: string;
                displayName: string;
            };
            available: string;
            granted: string;
            revoked: string;
            consumed: string;
            exhausted: boolean;
            /** @enum {string} */
            source: "live" | "estimate";
            /** Format: date-time */
            asOf: string;
        };
        UsageLimitPlan: {
            key: string;
            version: number;
        };
        UsageMemberBucket: {
            actorId: string | null;
            actorType: string | null;
            label: string | null;
            summary: {
                [key: string]: number;
            };
            events: number;
        };
        UsageMeterLabel: {
            displayKey: string;
            label: string;
        };
        UsageSummary: {
            environmentId: string | null;
            /** @enum {string} */
            scope: "all" | "environment";
            totalRequests: number;
            requestsLast30Days: number;
            activeApiKeys: number;
            /** Format: date-time */
            periodStart: string;
            /** Format: date-time */
            periodEnd: string;
            byMember: components["schemas"]["UsageMemberBucket"][];
            byMemberTruncated: boolean;
            meterLabels: {
                [key: string]: components["schemas"]["UsageMeterLabel"];
            };
            unratable: components["schemas"]["UsageUnratable"];
        };
        UsageUnratable: {
            eventCount: number;
            topReasonCode: string | null;
            oldestQuarantinedAt: string | null;
            byReasonCode: {
                reasonCode: string;
                count: number;
            }[];
        };
        WebhookDelivery: {
            id: string;
            eventType: string;
            /**
             * @description pending: queued or being sent. success: the endpoint answered 2xx. failed: the last attempt failed; another is scheduled at nextAttemptAt, and when nextAttemptAt is null (a test send) nothing further is attempted. dead: every attempt failed; it will not be retried.
             * @enum {string}
             */
            status: "pending" | "success" | "failed" | "dead";
            attempts: number;
            lastAttemptAt: string | null;
            /** @description When the next attempt is scheduled. Null when no further attempt will be made (a success, a dead delivery, or a failed test send). */
            nextAttemptAt: string | null;
            responseStatus: number | null;
            environmentId: string | null;
            /** Format: date-time */
            createdAt: string;
        };
        WebhookDeliveryList: {
            data: components["schemas"]["WebhookDelivery"][];
            pagination: {
                total: number;
                limit: number;
                offset: number;
                hasMore: boolean;
            };
        };
        WebhookDeliveryRedeliverResponse: {
            data: components["schemas"]["WebhookDelivery"];
        };
        WebhookDeliveryResponse: {
            data: {
                id: string;
                eventType: string;
                /**
                 * @description pending: queued or being sent. success: the endpoint answered 2xx. failed: the last attempt failed; another is scheduled at nextAttemptAt, and when nextAttemptAt is null (a test send) nothing further is attempted. dead: every attempt failed; it will not be retried.
                 * @enum {string}
                 */
                status: "pending" | "success" | "failed" | "dead";
                attempts: number;
                lastAttemptAt: string | null;
                /** @description When the next attempt is scheduled. Null when no further attempt will be made (a success, a dead delivery, or a failed test send). */
                nextAttemptAt: string | null;
                responseStatus: number | null;
                environmentId: string | null;
                /** Format: date-time */
                createdAt: string;
                /** @description The exact event envelope sent to the endpoint. Requires webhook:delivery_payload_read. */
                payload?: {
                    id: string;
                    type: string;
                    /** Format: date-time */
                    createdAt: string;
                    businessId: string;
                    environmentId: string | null;
                    environment: {
                        id: string | null;
                        slug: string;
                        name: string;
                        /** @enum {string} */
                        kind: "production" | "preview";
                        branch: string | null;
                    };
                    data: {
                        [key: string]: unknown;
                    };
                };
                /** @description The last response diagnostic, capped at 4096 characters. When no HTTP response was received, a plain-language reason that never names a host or IP. Requires webhook:delivery_payload_read. */
                responseBody?: string | null;
            };
        };
        WebhookEndpoint: {
            id: string;
            /** @description Public delivery URL. For a managed tunnel receiver, /_fs/webhooks; backend names the receiving backend by its slug. */
            url: string;
            scope: string;
            environmentId: string | null;
            backend: string | null;
            events: string[];
            enabled: boolean;
            secretKeyRequired: boolean;
            failCount: number;
            pausedAt: string | null;
            /** Format: date-time */
            createdAt: string;
            /** Format: date-time */
            updatedAt: string;
        };
        WebhookEndpointCreateResponse: {
            data: components["schemas"]["WebhookEndpoint"];
        };
        WebhookEndpointDeleteResponse: {
            data: {
                /** @constant */
                deleted: true;
            };
        };
        WebhookEndpointList: {
            data: components["schemas"]["WebhookEndpoint"][];
            pagination: {
                total: number;
                limit: number;
                offset: number;
                hasMore: boolean;
            };
        };
        WebhookEndpointUpdateResponse: {
            data: components["schemas"]["WebhookEndpoint"];
        };
        WebhookEventTypeList: {
            data: {
                events: {
                    /** @enum {string} */
                    name: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed";
                    description: string;
                }[];
            };
        };
        WebhookRedeliverResponse: {
            data: {
                redelivered: number;
            };
        };
        WebhookTestResponse: {
            data: components["schemas"]["WebhookTestResult"];
        };
        WebhookTestResult: {
            success: boolean;
            status: number | null;
            durationMs: number;
            /** @description The test delivery's id in the deliveries log; null when the attempt could not be recorded. */
            deliveryId: string | null;
            responseBody: string | null;
            error: string | null;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export type operations = Record<string, never>;
