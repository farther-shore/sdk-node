import { type RequestBody } from "./define.js";
type BusinessRef = {
    businessId: string;
};
type Cursor = {
    cursor?: string;
    limit?: number;
};
export declare const platformOperations: {
    "platform.resourceCounts.report": import("./define.js").OperationEntry<BusinessRef & {
        resource: string;
        body: RequestBody;
    }, {
        resourceCount: import("../generated/schemas.js").components["schemas"]["ResourceCount"];
    }, {
        resourceCount: import("../generated/schemas.js").components["schemas"]["ResourceCount"];
    }, false>;
    "platform.denials.read": import("./define.js").OperationEntry<BusinessRef & {
        requestId: string;
    }, {
        denialEvent: import("../generated/schemas.js").components["schemas"]["DenialEvent"];
    }, {
        denialEvent: import("../generated/schemas.js").components["schemas"]["DenialEvent"];
    }, false>;
    "platform.dependents.read": import("./define.js").OperationEntry<BusinessRef & {
        route: string;
        since?: string;
        environmentId?: string;
    }, {
        businessId: string;
        routeKey: string;
        environmentId: string | null;
        sinceMs: number;
        count: number;
        truncated: boolean;
        consumers: import("../generated/schemas.js").components["schemas"]["BusinessDependent"][];
    }, {
        businessId: string;
        routeKey: string;
        environmentId: string | null;
        sinceMs: number;
        count: number;
        truncated: boolean;
        consumers: import("../generated/schemas.js").components["schemas"]["BusinessDependent"][];
    }, false>;
    "platform.workflowControl.replay": import("./define.js").OperationEntry<{
        body: RequestBody;
    }, {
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
    } | {
        status: "preview_only";
        businessId: string;
        periodStart: string;
        periodEnd: string;
        dryRun: true;
        scope: {
            subscriptions: number;
            usageEvents: number;
        };
        message: string;
    }, {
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
    } | {
        status: "preview_only";
        businessId: string;
        periodStart: string;
        periodEnd: string;
        dryRun: true;
        scope: {
            subscriptions: number;
            usageEvents: number;
        };
        message: string;
    }, false>;
    "platform.workflowControl.rollback": import("./define.js").OperationEntry<{
        body: RequestBody;
    }, {
        status: "preview_only";
        businessId: string;
        commitSha: string;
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
    }, {
        status: "preview_only";
        businessId: string;
        commitSha: string;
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
    }, false>;
    "automationRules.read": import("./define.js").OperationEntry<BusinessRef & Cursor & {
        env?: string;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["AutomationRule"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["AutomationRule"][];
        nextCursor: string | null;
    }, false>;
    "automationRules.get": import("./define.js").OperationEntry<BusinessRef & {
        ruleId: string;
    }, {
        name: string;
        trigger: {
            eventType: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed" | "change_set.created" | "change_set.approved" | "change_set.applied" | "change_set.rolled_back" | "change_set.cancelled" | "authz.decision" | "repo.changed" | "automation.rule_fired" | "automation.action_succeeded" | "automation.action_failed" | "automation.action_denied" | "automation.notification" | "access_request.created" | "access_request.resolved" | "build.failed" | "product.published" | "pr.review_posted" | "webhook_endpoint.paused" | "api_key.created" | "api_key.revoked" | "api_key.rotated" | "member.invited" | "member.added" | "member.role_changed" | "member.removed" | "release.published" | "release.rolled_back" | "frontend.activated" | "build.queued" | "build.started" | "build.succeeded" | "build.cancelled" | "build.superseded" | "build.cache_hit" | "preview.created" | "preview.deleted" | "segment.entered" | "segment.exited" | "message.queued" | "message.sent" | "message.delivered" | "message.bounced" | "message.complained" | "message.opened" | "message.clicked" | "message.unsubscribed" | "notification_preference.updated" | "operator.data_accessed" | "customer.erased" | "metric.threshold_crossed" | "webhook.delivery_failed" | "meter.renamed" | "plan.version_published" | "usage_unit.rebased" | "analytics.retention_changed";
            filter?: {
                subjectType?: string;
                subjectId?: string;
            };
        };
        conditions: {
            path: string;
            operator: "eq" | "neq" | "gt" | "lt" | "contains" | "path_prefix";
            value: string | number | boolean;
        }[];
        actions: ({
            kind: "emit_webhook_event";
            event: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached";
            payload: {
                [key: string]: unknown;
            };
        } | {
            kind: "create_notification";
            level: "info" | "warning" | "critical";
            message: string;
        } | {
            kind: "propose_change_set";
            intent: string;
            roleKey: string;
            permissions: string[];
        } | {
            kind: "notify_audience";
            audience: {
                [key: string]: unknown;
            };
            class: "product_update" | "transactional";
            subject: string;
            body: string;
        })[];
        enabled: boolean;
        schemaVersion: number;
        id: string;
        businessId: string;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
    }, {
        name: string;
        trigger: {
            eventType: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed" | "change_set.created" | "change_set.approved" | "change_set.applied" | "change_set.rolled_back" | "change_set.cancelled" | "authz.decision" | "repo.changed" | "automation.rule_fired" | "automation.action_succeeded" | "automation.action_failed" | "automation.action_denied" | "automation.notification" | "access_request.created" | "access_request.resolved" | "build.failed" | "product.published" | "pr.review_posted" | "webhook_endpoint.paused" | "api_key.created" | "api_key.revoked" | "api_key.rotated" | "member.invited" | "member.added" | "member.role_changed" | "member.removed" | "release.published" | "release.rolled_back" | "frontend.activated" | "build.queued" | "build.started" | "build.succeeded" | "build.cancelled" | "build.superseded" | "build.cache_hit" | "preview.created" | "preview.deleted" | "segment.entered" | "segment.exited" | "message.queued" | "message.sent" | "message.delivered" | "message.bounced" | "message.complained" | "message.opened" | "message.clicked" | "message.unsubscribed" | "notification_preference.updated" | "operator.data_accessed" | "customer.erased" | "metric.threshold_crossed" | "webhook.delivery_failed" | "meter.renamed" | "plan.version_published" | "usage_unit.rebased" | "analytics.retention_changed";
            filter?: {
                subjectType?: string;
                subjectId?: string;
            };
        };
        conditions: {
            path: string;
            operator: "eq" | "neq" | "gt" | "lt" | "contains" | "path_prefix";
            value: string | number | boolean;
        }[];
        actions: ({
            kind: "emit_webhook_event";
            event: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached";
            payload: {
                [key: string]: unknown;
            };
        } | {
            kind: "create_notification";
            level: "info" | "warning" | "critical";
            message: string;
        } | {
            kind: "propose_change_set";
            intent: string;
            roleKey: string;
            permissions: string[];
        } | {
            kind: "notify_audience";
            audience: {
                [key: string]: unknown;
            };
            class: "product_update" | "transactional";
            subject: string;
            body: string;
        })[];
        enabled: boolean;
        schemaVersion: number;
        id: string;
        businessId: string;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "automationRules.create": import("./define.js").OperationEntry<BusinessRef & {
        body: RequestBody;
    }, {
        name: string;
        trigger: {
            eventType: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed" | "change_set.created" | "change_set.approved" | "change_set.applied" | "change_set.rolled_back" | "change_set.cancelled" | "authz.decision" | "repo.changed" | "automation.rule_fired" | "automation.action_succeeded" | "automation.action_failed" | "automation.action_denied" | "automation.notification" | "access_request.created" | "access_request.resolved" | "build.failed" | "product.published" | "pr.review_posted" | "webhook_endpoint.paused" | "api_key.created" | "api_key.revoked" | "api_key.rotated" | "member.invited" | "member.added" | "member.role_changed" | "member.removed" | "release.published" | "release.rolled_back" | "frontend.activated" | "build.queued" | "build.started" | "build.succeeded" | "build.cancelled" | "build.superseded" | "build.cache_hit" | "preview.created" | "preview.deleted" | "segment.entered" | "segment.exited" | "message.queued" | "message.sent" | "message.delivered" | "message.bounced" | "message.complained" | "message.opened" | "message.clicked" | "message.unsubscribed" | "notification_preference.updated" | "operator.data_accessed" | "customer.erased" | "metric.threshold_crossed" | "webhook.delivery_failed" | "meter.renamed" | "plan.version_published" | "usage_unit.rebased" | "analytics.retention_changed";
            filter?: {
                subjectType?: string;
                subjectId?: string;
            };
        };
        conditions: {
            path: string;
            operator: "eq" | "neq" | "gt" | "lt" | "contains" | "path_prefix";
            value: string | number | boolean;
        }[];
        actions: ({
            kind: "emit_webhook_event";
            event: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached";
            payload: {
                [key: string]: unknown;
            };
        } | {
            kind: "create_notification";
            level: "info" | "warning" | "critical";
            message: string;
        } | {
            kind: "propose_change_set";
            intent: string;
            roleKey: string;
            permissions: string[];
        } | {
            kind: "notify_audience";
            audience: {
                [key: string]: unknown;
            };
            class: "product_update" | "transactional";
            subject: string;
            body: string;
        })[];
        enabled: boolean;
        schemaVersion: number;
        id: string;
        businessId: string;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
    }, {
        name: string;
        trigger: {
            eventType: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed" | "change_set.created" | "change_set.approved" | "change_set.applied" | "change_set.rolled_back" | "change_set.cancelled" | "authz.decision" | "repo.changed" | "automation.rule_fired" | "automation.action_succeeded" | "automation.action_failed" | "automation.action_denied" | "automation.notification" | "access_request.created" | "access_request.resolved" | "build.failed" | "product.published" | "pr.review_posted" | "webhook_endpoint.paused" | "api_key.created" | "api_key.revoked" | "api_key.rotated" | "member.invited" | "member.added" | "member.role_changed" | "member.removed" | "release.published" | "release.rolled_back" | "frontend.activated" | "build.queued" | "build.started" | "build.succeeded" | "build.cancelled" | "build.superseded" | "build.cache_hit" | "preview.created" | "preview.deleted" | "segment.entered" | "segment.exited" | "message.queued" | "message.sent" | "message.delivered" | "message.bounced" | "message.complained" | "message.opened" | "message.clicked" | "message.unsubscribed" | "notification_preference.updated" | "operator.data_accessed" | "customer.erased" | "metric.threshold_crossed" | "webhook.delivery_failed" | "meter.renamed" | "plan.version_published" | "usage_unit.rebased" | "analytics.retention_changed";
            filter?: {
                subjectType?: string;
                subjectId?: string;
            };
        };
        conditions: {
            path: string;
            operator: "eq" | "neq" | "gt" | "lt" | "contains" | "path_prefix";
            value: string | number | boolean;
        }[];
        actions: ({
            kind: "emit_webhook_event";
            event: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached";
            payload: {
                [key: string]: unknown;
            };
        } | {
            kind: "create_notification";
            level: "info" | "warning" | "critical";
            message: string;
        } | {
            kind: "propose_change_set";
            intent: string;
            roleKey: string;
            permissions: string[];
        } | {
            kind: "notify_audience";
            audience: {
                [key: string]: unknown;
            };
            class: "product_update" | "transactional";
            subject: string;
            body: string;
        })[];
        enabled: boolean;
        schemaVersion: number;
        id: string;
        businessId: string;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "automationRules.update": import("./define.js").OperationEntry<BusinessRef & {
        ruleId: string;
        body: RequestBody;
    }, {
        name: string;
        trigger: {
            eventType: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed" | "change_set.created" | "change_set.approved" | "change_set.applied" | "change_set.rolled_back" | "change_set.cancelled" | "authz.decision" | "repo.changed" | "automation.rule_fired" | "automation.action_succeeded" | "automation.action_failed" | "automation.action_denied" | "automation.notification" | "access_request.created" | "access_request.resolved" | "build.failed" | "product.published" | "pr.review_posted" | "webhook_endpoint.paused" | "api_key.created" | "api_key.revoked" | "api_key.rotated" | "member.invited" | "member.added" | "member.role_changed" | "member.removed" | "release.published" | "release.rolled_back" | "frontend.activated" | "build.queued" | "build.started" | "build.succeeded" | "build.cancelled" | "build.superseded" | "build.cache_hit" | "preview.created" | "preview.deleted" | "segment.entered" | "segment.exited" | "message.queued" | "message.sent" | "message.delivered" | "message.bounced" | "message.complained" | "message.opened" | "message.clicked" | "message.unsubscribed" | "notification_preference.updated" | "operator.data_accessed" | "customer.erased" | "metric.threshold_crossed" | "webhook.delivery_failed" | "meter.renamed" | "plan.version_published" | "usage_unit.rebased" | "analytics.retention_changed";
            filter?: {
                subjectType?: string;
                subjectId?: string;
            };
        };
        conditions: {
            path: string;
            operator: "eq" | "neq" | "gt" | "lt" | "contains" | "path_prefix";
            value: string | number | boolean;
        }[];
        actions: ({
            kind: "emit_webhook_event";
            event: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached";
            payload: {
                [key: string]: unknown;
            };
        } | {
            kind: "create_notification";
            level: "info" | "warning" | "critical";
            message: string;
        } | {
            kind: "propose_change_set";
            intent: string;
            roleKey: string;
            permissions: string[];
        } | {
            kind: "notify_audience";
            audience: {
                [key: string]: unknown;
            };
            class: "product_update" | "transactional";
            subject: string;
            body: string;
        })[];
        enabled: boolean;
        schemaVersion: number;
        id: string;
        businessId: string;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
    }, {
        name: string;
        trigger: {
            eventType: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed" | "change_set.created" | "change_set.approved" | "change_set.applied" | "change_set.rolled_back" | "change_set.cancelled" | "authz.decision" | "repo.changed" | "automation.rule_fired" | "automation.action_succeeded" | "automation.action_failed" | "automation.action_denied" | "automation.notification" | "access_request.created" | "access_request.resolved" | "build.failed" | "product.published" | "pr.review_posted" | "webhook_endpoint.paused" | "api_key.created" | "api_key.revoked" | "api_key.rotated" | "member.invited" | "member.added" | "member.role_changed" | "member.removed" | "release.published" | "release.rolled_back" | "frontend.activated" | "build.queued" | "build.started" | "build.succeeded" | "build.cancelled" | "build.superseded" | "build.cache_hit" | "preview.created" | "preview.deleted" | "segment.entered" | "segment.exited" | "message.queued" | "message.sent" | "message.delivered" | "message.bounced" | "message.complained" | "message.opened" | "message.clicked" | "message.unsubscribed" | "notification_preference.updated" | "operator.data_accessed" | "customer.erased" | "metric.threshold_crossed" | "webhook.delivery_failed" | "meter.renamed" | "plan.version_published" | "usage_unit.rebased" | "analytics.retention_changed";
            filter?: {
                subjectType?: string;
                subjectId?: string;
            };
        };
        conditions: {
            path: string;
            operator: "eq" | "neq" | "gt" | "lt" | "contains" | "path_prefix";
            value: string | number | boolean;
        }[];
        actions: ({
            kind: "emit_webhook_event";
            event: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached";
            payload: {
                [key: string]: unknown;
            };
        } | {
            kind: "create_notification";
            level: "info" | "warning" | "critical";
            message: string;
        } | {
            kind: "propose_change_set";
            intent: string;
            roleKey: string;
            permissions: string[];
        } | {
            kind: "notify_audience";
            audience: {
                [key: string]: unknown;
            };
            class: "product_update" | "transactional";
            subject: string;
            body: string;
        })[];
        enabled: boolean;
        schemaVersion: number;
        id: string;
        businessId: string;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "automationRules.delete": import("./define.js").OperationEntry<BusinessRef & {
        ruleId: string;
    }, void, void, false>;
    "knowledge.guide.read": import("./define.js").OperationEntry<Cursor | undefined, {
        items: import("../generated/schemas.js").components["schemas"]["KnowledgeResource"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["KnowledgeResource"][];
        nextCursor: string | null;
    }, false>;
    "knowledge.business.read": import("./define.js").OperationEntry<BusinessRef & Cursor, {
        items: import("../generated/schemas.js").components["schemas"]["KnowledgeResource"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["KnowledgeResource"][];
        nextCursor: string | null;
    }, false>;
};
export {};
