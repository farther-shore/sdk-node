import type { AgentConfig } from "../types.js";
type BusinessRef = {
    businessId: string;
};
type AgentRef = BusinessRef & {
    role: string;
};
export declare const agentOperations: {
    "agents.list": import("./define.js").OperationEntry<BusinessRef, {
        agents: import("../generated/schemas.js").components["schemas"]["Agent"][];
        availableRoles: string[];
    }, {
        agents: import("../generated/schemas.js").components["schemas"]["Agent"][];
        availableRoles: string[];
    }, false>;
    "agents.status": import("./define.js").OperationEntry<AgentRef, {
        id: string;
        role: string;
        enabled: boolean;
        config: import("../generated/schemas.js").components["schemas"]["AgentConfig"];
        lastRunAt: string | null;
        createdAt: string;
        updatedAt: string;
        recentRuns: import("../generated/schemas.js").components["schemas"]["AgentRun"][];
        usage: {
            tokensIn: number;
            tokensOut: number;
            actionsCount: number;
        };
        catalog: import("../generated/schemas.js").components["schemas"]["AgentCatalogEntry"][];
    }, {
        id: string;
        role: string;
        enabled: boolean;
        config: import("../generated/schemas.js").components["schemas"]["AgentConfig"];
        lastRunAt: string | null;
        createdAt: string;
        updatedAt: string;
        recentRuns: import("../generated/schemas.js").components["schemas"]["AgentRun"][];
        usage: {
            tokensIn: number;
            tokensOut: number;
            actionsCount: number;
        };
        catalog: import("../generated/schemas.js").components["schemas"]["AgentCatalogEntry"][];
    }, false>;
    "agents.runs.show": import("./define.js").OperationEntry<BusinessRef & {
        role: string;
    } & {
        runId: string;
    }, {
        run: {
            id: string;
            status: "queued" | "dispatched" | "succeeded" | "failed" | "stale";
            trigger: "tick" | "manual";
            dispatchedAt: string | null;
            finishedAt: string | null;
            errorCode: string | null;
            errorMessage: string | null;
            createdAt: string;
            degraded: boolean;
            result: {
                [key: string]: unknown;
            } | null;
            trace: {
                [key: string]: unknown;
            } | null;
        };
        launches: import("../generated/schemas.js").components["schemas"]["AgentLaunch"][];
        actions: import("../generated/schemas.js").components["schemas"]["AgentAction"][];
    }, {
        run: {
            id: string;
            status: "queued" | "dispatched" | "succeeded" | "failed" | "stale";
            trigger: "tick" | "manual";
            dispatchedAt: string | null;
            finishedAt: string | null;
            errorCode: string | null;
            errorMessage: string | null;
            createdAt: string;
            degraded: boolean;
            result: {
                [key: string]: unknown;
            } | null;
            trace: {
                [key: string]: unknown;
            } | null;
        };
        launches: import("../generated/schemas.js").components["schemas"]["AgentLaunch"][];
        actions: import("../generated/schemas.js").components["schemas"]["AgentAction"][];
    }, false>;
    "agents.enable": import("./define.js").OperationEntry<BusinessRef & {
        role: string;
    } & {
        config?: AgentConfig;
    }, {
        id: string;
        role: string;
        enabled: boolean;
        config: import("../generated/schemas.js").components["schemas"]["AgentConfig"];
        lastRunAt: string | null;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        role: string;
        enabled: boolean;
        config: import("../generated/schemas.js").components["schemas"]["AgentConfig"];
        lastRunAt: string | null;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "agents.disable": import("./define.js").OperationEntry<BusinessRef & {
        role: string;
    } & {
        config?: AgentConfig;
    }, {
        id: string;
        role: string;
        enabled: boolean;
        config: import("../generated/schemas.js").components["schemas"]["AgentConfig"];
        lastRunAt: string | null;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        role: string;
        enabled: boolean;
        config: import("../generated/schemas.js").components["schemas"]["AgentConfig"];
        lastRunAt: string | null;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "bulletin.list": import("./define.js").OperationEntry<BusinessRef & {
        kind?: string;
        status?: string;
        cursor?: string;
        limit?: number | string;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["BulletinPost"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["BulletinPost"][];
        nextCursor: string | null;
    }, false>;
    "bulletin.read": import("./define.js").OperationEntry<BusinessRef & {
        postId: string;
    }, {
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
        createdAt: string;
        updatedAt: string;
    }, {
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
        createdAt: string;
        updatedAt: string;
    }, false>;
    "bulletin.ack": import("./define.js").OperationEntry<BusinessRef & {
        postId: string;
    }, {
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
        createdAt: string;
        updatedAt: string;
    }, {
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
        createdAt: string;
        updatedAt: string;
    }, false>;
    "bulletin.resolve": import("./define.js").OperationEntry<BusinessRef & {
        postId: string;
    }, {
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
        createdAt: string;
        updatedAt: string;
    }, {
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
        createdAt: string;
        updatedAt: string;
    }, false>;
};
export {};
