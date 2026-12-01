import type { NotificationPreferences } from "../types.js";
type AuditFilter = {
    organizationId: string;
    action?: string;
    actorUserId?: string;
    decision?: string;
    from?: string;
    to?: string;
    limit?: number;
};
type BusinessAuditFilter = AuditFilter & {
    businessId: string;
};
export declare const auditNotificationOperations: {
    "auditLogs.read": import("./define.js").OperationEntry<AuditFilter & {
        cursor?: string;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["AuditLogEntry"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["AuditLogEntry"][];
        nextCursor: string | null;
    }, false>;
    "auditLogs.business.read": import("./define.js").OperationEntry<AuditFilter & {
        businessId: string;
    } & {
        cursor?: string;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["AuditLogEntry"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["AuditLogEntry"][];
        nextCursor: string | null;
    }, false>;
    "auditLogs.export": import("./define.js").OperationEntry<AuditFilter, string, string, false>;
    "auditLogs.business.export": import("./define.js").OperationEntry<BusinessAuditFilter, string, string, false>;
    "notifications.preferences.read": import("./define.js").OperationEntry<{
        businessId: string;
    }, {
        master: boolean;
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
    }, {
        master: boolean;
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
    }, false>;
    "notifications.preferences.update": import("./define.js").OperationEntry<{
        businessId: string;
        master?: boolean;
        categories?: NotificationPreferences["categories"];
    }, {
        master: boolean;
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
    }, {
        master: boolean;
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
    }, false>;
};
export {};
