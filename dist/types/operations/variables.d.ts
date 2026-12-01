type VariableRef = {
    businessId: string;
    name: string;
    /** Omit for a business-wide binding. */
    environmentId?: string;
};
type WriteInput = VariableRef & {
    value: string;
};
type CreateInput = WriteInput & {
    /** Exclude this business-wide secret from previews. Fixed at creation. */
    productionOnly?: boolean;
};
export declare const variableOperations: {
    "variables.read": import("./define.js").OperationEntry<{
        businessId: string;
        environmentId?: string;
    }, {
        name: string;
        scope: "business-wide" | "environment" | "production-only" | "inherited";
        environmentId: string | null;
        productionOnly: boolean;
        inheritedFrom: "main" | null;
        unavailableReason: string | null;
        visibility: "public" | "secret";
        value: string | null;
        hasValue: boolean;
        lifecycleStatus: "PENDING" | "ACTIVE" | "REVOKING" | "REVOKED" | "DELETE_PENDING" | "DELETED";
        version: number | null;
    }[], {
        name: string;
        scope: "business-wide" | "environment" | "production-only" | "inherited";
        environmentId: string | null;
        productionOnly: boolean;
        inheritedFrom: "main" | null;
        unavailableReason: string | null;
        visibility: "public" | "secret";
        value: string | null;
        hasValue: boolean;
        lifecycleStatus: "PENDING" | "ACTIVE" | "REVOKING" | "REVOKED" | "DELETE_PENDING" | "DELETED";
        version: number | null;
    }[], false>;
    "variables.create": import("./define.js").OperationEntry<CreateInput, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, false>;
    "variables.rotate": import("./define.js").OperationEntry<WriteInput, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, false>;
    "variables.revoke": import("./define.js").OperationEntry<VariableRef, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, false>;
    "variables.delete": import("./define.js").OperationEntry<VariableRef, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, false>;
    "variables.operation.read": import("./define.js").OperationEntry<{
        businessId: string;
        operationId: string;
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, {
        operationId: string;
        kind: "CREATE" | "ROTATE" | "REVOKE" | "DELETE";
        status: "PENDING" | "PROCESSING" | "WAITING_RETRY" | "SUCCEEDED" | "ABORTED";
        version: number;
        pending: boolean;
        attemptCount: number;
        nextAttemptAt: string;
        lastAttemptAt: string | null;
        lastError: {
            code: "SECRET_PUBLICATION_FAILED";
            message: string;
        } | null;
        completedAt: string | null;
        impact: import("../generated/schemas.js").components["schemas"]["SecretMutationImpact"];
    }, false>;
};
export {};
