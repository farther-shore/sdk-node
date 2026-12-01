import { type ListQuery } from "./define.js";
type OrganizationRef = {
    organizationId: string;
};
type RoleRef = OrganizationRef & {
    roleKey: string;
};
export declare const organizationOperations: {
    "organizations.list": import("./define.js").OperationEntry<void, {
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
        roleKey: string | null;
        principalKind: "browser_user" | "cli_user" | "maker_token";
    }[], {
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
        roleKey: string | null;
        principalKind: "browser_user" | "cli_user" | "maker_token";
    }[], false>;
    "organizations.create": import("./define.js").OperationEntry<{
        name: string;
        type: "team" | "company";
    }, {
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
        roleKey: "owner";
    }, {
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
        roleKey: "owner";
    }, false>;
    "organizations.overview.read": import("./define.js").OperationEntry<OrganizationRef, {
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
        businesses: import("../generated/schemas.js").components["schemas"]["OrganizationOverviewBusiness"][];
        recentActivity: import("../generated/schemas.js").components["schemas"]["OrganizationOverviewActivity"][];
    }, {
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
        businesses: import("../generated/schemas.js").components["schemas"]["OrganizationOverviewBusiness"][];
        recentActivity: import("../generated/schemas.js").components["schemas"]["OrganizationOverviewActivity"][];
    }, false>;
    "organizations.bulletin.read": import("./define.js").OperationEntry<OrganizationRef & {
        kind?: string;
        status?: string;
        cursor?: string;
        limit?: number;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["OrganizationBulletinPost"][];
        nextCursor: string | null;
    }, {
        items: import("../generated/schemas.js").components["schemas"]["OrganizationBulletinPost"][];
        nextCursor: string | null;
    }, false>;
    "organizations.sellerDetails.read": import("./define.js").OperationEntry<OrganizationRef, {
        sellerIdentity: import("../generated/schemas.js").components["schemas"]["SellerIdentity"] | null;
        status: "not_connected" | "incomplete" | "complete";
    }, {
        sellerIdentity: import("../generated/schemas.js").components["schemas"]["SellerIdentity"] | null;
        status: "not_connected" | "incomplete" | "complete";
    }, false>;
    "organizations.role.list": import("./define.js").OperationEntry<OrganizationRef & {
        query?: ListQuery;
    }, {
        roles: import("../generated/schemas.js").components["schemas"]["OrganizationRole"][];
        permissionCatalog: {
            key: import("../generated/schemas.js").components["schemas"]["PlatformPermission"];
            title: string;
            description: string;
            domain: string;
            effect: "read" | "write";
            delegation: "maker_token" | "user_session_only" | "browser_only";
        }[];
        grantablePermissionKeys: import("../generated/schemas.js").components["schemas"]["PlatformPermission"][];
        permissions: {
            canCreate: boolean;
            canEdit: boolean;
            canDelete: boolean;
        };
    }, {
        roles: import("../generated/schemas.js").components["schemas"]["OrganizationRole"][];
        permissionCatalog: {
            key: import("../generated/schemas.js").components["schemas"]["PlatformPermission"];
            title: string;
            description: string;
            domain: string;
            effect: "read" | "write";
            delegation: "maker_token" | "user_session_only" | "browser_only";
        }[];
        grantablePermissionKeys: import("../generated/schemas.js").components["schemas"]["PlatformPermission"][];
        permissions: {
            canCreate: boolean;
            canEdit: boolean;
            canDelete: boolean;
        };
    }, false>;
    "organizations.role.show": import("./define.js").OperationEntry<RoleRef, {
        id: string;
        organizationId: string;
        key: string;
        name: string;
        description: string | null;
        builtIn: boolean;
        permissions: import("../generated/schemas.js").components["schemas"]["PlatformPermission"][];
        memberCount: number;
        canEdit: boolean;
        canDelete: boolean;
        createdAt: string;
        updatedAt: string;
    }, {
        id: string;
        organizationId: string;
        key: string;
        name: string;
        description: string | null;
        builtIn: boolean;
        permissions: import("../generated/schemas.js").components["schemas"]["PlatformPermission"][];
        memberCount: number;
        canEdit: boolean;
        canDelete: boolean;
        createdAt: string;
        updatedAt: string;
    }, false>;
    "organizations.member.list": import("./define.js").OperationEntry<OrganizationRef & {
        query?: ListQuery;
        limit?: number;
        offset?: number;
    }, {
        primaryOwnerUserId: string;
        viewerRoleKey: string;
        members: import("../generated/schemas.js").components["schemas"]["OrganizationMember"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        organizationType: "personal";
        ownershipMode: "fixed_single";
        permissions: {
            canInvite: boolean;
            allowedInvitationRoleKeys: string[];
            canManageRoles: boolean;
            canTransferPrimaryOwnership: false;
        };
    } | {
        primaryOwnerUserId: string;
        viewerRoleKey: string;
        members: import("../generated/schemas.js").components["schemas"]["OrganizationMember"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        organizationType: "team" | "company";
        ownershipMode: "transferable_multi";
        permissions: import("../generated/schemas.js").components["schemas"]["OrganizationViewerPermissions"];
    }, {
        primaryOwnerUserId: string;
        viewerRoleKey: string;
        members: import("../generated/schemas.js").components["schemas"]["OrganizationMember"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        organizationType: "personal";
        ownershipMode: "fixed_single";
        permissions: {
            canInvite: boolean;
            allowedInvitationRoleKeys: string[];
            canManageRoles: boolean;
            canTransferPrimaryOwnership: false;
        };
    } | {
        primaryOwnerUserId: string;
        viewerRoleKey: string;
        members: import("../generated/schemas.js").components["schemas"]["OrganizationMember"][];
        pagination: {
            total: number;
            limit: number;
            offset: number;
            hasMore: boolean;
        };
        organizationType: "team" | "company";
        ownershipMode: "transferable_multi";
        permissions: import("../generated/schemas.js").components["schemas"]["OrganizationViewerPermissions"];
    }, false>;
    "organizations.invitation.list": import("./define.js").OperationEntry<void, {
        id: string;
        email: string;
        roleKey: string | null;
        role: import("../generated/schemas.js").components["schemas"]["OrganizationRole"] | null;
        status: "pending";
        expiresAt: string;
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
    }[], {
        id: string;
        email: string;
        roleKey: string | null;
        role: import("../generated/schemas.js").components["schemas"]["OrganizationRole"] | null;
        status: "pending";
        expiresAt: string;
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
    }[], false>;
    "organizations.invitation.listSent": import("./define.js").OperationEntry<OrganizationRef, {
        id: string;
        email: string;
        roleKey: string | null;
        role: import("../generated/schemas.js").components["schemas"]["OrganizationRole"] | null;
        status: "pending";
        expiresAt: string;
        createdAt: string;
    }[], {
        id: string;
        email: string;
        roleKey: string | null;
        role: import("../generated/schemas.js").components["schemas"]["OrganizationRole"] | null;
        status: "pending";
        expiresAt: string;
        createdAt: string;
    }[], false>;
    "organizations.invitation.accept": import("./define.js").OperationEntry<{
        invitationId: string;
        token: string;
    }, {
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
        roleKey: string;
    }, {
        organization: import("../generated/schemas.js").components["schemas"]["OrganizationSummary"];
        roleKey: string;
    }, false>;
};
export {};
