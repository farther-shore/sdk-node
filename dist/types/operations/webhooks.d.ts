type BusinessRef = {
    businessId: string;
};
type WebhookRef = BusinessRef & {
    webhookId: string;
};
type TestInput = WebhookRef & {
    /** A catalog event type to sample; omitted = `webhook.test`. */
    type?: string;
};
export declare const webhookOperations: {
    "webhooks.read": import("./define.js").OperationEntry<BusinessRef & {
        limit?: number | string;
        offset?: number;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpoint"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpoint"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, false>;
    "webhooks.create": import("./define.js").OperationEntry<BusinessRef & {
        url?: string;
        events: string[];
        /**
         * The environments whose events it receives: all | production |
         * non-production | kind:<kind> | env:<environment>. Default production.
         */
        scope?: string;
        /** One environment directly (= scope env:<environment>). */
        environmentId?: string | null;
        /**
         * Make it the managed receiver of one backend deployment (slug or
         * deployment id); it takes that deployment's scope.
         */
        backend?: string;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpointIssuance"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpointIssuance"];
    }, false>;
    "webhooks.update": import("./define.js").OperationEntry<BusinessRef & {
        webhookId: string;
    } & {
        url?: string;
        events?: string[];
        enabled?: boolean;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpoint"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpoint"];
    }, false>;
    "webhooks.delete": import("./define.js").OperationEntry<WebhookRef, {
        data: {
            deleted: true;
        };
    }, {
        data: {
            deleted: true;
        };
    }, false>;
    "webhooks.test": import("./define.js").OperationEntry<TestInput, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookTestResult"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookTestResult"];
    }, false>;
    "webhooks.trigger": import("./define.js").OperationEntry<BusinessRef & {
        webhookId: string;
    } & {
        /** The catalog event type to send a sample of (required). */
        type: string;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookTestResult"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookTestResult"];
    }, false>;
    "webhooks.rotateSecret": import("./define.js").OperationEntry<WebhookRef, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpointRotation"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookEndpointRotation"];
    }, false>;
    "webhooks.redeliver": import("./define.js").OperationEntry<BusinessRef & {
        webhookId: string;
    } & {
        /** Redeliver deliveries created at or after this ISO time. */
        since: string;
        /** …and before this ISO time; omitted = now. */
        until?: string;
    }, {
        data: {
            redelivered: number;
        };
    }, {
        data: {
            redelivered: number;
        };
    }, false>;
    "webhooks.eventType.read": import("./define.js").OperationEntry<BusinessRef, {
        data: {
            events: {
                name: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed";
                description: string;
            }[];
        };
    }, {
        data: {
            events: {
                name: "subscription.created" | "subscription.updated" | "subscription.canceled" | "payment.succeeded" | "payment.failed" | "entitlement.changed" | "usage.threshold_reached" | "balance.low" | "balance.exhausted" | "customer.created" | "customer.deleted" | "customer.member.added" | "customer.member.updated" | "customer.member.removed";
                description: string;
            }[];
        };
    }, false>;
    "webhooks.delivery.read": import("./define.js").OperationEntry<BusinessRef & {
        webhookId: string;
    } & {
        limit?: number | string;
        offset?: number | string;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookDelivery"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookDelivery"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, false>;
    "webhooks.delivery.get": import("./define.js").OperationEntry<BusinessRef & {
        webhookId: string;
    } & {
        deliveryId: string;
    }, {
        data: {
            id: string;
            eventType: string;
            status: "pending" | "success" | "failed" | "dead";
            attempts: number;
            lastAttemptAt: string | null;
            nextAttemptAt: string | null;
            responseStatus: number | null;
            environmentId: string | null;
            createdAt: string;
            payload?: {
                id: string;
                type: string;
                createdAt: string;
                businessId: string;
                environmentId: string | null;
                environment: {
                    id: string | null;
                    slug: string;
                    name: string;
                    kind: "production" | "preview";
                    branch: string | null;
                };
                data: {
                    [key: string]: unknown;
                };
            };
            responseBody?: string | null;
        };
    }, {
        data: {
            id: string;
            eventType: string;
            status: "pending" | "success" | "failed" | "dead";
            attempts: number;
            lastAttemptAt: string | null;
            nextAttemptAt: string | null;
            responseStatus: number | null;
            environmentId: string | null;
            createdAt: string;
            payload?: {
                id: string;
                type: string;
                createdAt: string;
                businessId: string;
                environmentId: string | null;
                environment: {
                    id: string | null;
                    slug: string;
                    name: string;
                    kind: "production" | "preview";
                    branch: string | null;
                };
                data: {
                    [key: string]: unknown;
                };
            };
            responseBody?: string | null;
        };
    }, false>;
    "webhooks.delivery.redeliver": import("./define.js").OperationEntry<BusinessRef & {
        webhookId: string;
    } & {
        deliveryId: string;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookDelivery"];
    }, {
        data: import("../generated/schemas.js").components["schemas"]["WebhookDelivery"];
    }, false>;
    "webhooks.delivery.payload.read": import("./define.js").OperationEntry<BusinessRef & {
        webhookId: string;
    } & {
        deliveryId: string;
    }, {
        data: {
            id: string;
            eventType: string;
            status: "pending" | "success" | "failed" | "dead";
            attempts: number;
            lastAttemptAt: string | null;
            nextAttemptAt: string | null;
            responseStatus: number | null;
            environmentId: string | null;
            createdAt: string;
            payload?: {
                id: string;
                type: string;
                createdAt: string;
                businessId: string;
                environmentId: string | null;
                environment: {
                    id: string | null;
                    slug: string;
                    name: string;
                    kind: "production" | "preview";
                    branch: string | null;
                };
                data: {
                    [key: string]: unknown;
                };
            };
            responseBody?: string | null;
        };
    }, {
        data: {
            id: string;
            eventType: string;
            status: "pending" | "success" | "failed" | "dead";
            attempts: number;
            lastAttemptAt: string | null;
            nextAttemptAt: string | null;
            responseStatus: number | null;
            environmentId: string | null;
            createdAt: string;
            payload?: {
                id: string;
                type: string;
                createdAt: string;
                businessId: string;
                environmentId: string | null;
                environment: {
                    id: string | null;
                    slug: string;
                    name: string;
                    kind: "production" | "preview";
                    branch: string | null;
                };
                data: {
                    [key: string]: unknown;
                };
            };
            responseBody?: string | null;
        };
    }, false>;
};
export {};
