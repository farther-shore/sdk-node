import { type ListQuery } from "./define.js";
type TokenRef = {
    tokenId: string;
};
export declare const makerTokenOperations: {
    "makerTokens.permissionCatalog.read": import("./define.js").OperationEntry<void, {
        entries: {
            subject: string;
            title: string;
            permissions: import("../generated/schemas.js").components["schemas"]["MakerDelegablePermission"][];
        }[];
    }, {
        entries: {
            subject: string;
            title: string;
            permissions: import("../generated/schemas.js").components["schemas"]["MakerDelegablePermission"][];
        }[];
    }, false>;
    "makerTokens.list": import("./define.js").OperationEntry<{
        limit?: number;
        offset?: number;
        /**
         * Filter on `id`, `name`, `origin`, `revoked` or `businessScopeMode`;
         * sort on `id`, `name`, `createdAt`, `lastUsedAt` or `revokedAt`;
         * `q` searches the name and the last four characters.
         */
        query?: ListQuery;
    } | undefined, {
        data: import("../generated/schemas.js").components["schemas"]["MakerTokenSummary"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, {
        data: import("../generated/schemas.js").components["schemas"]["MakerTokenSummary"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
    }, false>;
    "makerTokens.revoke": import("./define.js").OperationEntry<TokenRef, void, void, false>;
};
export {};
