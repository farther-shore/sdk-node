// ../contracts/dist/platform-permission-names.js
var PLATFORM_PERMISSION_NAMES = [
  "agent:configure",
  "auth_provider_connection:create",
  "auth_provider_connection:delete",
  "auth_provider_connection:read",
  "auth_provider_connection:update",
  "agent:read",
  "analytics_retention:update",
  "analytics:read",
  "billing:read",
  "apply_timeline:read",
  "audit_log:export",
  "audit_log:read",
  "auth_context:read",
  "auth_context:issue",
  "automation_rule:create",
  "automation_rule:delete",
  "automation_rule:read",
  "automation_rule:update",
  "backend:bind",
  "backend:create",
  "backend:delete",
  "backend:read",
  "backend_spec:write",
  "brand:update",
  "bulletin:ack",
  "bulletin:read",
  "bulletin:resolve",
  "account_erasure:request",
  "account_erasure:read",
  "personal_data:export",
  "platform_legal:read",
  "platform_legal:accept",
  "business:create",
  "business:compile",
  "business:delete",
  "business:docs_update",
  "business:rbac_update",
  "business:cors_update",
  "business:preview_env_update",
  "business:publish",
  "business:read",
  "business_dependents:read",
  "business_variable:create",
  "business_variable:delete",
  "business_variable:operation_read",
  "business_variable:read",
  "business_variable:revoke",
  "business_variable:rotate",
  "change_set:propose",
  "change_set:read",
  "consumer:block",
  "consumer:migrate_latest",
  "consumer:read",
  "consumer:remove",
  "consumer:roles_assign",
  "denial:read",
  "environment:create",
  "environment:delete",
  "environment:read",
  "frontend:read",
  "frontend:rollback",
  "git_connection:create",
  "git_connection:delete",
  "git_connection:read",
  "git_connection:update",
  "knowledge:read",
  "maker_token:create_org",
  "maker_token:read",
  "maker_token:revoke_org",
  "notification:preferences_read",
  "notification:preferences_update",
  "organization:create",
  "organization:delete",
  "organization:ownership_transfer",
  "organization:read",
  "organization:manage_networks",
  "organization:manage_billing",
  "organization_role:read",
  "organization_role:create",
  "organization_role:update",
  "organization_role:delete",
  "organization_bulletin:read",
  "organization_invitation:accept",
  "organization_invitation:create",
  "organization_invitation:list",
  "organization_invitation:revoke",
  "organization_member:list",
  "organization_member:remove",
  "organization_member:update",
  "persona:issue",
  "persona:read",
  "persona:revoke",
  "persona:rotate",
  "plan:read",
  "product_subscription:create",
  "promo_code:archive",
  "promo_code:create",
  "promo_code:reactivate",
  "promo_code:read",
  "promo_code:update",
  "rbac:read",
  "resource_count:report",
  "secret_key:mint",
  "secret_key:read",
  "secret_key:revoke",
  "secret_key:rotate",
  "stripe_connection:close",
  "stripe_connection:create",
  "stripe_connection:read",
  "tax_settings:read",
  "tax_settings:update",
  "usage:read",
  "webhook:create",
  "webhook:delete",
  "webhook:delivery_payload_read",
  "webhook:delivery_read",
  "webhook:read",
  "webhook:test",
  "webhook:update",
  "workflow:replay",
  "workflow:rollback"
];

// ../contracts/dist/platform-authorization.js
var PLATFORM_DEFAULT_ROLES = [
  "owner",
  "admin",
  "member",
  "subscriber"
];
function delegationAllowsMakerToken(delegation) {
  return delegation === "maker_token";
}
var BUILDER_ROLES = ["owner", "admin", "member"];
var BUILDER_ROLES_AND_SUBSCRIBER = PLATFORM_DEFAULT_ROLES;
var OWNER_ADMIN = ["owner", "admin"];
var OWNER_ONLY = ["owner"];
var BUSINESS = ["business"];
var ORGANIZATION = ["organization"];
var SELF = ["self"];
var BUSINESS_OR_ORGANIZATION = ["business", "organization"];
var BUSINESS_OR_SELF = ["business", "self"];
var ORGANIZATION_OR_SELF = ["organization", "self"];
var PERMISSION_KEY_DISPLAY_WORDS = {
  maker_token: "access token"
};
function humanize(value) {
  return PERMISSION_KEY_DISPLAY_WORDS[value] ?? value.replaceAll("_", " ");
}
function permission(key, definition) {
  const [subject, action] = key.split(":");
  const domain = subject;
  const title = `${humanize(subject)}: ${humanize(action)}`;
  const description = definition.effect === "read" ? `View ${humanize(subject)} ${humanize(action)} data through authorized platform surfaces.` : `Perform ${humanize(subject)} ${humanize(action)} operations through authorized platform surfaces.`;
  return { ...definition, domain, title, description };
}
var PLATFORM_PERMISSION_CATALOG = {
  "agent:configure": permission("agent:configure", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "auth_provider_connection:create": permission("auth_provider_connection:create", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ONLY,
    delegation: "browser_only"
  }),
  "auth_provider_connection:delete": permission("auth_provider_connection:delete", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ONLY,
    delegation: "browser_only"
  }),
  "auth_provider_connection:read": permission("auth_provider_connection:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "browser_only"
  }),
  "auth_provider_connection:update": permission("auth_provider_connection:update", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ONLY,
    delegation: "browser_only"
  }),
  "agent:read": permission("agent:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "analytics_retention:update": permission("analytics_retention:update", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "analytics:read": permission("analytics:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "billing:read": permission("billing:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "apply_timeline:read": permission("apply_timeline:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "audit_log:export": permission("audit_log:export", {
    effect: "read",
    allowedTargetKinds: BUSINESS_OR_ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "audit_log:read": permission("audit_log:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS_OR_ORGANIZATION,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "auth_context:read": permission("auth_context:read", {
    effect: "read",
    allowedTargetKinds: SELF,
    defaultRoles: BUILDER_ROLES_AND_SUBSCRIBER,
    delegation: "maker_token"
  }),
  "auth_context:issue": permission("auth_context:issue", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "automation_rule:create": permission("automation_rule:create", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "automation_rule:delete": permission("automation_rule:delete", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "automation_rule:read": permission("automation_rule:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "automation_rule:update": permission("automation_rule:update", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "backend:bind": permission("backend:bind", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "backend:create": permission("backend:create", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "backend:delete": permission("backend:delete", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "backend:read": permission("backend:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  // CI spec upload (FAR-1490): the one authority a CI maker token needs to
  // push a business's backend spec. Business-targeted, so a token holding it
  // is also limited to the businesses it selects; it carries no plan, price,
  // customer or secret authority.
  "backend_spec:write": permission("backend_spec:write", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  // Business presentation and the organization's seller details.
  "brand:update": permission("brand:update", {
    effect: "write",
    allowedTargetKinds: BUSINESS_OR_ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "bulletin:ack": permission("bulletin:ack", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "bulletin:read": permission("bulletin:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "bulletin:resolve": permission("bulletin:resolve", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "account_erasure:request": permission("account_erasure:request", {
    selfService: true,
    effect: "write",
    allowedTargetKinds: SELF,
    defaultRoles: BUILDER_ROLES_AND_SUBSCRIBER,
    humanOnly: true,
    delegation: "browser_only"
  }),
  "account_erasure:read": permission("account_erasure:read", {
    selfService: true,
    effect: "read",
    allowedTargetKinds: SELF,
    defaultRoles: BUILDER_ROLES_AND_SUBSCRIBER,
    delegation: "maker_token"
  }),
  "personal_data:export": permission("personal_data:export", {
    selfService: true,
    effect: "read",
    allowedTargetKinds: SELF,
    defaultRoles: BUILDER_ROLES_AND_SUBSCRIBER,
    delegation: "maker_token"
  }),
  "platform_legal:read": permission("platform_legal:read", {
    selfService: true,
    effect: "read",
    allowedTargetKinds: SELF,
    defaultRoles: BUILDER_ROLES_AND_SUBSCRIBER,
    delegation: "maker_token"
  }),
  "platform_legal:accept": permission("platform_legal:accept", {
    selfService: true,
    effect: "write",
    allowedTargetKinds: SELF,
    defaultRoles: BUILDER_ROLES_AND_SUBSCRIBER,
    humanOnly: true,
    // Agreeing to the documents is the person's own act in their own
    // session; asking for an emailed code first protects nothing.
    humanOnlyFreshSession: false,
    delegation: "browser_only"
  }),
  "business:create": permission("business:create", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "business:compile": permission("business:compile", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "business:delete": permission("business:delete", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    humanOnly: true,
    delegation: "browser_only"
  }),
  "business:docs_update": permission("business:docs_update", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  // Managed-RBAC enablement — the platform-owned `rbacEnabled` Business flag
  // (PUT /businesses/:id/rbac), a runtime knob like docsEnabled.
  "business:rbac_update": permission("business:rbac_update", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "business:cors_update": permission("business:cors_update", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "business:preview_env_update": permission("business:preview_env_update", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "business:publish": permission("business:publish", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "business:read": permission("business:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS_OR_ORGANIZATION,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "business_dependents:read": permission("business_dependents:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "business_variable:create": permission("business_variable:create", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "business_variable:delete": permission("business_variable:delete", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "business_variable:operation_read": permission("business_variable:operation_read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "business_variable:read": permission("business_variable:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "business_variable:revoke": permission("business_variable:revoke", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "business_variable:rotate": permission("business_variable:rotate", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "change_set:propose": permission("change_set:propose", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "change_set:read": permission("change_set:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "consumer:block": permission("consumer:block", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "consumer:migrate_latest": permission("consumer:migrate_latest", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "consumer:read": permission("consumer:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "consumer:remove": permission("consumer:remove", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "consumer:roles_assign": permission("consumer:roles_assign", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "denial:read": permission("denial:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "environment:create": permission("environment:create", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "environment:delete": permission("environment:delete", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "environment:read": permission("environment:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "frontend:read": permission("frontend:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "frontend:rollback": permission("frontend:rollback", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "git_connection:create": permission("git_connection:create", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "browser_only"
  }),
  "git_connection:delete": permission("git_connection:delete", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "browser_only"
  }),
  // Connecting GitHub is a browser-only install handshake, but a person's CLI
  // sign-in may read whether the organization is connected (login setup).
  "git_connection:read": permission("git_connection:read", {
    effect: "read",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "user_session_only"
  }),
  "git_connection:update": permission("git_connection:update", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "browser_only"
  }),
  "knowledge:read": permission("knowledge:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS_OR_SELF,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "maker_token:create_org": permission("maker_token:create_org", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "browser_only"
  }),
  "maker_token:read": permission("maker_token:read", {
    effect: "read",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "user_session_only"
  }),
  // Revoking only removes access, so a signed-in person may do it from the
  // CLI. Creating, changing and rotating a token (maker_token:create_org) is
  // dashboard-only (owner, 2026-11-27).
  "maker_token:revoke_org": permission("maker_token:revoke_org", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "user_session_only"
  }),
  "notification:preferences_read": permission("notification:preferences_read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "user_session_only"
  }),
  "notification:preferences_update": permission("notification:preferences_update", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "user_session_only"
  }),
  "organization:create": permission("organization:create", {
    effect: "write",
    allowedTargetKinds: SELF,
    defaultRoles: OWNER_ADMIN,
    delegation: "user_session_only"
  }),
  "organization:delete": permission("organization:delete", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ONLY,
    humanOnly: true,
    delegation: "browser_only"
  }),
  // Ownership transfer requires a freshly verified person in the dashboard.
  "organization:ownership_transfer": permission("organization:ownership_transfer", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ONLY,
    humanOnly: true,
    delegation: "browser_only"
  }),
  "organization:read": permission("organization:read", {
    effect: "read",
    allowedTargetKinds: ORGANIZATION_OR_SELF,
    defaultRoles: BUILDER_ROLES_AND_SUBSCRIBER,
    delegation: "maker_token"
  }),
  "organization:manage_networks": permission("organization:manage_networks", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "organization:manage_billing": permission("organization:manage_billing", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ONLY,
    delegation: "browser_only"
  }),
  "organization_role:read": permission("organization_role:read", {
    effect: "read",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: BUILDER_ROLES,
    delegation: "user_session_only"
  }),
  "organization_role:create": permission("organization_role:create", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "browser_only"
  }),
  "organization_role:update": permission("organization_role:update", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "browser_only"
  }),
  "organization_role:delete": permission("organization_role:delete", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "browser_only"
  }),
  "organization_bulletin:read": permission("organization_bulletin:read", {
    effect: "read",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "organization_invitation:accept": permission("organization_invitation:accept", {
    effect: "write",
    allowedTargetKinds: SELF,
    defaultRoles: BUILDER_ROLES_AND_SUBSCRIBER,
    delegation: "user_session_only"
  }),
  "organization_invitation:create": permission("organization_invitation:create", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "browser_only"
  }),
  "organization_invitation:list": permission("organization_invitation:list", {
    effect: "read",
    // `self` — invitations sent TO the caller (GET /builder/invitations).
    // `organization` — the org's outstanding SENT invitations
    // (GET /builder/organizations/:orgId/invitations, team-tab redesign).
    allowedTargetKinds: ORGANIZATION_OR_SELF,
    defaultRoles: BUILDER_ROLES,
    delegation: "user_session_only"
  }),
  "organization_invitation:revoke": permission("organization_invitation:revoke", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "browser_only"
  }),
  "organization_member:list": permission("organization_member:list", {
    effect: "read",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: BUILDER_ROLES,
    delegation: "user_session_only"
  }),
  "organization_member:remove": permission("organization_member:remove", {
    humanOnlyWhen: "target_owner",
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "browser_only"
  }),
  "organization_member:update": permission("organization_member:update", {
    humanOnlyWhen: "target_owner",
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    delegation: "browser_only"
  }),
  "persona:issue": permission("persona:issue", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "persona:read": permission("persona:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "persona:revoke": permission("persona:revoke", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "persona:rotate": permission("persona:rotate", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "plan:read": permission("plan:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  // Subscriber-RBAC R1 — subscribing the ORG to an external product commits
  // it to spend, so it is a PLATFORM-plane decision: only an org owner, or an
  // admin holding this permission, may create the org's first Subscription to
  // a product. Default-granted to admins (behavior-preserving; a data
  // migration backfills existing builtin owner/admin roles) — "configurable"
  // means an org owner REMOVES it from the admin role to restrict. The
  // subject is `product_subscription` (the org's subscription TO someone
  // else's product), distinct from the subscriber-plane `subscription`
  // resource inside that product.
  "product_subscription:create": permission("product_subscription:create", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ADMIN,
    // browser_only: subscribing the org is a deliberate human spend decision
    // made in the portal — never delegable to maker tokens / agents, and not
    // an agent-visible platform operation (the auth_provider_connection
    // precedent). Enforcement reads the role's permission strings directly
    // (isBuilderActionGranted); delegation only scopes who can EXERCISE it.
    delegation: "browser_only"
  }),
  "promo_code:archive": permission("promo_code:archive", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "promo_code:create": permission("promo_code:create", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "promo_code:reactivate": permission("promo_code:reactivate", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "promo_code:read": permission("promo_code:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "promo_code:update": permission("promo_code:update", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "rbac:read": permission("rbac:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "resource_count:report": permission("resource_count:report", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "secret_key:mint": permission("secret_key:mint", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "secret_key:read": permission("secret_key:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "secret_key:revoke": permission("secret_key:revoke", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "secret_key:rotate": permission("secret_key:rotate", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  // Permanently closing (deleting) the organization Stripe Connect account
  // is an irreversible, money-adjacent decision kept
  // for a signed-in human owner in the dashboard: no sign-in token,
  // no MakerToken. A deliberate exception to CLI authz parity, declared
  // unavailable on the `stripe_connection.close` operation.
  "stripe_connection:close": permission("stripe_connection:close", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ONLY,
    humanOnly: true,
    delegation: "browser_only"
  }),
  "stripe_connection:create": permission("stripe_connection:create", {
    effect: "write",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ONLY,
    humanOnly: true,
    delegation: "browser_only"
  }),
  // Connecting Stripe is a browser-only OAuth/onboarding handshake, but reading
  // connection status can be read with a sign-in token.
  "stripe_connection:read": permission("stripe_connection:read", {
    effect: "read",
    allowedTargetKinds: ORGANIZATION,
    defaultRoles: OWNER_ONLY,
    delegation: "user_session_only"
  }),
  "tax_settings:read": permission("tax_settings:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "tax_settings:update": permission("tax_settings:update", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "usage:read": permission("usage:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "webhook:create": permission("webhook:create", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "webhook:delete": permission("webhook:delete", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "webhook:delivery_payload_read": permission("webhook:delivery_payload_read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "user_session_only"
  }),
  "webhook:delivery_read": permission("webhook:delivery_read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "webhook:read": permission("webhook:read", {
    effect: "read",
    allowedTargetKinds: BUSINESS,
    defaultRoles: BUILDER_ROLES,
    delegation: "maker_token"
  }),
  "webhook:test": permission("webhook:test", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "webhook:update": permission("webhook:update", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "workflow:replay": permission("workflow:replay", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  }),
  "workflow:rollback": permission("workflow:rollback", {
    effect: "write",
    allowedTargetKinds: BUSINESS,
    defaultRoles: OWNER_ADMIN,
    delegation: "maker_token"
  })
};
{
  const keys = Object.keys(PLATFORM_PERMISSION_CATALOG);
  if (keys.length !== PLATFORM_PERMISSION_NAMES.length || keys.some((key, index) => key !== PLATFORM_PERMISSION_NAMES[index]))
    throw new Error("PLATFORM_PERMISSION_NAMES must list the permission catalog's keys in order");
}
var PLATFORM_PERMISSION_KEYS = Object.keys(PLATFORM_PERMISSION_CATALOG).sort();
var MAKER_DELEGABLE_PLATFORM_PERMISSION_KEYS = PLATFORM_PERMISSION_KEYS.filter((permission2) => delegationAllowsMakerToken(PLATFORM_PERMISSION_CATALOG[permission2].delegation));
function validatePlatformPermissionCatalog() {
  for (const permission2 of PLATFORM_PERMISSION_KEYS) {
    if (!/^[a-z_]+:[a-z_]+$/.test(permission2) || permission2.includes("*")) {
      throw new Error(`Platform permission must be exact: ${permission2}`);
    }
    const metadata = PLATFORM_PERMISSION_CATALOG[permission2];
    if (metadata.selfService && (metadata.allowedTargetKinds.length !== 1 || metadata.allowedTargetKinds[0] !== "self")) {
      throw new Error(`Self-service permission must target only the caller: ${permission2}`);
    }
    if (metadata.allowedTargetKinds.length === 0) {
      throw new Error(`Platform permission has no target kind: ${permission2}`);
    }
    if (metadata.defaultRoles.length === 0) {
      throw new Error(`Platform permission has no default role: ${permission2}`);
    }
    if (metadata.defaultRoles.includes("subscriber") && metadata.allowedTargetKinds.includes("business")) {
      throw new Error(`The subscriber role must hold no business-targeting permission: ${permission2}`);
    }
  }
}
validatePlatformPermissionCatalog();

// ../contracts/dist/operation-class.js
var ACCESS_TOKEN_ADMINISTRATION_IN_DASHBOARD = {
  reason: "credential_administration",
  detail: "Create, change or rotate access tokens in the dashboard (Settings \u2192 Access tokens). List or revoke them with `farthershore access_tokens list` / `farthershore access_tokens revoke`."
};
var TEAM_ADMINISTRATION_IN_DASHBOARD = {
  reason: "credential_administration",
  detail: "Invite members, change roles and remove members in the dashboard (Team). Read the team with `farthershore organizations members`, `organizations roles list` and `organizations invitation-list-sent`."
};
var WEBHOOKS_DOMAIN = "webhooks";
var PROMO_CODES_DOMAIN = "promo-codes";
var VARIABLES_DOMAIN = "variables";
var CHANGE_SETS_DOMAIN = "change-sets";
var REPO_AUTHORED = (declaration) => ({
  reason: "repo_authored",
  detail: `Declare ${declaration} in the business repo's business/ folder and push \u2014 the platform applies it.`
});
var PLATFORM_OPERATION_DEFINITIONS = [
  // ── contract — managed as code; repo canonical ──────────────
  {
    key: "account_erasure.request",
    class: "operate",
    domain: "account",
    unavailable: {
      reason: "human_decision",
      detail: "Only a person can delete their account, in the dashboard settings."
    }
  },
  { key: "account_erasure.read", class: "operate", domain: "account" },
  { key: "personal_data.export", class: "operate", domain: "account" },
  { key: "platform_legal.read", class: "operate", domain: "legal" },
  { key: "platform_legal.accept", class: "operate", domain: "legal" },
  {
    key: "plan.create",
    class: "contract",
    domain: "plans",
    unavailable: REPO_AUTHORED("the plan with `fs.plan()`")
  },
  {
    key: "plan.update",
    class: "contract",
    domain: "plans",
    unavailable: REPO_AUTHORED("the plan's new shape with `fs.plan()`")
  },
  {
    key: "plan.delete",
    class: "contract",
    domain: "plans",
    unavailable: REPO_AUTHORED("the removal (delete the `fs.plan()` call)")
  },
  { key: "plan.read", class: "contract", domain: "plans" },
  {
    key: "plan.variant.create",
    class: "contract",
    domain: "plans",
    unavailable: REPO_AUTHORED("the plan variant with `fs.plan()`")
  },
  {
    key: "plan.promote",
    class: "contract",
    domain: "plans",
    unavailable: REPO_AUTHORED("the promoted plan version")
  },
  {
    key: "plan.rollback",
    class: "contract",
    domain: "plans",
    unavailable: REPO_AUTHORED("the prior plan shape (revert the commit)")
  },
  {
    key: "route.define",
    class: "contract",
    domain: "routes",
    unavailable: REPO_AUTHORED("the route with `fs.route()`")
  },
  {
    key: "gateway.config",
    class: "contract",
    domain: "gateway",
    unavailable: REPO_AUTHORED("the gateway block on `fs.business()`")
  },
  {
    key: "auth_strategy.update",
    class: "contract",
    domain: "gateway",
    unavailable: REPO_AUTHORED("the auth strategy on `fs.business()`")
  },
  {
    key: "rate_limit.update",
    class: "contract",
    domain: "gateway",
    unavailable: REPO_AUTHORED("the limits on the plan or route")
  },
  {
    key: "meter.define",
    class: "contract",
    domain: "metering",
    unavailable: REPO_AUTHORED("the meter with `fs.meter()`")
  },
  // backend.define = the repository-owned BusinessSpec backend declaration.
  {
    key: "backend.define",
    class: "contract",
    domain: "backends",
    unavailable: REPO_AUTHORED("the backend with `fs.backend()`")
  },
  // The CONTRACTUAL_BUSINESS_FIELDS PATCH (name/meters/subscriberChangePolicy/rbac). Guarded.
  {
    key: "business.contract_field.update",
    class: "contract",
    domain: "businesses",
    unavailable: REPO_AUTHORED("the field (name / meters / subscriberChangePolicy) on `fs.business()`")
  },
  { key: "rbac.read", class: "contract", domain: "products" },
  // ── operate — runtime operations; never in the repo ───────
  { key: "business.list", class: "operate", domain: "businesses" },
  // Lifecycle/release/live verification — reads runtime deployment state (never
  // in the repo manifest), so operate, not dual. Read-only.
  { key: "business.status", class: "operate", domain: "businesses" },
  {
    key: "funding.top_up.purchase",
    class: "operate",
    domain: "funding",
    sideEffect: "write",
    agentDiscoverableHandoff: true,
    unavailable: {
      reason: "subscriber_portal",
      detail: "POST /portal/businesses/:businessId/me/balance-top-up \u2014 a signed-in subscriber with invoice:pay starts Stripe Checkout from its own portal. Use the public Frontend SDK fs.core() handoff documented in /cookbook/prepaid-credits; builder CLI credentials cannot act as the subscriber."
    }
  },
  // ── governed ChangeSets: TWO PLANES, one grammar ──────────────────────────
  //
  // A governed ChangeSet is reachable from two different sides, by two
  // different principals, over two different route trees. The opKeys say WHICH
  // plane, so an agent reading this catalog can never mistake one for the other:
  //
  //   BUILDER plane — /businesses/:id/consumers/:subscriberId/change-sets
  //     Principal: the builder / a maker-token agent. Verbs: propose, preview,
  //     portal-less list + read. Keys: `change_set.propose`,
  //     `change_set.preview`, `change_set.proposal_list`,
  //     `change_set.proposal_read`. ALL FOUR have a CLI command
  //     (`farthershore proposals create|preview|list|get`).
  //
  //   SUBSCRIBER-PORTAL plane — /portal/businesses/:id/me/change-sets/*
  //     Principal: a human in the SUBSCRIBER org, in a Clerk portal session,
  //     holding subscriber-plane `change_set:*` permissions. Keys:
  //     `change_set.portal_list`, `change_set.portal_read`, and the four
  //     decision verbs. NONE has a CLI command, and none should: the builder's
  //     maker token cannot act as the subscriber.
  //
  // (`change_set.portal_list` / `.portal_read` were named `change_set.list` /
  // `.read` until the Apply Timeline rename moved the manifest-plane read-model
  // onto its own `apply_timeline.*` keys — which left the bare names reading as
  // if they were the builder-plane list/read they are not.)
  {
    key: "change_set.portal_list",
    class: "operate",
    domain: CHANGE_SETS_DOMAIN,
    // The `.portal_list` suffix defeats the CLI catalog's `.list` heuristic,
    // so the read is declared (same below).
    sideEffect: "read",
    unavailable: {
      reason: "subscriber_portal",
      detail: "GET /portal/businesses/:id/me/change-sets \u2014 the subscriber org's own view of its ChangeSets, reached in the portal. The builder-plane equivalent IS a command: `farthershore proposals list` (change_set.proposal_list)."
    }
  },
  {
    key: "change_set.portal_read",
    class: "operate",
    domain: CHANGE_SETS_DOMAIN,
    sideEffect: "read",
    unavailable: {
      reason: "subscriber_portal",
      detail: "GET /portal/businesses/:id/me/change-sets/:changeSetId \u2014 the subscriber's own detail view. The builder-plane equivalent IS a command: `farthershore proposals get` (change_set.proposal_read)."
    }
  },
  // apply_timeline.list/read: the MANIFEST-plane read-model (repo-triggered
  // apply history — PR validations, pushes, releases, checks, semantic diffs,
  // apply phases). Read-only, operate-class, domain=change-sets (the underlying
  // surface family). Back the CLI `apply-timeline list/inspect` commands.
  { key: "apply_timeline.list", class: "operate", domain: CHANGE_SETS_DOMAIN },
  { key: "apply_timeline.read", class: "operate", domain: CHANGE_SETS_DOMAIN },
  // Governed ChangeSet DECISIONS (FAR-714 / Evolution control plane). Runtime
  // operations on live subscriber/environment/business state — never in the
  // repo manifest — so operate-class. `request_approval` is NOT a separate
  // operation: it is a sub-step of `propose` and shares its class.
  //
  // These four are the product boundary, not a gap: an agent PROPOSES, a human
  // in the subscriber org APPROVES + APPLIES in the portal (ADR-0013).
  {
    key: "change_set.approve",
    class: "operate",
    domain: CHANGE_SETS_DOMAIN,
    unavailable: {
      reason: "human_decision",
      detail: "Sign-off is human/portal-session-only (ADR-0013). Propose with `farthershore proposals create`, then ask a human in the subscriber org to approve it in the portal."
    }
  },
  {
    key: "change_set.apply",
    class: "operate",
    domain: CHANGE_SETS_DOMAIN,
    unavailable: {
      reason: "human_decision",
      detail: "Execution of a governed ChangeSet is human/portal-session-only (ADR-0013). Poll `farthershore proposals get` for the status a human's apply produces."
    }
  },
  {
    key: "change_set.rollback",
    class: "operate",
    domain: CHANGE_SETS_DOMAIN,
    unavailable: {
      reason: "human_decision",
      detail: "Reverting an applied ChangeSet is human/portal-session-only (ADR-0013). Ask a human in the subscriber org to roll it back in the portal."
    }
  },
  {
    key: "change_set.cancel",
    class: "operate",
    domain: CHANGE_SETS_DOMAIN,
    unavailable: {
      reason: "human_decision",
      detail: "Cancelling a governed ChangeSet is human/portal-session-only (ADR-0013), reserved for the proposer or an approver in the portal."
    }
  },
  // Agent Proposal Flow — the BUILDER-plane (maker/agent) governed proposal
  // surface. `preview` is enforced by change_set:propose (there is no preview
  // verb), but it IS a distinct CLI command, so it gets its own
  // operation key. All four back `farthershore proposals create|preview|list|get`.
  { key: "change_set.propose", class: "operate", domain: CHANGE_SETS_DOMAIN },
  { key: "change_set.preview", class: "operate", domain: CHANGE_SETS_DOMAIN },
  {
    key: "change_set.proposal_list",
    class: "operate",
    domain: CHANGE_SETS_DOMAIN
  },
  {
    key: "change_set.proposal_read",
    class: "operate",
    domain: CHANGE_SETS_DOMAIN
  },
  { key: "business.delete", class: "operate", domain: "businesses" },
  {
    key: "business.config_attempts.read",
    class: "operate",
    domain: "businesses"
  },
  // Pre-create slug probe (`farthershore businesses subdomain`). A read
  // against the organization, not a create — so it needs business:read, not
  // business:create, and any member can answer "is this slug free?".
  {
    key: "business.subdomain_availability.read",
    class: "operate",
    domain: "businesses"
  },
  { key: "frontend.status", class: "operate", domain: "frontend" },
  { key: "frontend.rollback", class: "operate", domain: "frontend" },
  {
    key: "auth_provider_connection.read",
    class: "operate",
    domain: "identity"
  },
  {
    key: "auth_provider_connection.create",
    class: "operate",
    domain: "identity"
  },
  {
    key: "auth_provider_connection.update",
    class: "operate",
    domain: "identity"
  },
  {
    key: "auth_provider_connection.delete",
    class: "operate",
    domain: "identity"
  },
  { key: "webhook.read", class: "operate", domain: WEBHOOKS_DOMAIN },
  { key: "webhook.create", class: "operate", domain: WEBHOOKS_DOMAIN },
  { key: "webhook.update", class: "operate", domain: WEBHOOKS_DOMAIN },
  { key: "webhook.delete", class: "operate", domain: WEBHOOKS_DOMAIN },
  { key: "webhook.test", class: "operate", domain: WEBHOOKS_DOMAIN },
  // Typed test send: fire a signed sample of a specific catalog event
  // (`--type payment.failed`) through the same /test route.
  { key: "webhook.trigger", class: "operate", domain: WEBHOOKS_DOMAIN },
  // Local loop (CLI-only): quick tunnel + temporary endpoint +
  // live delivery tail. Composes webhook.create / delivery.read / delete.
  { key: "webhook.listen", class: "operate", domain: WEBHOOKS_DOMAIN },
  // Wire v1: issue a replacement signing secret (24 h dual-signing grace).
  // Send one delivery again (same webhook-id), or every failed / dead
  // delivery of an endpoint in a time range.
  {
    key: "webhook.delivery.redeliver",
    class: "operate",
    domain: WEBHOOKS_DOMAIN
  },
  { key: "webhook.redeliver", class: "operate", domain: WEBHOOKS_DOMAIN },
  // The subscribable event catalog, served so clients validate without an
  // SDK bump.
  { key: "webhook.event_type.read", class: "operate", domain: WEBHOOKS_DOMAIN },
  // Operating Agents — activation + inspection of a business's autonomous
  // company-role agents (v1: marketing). Operational platform state, never
  // manifest-declared, so pure operate-class.
  { key: "agents.list", class: "operate", domain: "agents" },
  { key: "agents.status", class: "operate", domain: "agents" },
  { key: "agents.runs.show", class: "operate", domain: "agents" },
  { key: "agents.enable", class: "operate", domain: "agents" },
  { key: "agents.disable", class: "operate", domain: "agents" },
  // The Bulletin — the agents' board; the coding agent's backlog surface.
  { key: "bulletin.list", class: "operate", domain: "agents" },
  { key: "bulletin.read", class: "operate", domain: "agents" },
  { key: "bulletin.ack", class: "operate", domain: "agents" },
  { key: "bulletin.resolve", class: "operate", domain: "agents" },
  {
    key: "webhook.delivery.payload.read",
    class: "operate",
    domain: WEBHOOKS_DOMAIN
  },
  { key: "webhook.delivery.read", class: "operate", domain: WEBHOOKS_DOMAIN },
  { key: "promo_code.read", class: "operate", domain: PROMO_CODES_DOMAIN },
  { key: "promo_code.create", class: "operate", domain: PROMO_CODES_DOMAIN },
  { key: "promo_code.update", class: "operate", domain: PROMO_CODES_DOMAIN },
  { key: "promo_code.archive", class: "operate", domain: PROMO_CODES_DOMAIN },
  {
    key: "promo_code.reactivate",
    class: "operate",
    domain: PROMO_CODES_DOMAIN
  },
  {
    key: "consumer.data.erase",
    class: "operate",
    domain: "consumers",
    unavailable: {
      reason: "human_decision",
      detail: "Only a person can erase customer data, in the dashboard."
    }
  },
  { key: "consumer.data.erasure.read", class: "operate", domain: "consumers" },
  { key: "consumer.data.export", class: "operate", domain: "consumers" },
  { key: "consumer.read", class: "operate", domain: "consumers" },
  { key: "consumer.block", class: "operate", domain: "consumers" },
  {
    key: "consumer.migrate_latest",
    class: "operate",
    domain: "consumers"
  },
  { key: "consumer.remove", class: "operate", domain: "consumers" },
  // Managed-RBAC runtime surfaces (Lane E). Settings/roles/assignments are
  // backend-owned lifecycle state — never in the repo manifest — so they are
  // operate (as is the platform-owned enable flag; see rbac.enable above).
  //
  // These two keys name the CONSUMER-SESSION portal routes (/me/rbac/*), which
  // a builder/maker token still cannot call. Since FAR-1057 the same STATE is
  // builder-reachable through the parallel /businesses/:id/consumers/:sid/rbac
  // routes, which bind to `consumer.read` and the `consumer.rbac.*` /
  // `consumer.role.*` / `consumer.roles.assign` keys below — so the CLI surface
  // exists (`farthershore consumers rbac …`); it is these portal ENDPOINTS that
  // remain subscriber-only.
  {
    key: "consumer.rbac.settings",
    class: "operate",
    domain: "consumers",
    unavailable: {
      reason: "subscriber_portal",
      detail: "GET/PUT /portal/businesses/:id/me/rbac/settings \u2014 the subscriber org toggles its own RBAC flag and default role in its portal (/settings/team). The builder drives the SAME per-subscriber flag from the builder plane with `farthershore consumers rbac enable|disable` (consumer.rbac.enable / consumer.rbac.disable), and owns the product-wide flag via `farthershore businesses rbac enable` (rbac.enable); `farthershore businesses rbac` VERIFIES it (rbac.read). Enforcement requires BOTH flags."
    }
  },
  {
    key: "consumer.rbac.roles",
    class: "operate",
    domain: "consumers",
    unavailable: {
      reason: "subscriber_portal",
      detail: "/portal/businesses/:id/me/rbac/roles \u2014 the subscriber org authors its own roles in its portal (/settings/team). The builder manages the same rows from the builder plane with `farthershore consumers rbac roles list|create|update|delete` (consumer.read / consumer.role.create|update|delete); a role change the subscriber must approve goes through `farthershore proposals create`."
    }
  },
  // Builder-plane Managed RBAC for ONE subscriber. One key per verb so the
  // approval gate (`OPERATION_SPECS[key].destructive`) can single out the two
  // verbs that remove access control: switching enforcement off and deleting a
  // role definition. All six share the `consumer:roles_assign` permission.
  { key: "consumer.roles.assign", class: "operate", domain: "consumers" },
  { key: "consumer.rbac.enable", class: "operate", domain: "consumers" },
  { key: "consumer.rbac.disable", class: "operate", domain: "consumers" },
  { key: "consumer.role.create", class: "operate", domain: "consumers" },
  { key: "consumer.role.update", class: "operate", domain: "consumers" },
  { key: "consumer.role.delete", class: "operate", domain: "consumers" },
  // Unified private-variable taxonomy. A Variable is write-only and delivered
  // through exactly one boundary: isolated BUILD or managed-integration
  // RUNTIME. It is never committed to the repo and has no manifest
  // representation, so these are operate-class operations.
  { key: "business_variable.read", class: "operate", domain: VARIABLES_DOMAIN },
  {
    key: "business_variable.create",
    class: "operate",
    domain: VARIABLES_DOMAIN
  },
  {
    key: "business_variable.rotate",
    class: "operate",
    domain: VARIABLES_DOMAIN
  },
  {
    key: "business_variable.revoke",
    class: "operate",
    domain: VARIABLES_DOMAIN
  },
  {
    key: "business_variable.delete",
    class: "operate",
    domain: VARIABLES_DOMAIN
  },
  {
    key: "business_variable.operation.read",
    class: "operate",
    domain: VARIABLES_DOMAIN
  },
  { key: "secret_key.mint", class: "operate", domain: "secret-keys" },
  { key: "secret_key.rotate", class: "operate", domain: "secret-keys" },
  { key: "secret_key.revoke", class: "operate", domain: "secret-keys" },
  { key: "secret_key.read", class: "operate", domain: "secret-keys" },
  {
    key: "metering_token.mint",
    class: "operate",
    domain: "metering",
    unavailable: {
      reason: "runtime_surface",
      detail: "The metering credential is DERIVED from the secret key at backend bootstrap (/runtime/*), not minted separately. Issue the secret key with `farthershore backends tokens create --operations metering`."
    }
  },
  {
    key: "usage.report",
    class: "operate",
    domain: "usage",
    unavailable: {
      reason: "runtime_surface",
      detail: "Usage is reported by the running backend at request time \u2014 `usage.report(meter, n)` from @farthershore/backend. Read what it recorded with `farthershore usage summary`."
    }
  },
  { key: "usage.read", class: "operate", domain: "usage" },
  // backend.create/delete = imperative provisioning of a deployment instance
  // (CF tunnel lifecycle). OPERATE — distinct from backend.define above.
  { key: "backend.create", class: "operate", domain: "backends" },
  // Environment-scoped deployment binding from a logical backend slug to the
  // concrete direct-service origin. Runtime deployment state, never manifest.
  { key: "backend.bind", class: "operate", domain: "backends" },
  { key: "backend.delete", class: "operate", domain: "backends" },
  { key: "backend.read", class: "operate", domain: "backends" },
  {
    key: "backend.status.read",
    class: "operate",
    domain: "backends",
    unavailable: {
      reason: "served_by_other_command",
      detail: "`farthershore backends list` (backend.read) already returns each backend's derived status \u2014 there is no separate status command."
    }
  },
  { key: "persona.bootstrap", class: "operate", domain: "personas" },
  { key: "persona.read", class: "operate", domain: "personas" },
  { key: "persona.login", class: "operate", domain: "personas" },
  // CLI local-preview proxy lease lifecycle. The lease is a CLI-process-only
  // proof for http://localhost:<port> persona previews. These routes are
  // machinery behind persona sign-in, never a standalone command: today the
  // live command that signs a persona in is `farthershore personas login`
  // (hosted portal); the CLI local-preview proxy (FAR-1041) will drive these
  // routes automatically from `frontend dev|preview --live --persona`.
  {
    key: "persona.local_preview.issue",
    class: "operate",
    domain: "personas",
    unavailable: {
      reason: "served_by_other_command",
      detail: "Sign a persona in with `farthershore personas login` (hosted portal). For a local preview, `farthershore frontend dev|preview --live --business --env --persona` starts the session automatically."
    }
  },
  {
    key: "persona.local_preview.renew",
    class: "operate",
    domain: "personas",
    unavailable: {
      reason: "served_by_other_command",
      detail: "The CLI renews the session during `farthershore frontend dev|preview --live --persona`. Use `farthershore personas login` for hosted sign-in."
    }
  },
  {
    key: "persona.local_preview.revoke",
    class: "operate",
    domain: "personas",
    unavailable: {
      reason: "served_by_other_command",
      detail: "Revoked automatically when the `farthershore frontend dev|preview --live --persona` process exits; the preview credential otherwise expires within five minutes. Nothing to call by hand."
    }
  },
  { key: "persona.rotate", class: "operate", domain: "personas" },
  { key: "persona.delete", class: "operate", domain: "personas" },
  {
    key: "analytics.catalog",
    class: "operate",
    domain: "analytics",
    sideEffect: "read"
  },
  {
    key: "activity.list",
    class: "operate",
    domain: "analytics",
    sideEffect: "read"
  },
  {
    key: "activity.retrieve",
    class: "operate",
    domain: "analytics",
    sideEffect: "read"
  },
  {
    key: "activity.trace",
    class: "operate",
    domain: "analytics",
    sideEffect: "read"
  },
  {
    key: "analytics.query",
    class: "operate",
    domain: "analytics",
    sideEffect: "read"
  },
  {
    key: "analytics.requests",
    class: "operate",
    domain: "analytics",
    sideEffect: "read"
  },
  {
    key: "analytics.funnel",
    class: "operate",
    domain: "analytics",
    sideEffect: "read"
  },
  {
    key: "analytics.cohorts",
    class: "operate",
    domain: "analytics",
    sideEffect: "read"
  },
  {
    key: "analytics.retention.read",
    class: "operate",
    domain: "analytics",
    sideEffect: "read"
  },
  { key: "analytics.retention.update", class: "operate", domain: "analytics" },
  { key: "organization.list", class: "operate", domain: "organizations" },
  { key: "organization.create", class: "operate", domain: "organizations" },
  {
    key: "organization.role.list",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "organization.role.show",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "organization.role.create",
    class: "operate",
    domain: "organizations",
    unavailable: TEAM_ADMINISTRATION_IN_DASHBOARD
  },
  {
    key: "organization.role.update",
    class: "operate",
    domain: "organizations",
    unavailable: TEAM_ADMINISTRATION_IN_DASHBOARD
  },
  {
    key: "organization.role.delete",
    class: "operate",
    domain: "organizations",
    unavailable: TEAM_ADMINISTRATION_IN_DASHBOARD
  },
  {
    key: "organization.member.list",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "organization.invitation.create",
    class: "operate",
    domain: "organizations",
    unavailable: TEAM_ADMINISTRATION_IN_DASHBOARD
  },
  {
    key: "organization.invitation.list",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "organization.invitation.list_sent",
    class: "operate",
    domain: "organizations",
    // The `[._]list$` read heuristic doesn't match `list_sent`.
    sideEffect: "read"
  },
  {
    key: "organization.invitation.revoke",
    class: "operate",
    domain: "organizations",
    unavailable: TEAM_ADMINISTRATION_IN_DASHBOARD
  },
  {
    key: "organization.invitation.accept",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "organization.member.update",
    class: "operate",
    domain: "organizations",
    unavailable: TEAM_ADMINISTRATION_IN_DASHBOARD
  },
  {
    key: "organization.member.remove",
    class: "operate",
    domain: "organizations",
    unavailable: TEAM_ADMINISTRATION_IN_DASHBOARD
  },
  {
    key: "organization.ownership.transfer",
    class: "operate",
    domain: "organizations"
  },
  // POST /builder/context/active-organization persists the dashboard's active
  // organization in a signed browser cookie. The CLI has its own selection
  // model (a stored credential + `--org`), so it never emulates the cookie
  // write — the equivalent is a local command, named here for agents.
  {
    key: "organization.active.select",
    class: "operate",
    domain: "organizations",
    // Core authorizes the selection with organization:read (membership), so
    // the catalog mirrors that exact read-effect binding.
    sideEffect: "read",
    unavailable: {
      reason: "served_by_other_command",
      detail: "Run `farthershore auth organization use <id-or-slug>` to change the stored default organization, or pass `--organization <id-or-slug>` on any command for a one-off selection. The dashboard's active-organization cookie is browser-local and is not emulated."
    }
  },
  {
    key: "network.list",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "network.create",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "network.delete",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "network.rules.list",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "network.enrollment.issue",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "network.connector.revoke",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "organization.delete",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "organization.overview.read",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "organization.bulletin.read",
    class: "operate",
    domain: "organizations"
  },
  // One seller per organization: every business in the organization sells as
  // the organization, with the details of its one payment account.
  {
    key: "organization.seller_details.read",
    class: "operate",
    domain: "organizations"
  },
  {
    key: "organization.billing.manage",
    class: "operate",
    domain: "billing",
    unavailable: {
      reason: "credential_administration",
      detail: "Use the signed-in browser billing flow. Platform subscription management is interactive and browser-only."
    }
  },
  { key: "audit_log.read", class: "operate", domain: "audit-logs" },
  { key: "audit_log.business.read", class: "operate", domain: "audit-logs" },
  {
    key: "audit_log.business.export",
    class: "operate",
    domain: "audit-logs"
  },
  { key: "audit_log.export", class: "operate", domain: "audit-logs" },
  {
    key: "notification.preferences.read",
    class: "operate",
    domain: "notifications"
  },
  {
    key: "notification.preferences.update",
    class: "operate",
    domain: "notifications"
  },
  // displayName/description/icon/logo/keyPrefix/listing metadata. The CLI
  // command is `farthershore businesses update`.
  {
    key: "brand.update",
    class: "operate",
    domain: "branding"
  },
  // Browser CORS allowlists remain business deployment metadata. Upstream
  // routing itself is owned exclusively by first-class backend bindings.
  {
    key: "business.cors.update",
    class: "operate",
    domain: "businesses",
    unavailable: {
      reason: "served_by_other_command",
      detail: "Run `farthershore businesses update <business-id> --allowed-origins <origins>` (or `--clear-allowed-origins`). That shared metadata command is registered under `brand.update`."
    }
  },
  { key: "business.docs.enable", class: "operate", domain: "businesses" },
  // docsEnabled = true
  { key: "business.docs.disable", class: "operate", domain: "businesses" },
  // docsEnabled = false
  // Managed-RBAC enablement is a platform-owned Business flag (`rbacEnabled`,
  // like docsEnabled/keyPrefix) toggled via PUT /businesses/:id/rbac — the
  // `rbac()` SDK verb and the spec's `business.rbac` flag were deleted, so
  // this is an operate-class runtime knob, not a repo-authored contract write.
  // `rbac.read` above stays the separate contract-class READ backing
  // `farthershore businesses rbac`.
  { key: "rbac.enable", class: "operate", domain: "businesses" },
  // rbacEnabled = true
  { key: "rbac.disable", class: "operate", domain: "businesses" },
  // rbacEnabled = false
  // FAR-852 — builder-extensible permission vocabulary. CustomPermissionSubject
  // rows are REPO-OWNED (declared via permission-carrying `fs.group` in
  // business/; synced from the accepted spec on manifest accept), so the only
  // API verb is the read — mutations happen through the manifest contract.
  { key: "rbac.subjects.read", class: "operate", domain: "businesses" },
  { key: "business.preview_env.set", class: "operate", domain: "businesses" },
  { key: "business.release_tag.set", class: "operate", domain: "businesses" },
  // FAR-797 — `workflows.replay` was REMOVED from this catalog, not just from
  // the CLI. The command was a stub that always threw, so leaving the key here
  // advertised a live control-plane operation that no surface implements —
  // `farthershore operations list` would still list it and an agent would
  // reasonably plan around it. The catalog is the canonical taxonomy; an entry
  // with no implementation is a lie in the one place agents trust.
  // Business lifecycle and environments are platform-owned imperative state.
  { key: "business.create", class: "operate", domain: "businesses" },
  {
    key: "business.compile",
    class: "operate",
    domain: "businesses",
    // The route retains a diagnostic CompilationRecord, but never accepts or
    // publishes business state. Repeating validation is a fresh observation,
    // not a replayable mutation.
    sideEffect: "read",
    unavailable: {
      reason: "served_by_other_command",
      detail: "Use `farthershore validate --business <business>`; it builds deterministically and calls this manifest-compile endpoint for the server verdict."
    }
  },
  {
    key: "business.docs.validate",
    class: "operate",
    domain: "businesses",
    // Runs the PR bot's docs check on files sent in the request and returns
    // its issues. Stores nothing; a repeat is a fresh observation.
    sideEffect: "read",
    unavailable: {
      reason: "served_by_other_command",
      detail: "Use `farthershore validate --business <business>`; it sends your docs/ files and shows the same issues a pull request's Docs comment would."
    }
  },
  { key: "business.read", class: "operate", domain: "businesses" },
  { key: "business.routes.read", class: "contract", domain: "businesses" },
  { key: "business.contract.read", class: "contract", domain: "businesses" },
  { key: "business.publish", class: "operate", domain: "lifecycle" },
  { key: "business.release", class: "operate", domain: "lifecycle" },
  {
    key: "manifest.apply",
    class: "contract",
    domain: "lifecycle",
    unavailable: {
      reason: "git_triggered",
      detail: "The repo pipeline applies the compiled IR on a push/release through the same neutral apply service. `farthershore validate` runs the identical verdict locally WITHOUT applying; `farthershore timeline list` shows what the platform applied."
    }
  },
  { key: "environment.create", class: "operate", domain: "environments" },
  { key: "environment.delete", class: "operate", domain: "environments" },
  { key: "environment.read", class: "operate", domain: "environments" },
  {
    key: "auth.context.read",
    class: "operate",
    domain: "authentication",
    unavailable: {
      reason: "served_by_other_command",
      detail: "Use `farthershore auth whoami`."
    }
  },
  { key: "auth.context.issue", class: "operate", domain: "authentication" },
  {
    key: "org_maker_token.create",
    class: "operate",
    domain: "authentication",
    unavailable: ACCESS_TOKEN_ADMINISTRATION_IN_DASHBOARD
  },
  { key: "org_maker_token.list", class: "operate", domain: "authentication" },
  // Exact delegable-permission vocabulary a human reads BEFORE minting an org
  // token (`farthershore access_tokens permissions`). Same user-session-only
  // read authority as listing the org's tokens.
  {
    key: "org_maker_token.permission_catalog.read",
    class: "operate",
    domain: "authentication"
  },
  {
    key: "org_maker_token.update",
    class: "operate",
    domain: "authentication",
    unavailable: ACCESS_TOKEN_ADMINISTRATION_IN_DASHBOARD
  },
  {
    key: "org_maker_token.rotate",
    class: "operate",
    domain: "authentication",
    unavailable: ACCESS_TOKEN_ADMINISTRATION_IN_DASHBOARD
  },
  { key: "org_maker_token.revoke", class: "operate", domain: "authentication" },
  ...["create", "read", "update", "delete"].map((action) => ({
    key: `git_connection.${action}`,
    class: "operate",
    domain: "authentication"
  })),
  // Connecting Stripe is a browser-only OAuth/onboarding handshake with Stripe
  // (credential administration). Reading the organization connection is read-only.
  {
    key: "stripe_connection.create",
    class: "operate",
    domain: "billing",
    unavailable: {
      reason: "credential_administration",
      detail: "Connect Stripe from the signed-in dashboard (Connections or the business's Billing tab). The Stripe onboarding handshake is browser-only; check the result with `farthershore stripe status <business>`."
    }
  },
  {
    key: "stripe_connection.payout.update",
    class: "operate",
    domain: "billing",
    unavailable: {
      reason: "credential_administration",
      detail: "Change the payout account in the dashboard after signing in again and typing the organization name."
    }
  },
  // Closing (permanently deleting) a Stripe Connect account is browser-only by
  // product decision: the dashboard owner danger zone is the only surface.
  {
    key: "stripe_connection.close",
    class: "operate",
    domain: "billing",
    unavailable: {
      reason: "credential_administration",
      detail: "Close a Stripe account from the signed-in dashboard after signing in again and typing the name. Closing is permanent."
    }
  },
  ...["read"].map((action) => ({
    key: `stripe_connection.${action}`,
    class: "operate",
    domain: "billing"
  })),
  { key: "tax_settings.read", class: "operate", domain: "billing" },
  { key: "tax_settings.update", class: "operate", domain: "billing" },
  { key: "resource_count.report", class: "operate", domain: "resources" },
  { key: "denial.read", class: "operate", domain: "observability" },
  {
    key: "business_dependents.read",
    class: "operate",
    domain: "businesses"
  },
  // Both endpoints are preview-only (they compute and return, never apply),
  // so they are reads even though POST carries the query and their
  // permissions are write-effect grants.
  {
    key: "workflow.replay",
    class: "operate",
    domain: "workflows",
    sideEffect: "read"
  },
  {
    key: "workflow.rollback",
    class: "operate",
    domain: "workflows",
    sideEffect: "read"
  },
  { key: "automation_rule.read", class: "operate", domain: "automation" },
  { key: "automation_rule.create", class: "operate", domain: "automation" },
  { key: "automation_rule.update", class: "operate", domain: "automation" },
  { key: "automation_rule.delete", class: "operate", domain: "automation" },
  { key: "knowledge.guide.read", class: "operate", domain: "knowledge" },
  { key: "knowledge.business.read", class: "operate", domain: "knowledge" }
];
var MAKER_TOKEN_CREATE_ORG_PERMISSION = "maker_token:create_org";
var MAKER_TOKEN_REVOKE_ORG_PERMISSION = "maker_token:revoke_org";
var BUSINESS_READ_PERMISSION = "business:read";
var LOCAL_REPOSITORY_WRITE_PERMISSION = "local_repository:write";
var AGENT_OPERATION_AUTHORIZATIONS = {
  "account_erasure.request": {
    permission: "account_erasure:request",
    targetKind: "self"
  },
  "account_erasure.read": {
    permission: "account_erasure:read",
    targetKind: "self"
  },
  "personal_data.export": {
    permission: "personal_data:export",
    targetKind: "self"
  },
  "platform_legal.read": {
    permission: "platform_legal:read",
    targetKind: "self"
  },
  "platform_legal.accept": {
    permission: "platform_legal:accept",
    targetKind: "self"
  },
  "auth.context.issue": {
    permission: "auth_context:issue",
    targetKind: "business"
  },
  "auth.context.read": {
    permission: "auth_context:read",
    targetKind: "self"
  },
  "org_maker_token.create": {
    permission: MAKER_TOKEN_CREATE_ORG_PERMISSION,
    targetKind: "organization"
  },
  "org_maker_token.list": {
    permission: "maker_token:read",
    targetKind: "organization"
  },
  "org_maker_token.permission_catalog.read": {
    permission: "maker_token:read",
    targetKind: "organization"
  },
  "org_maker_token.update": {
    permission: MAKER_TOKEN_CREATE_ORG_PERMISSION,
    targetKind: "organization"
  },
  "org_maker_token.rotate": {
    permission: MAKER_TOKEN_CREATE_ORG_PERMISSION,
    targetKind: "organization"
  },
  "org_maker_token.revoke": {
    permission: MAKER_TOKEN_REVOKE_ORG_PERMISSION,
    targetKind: "organization"
  },
  "git_connection.create": {
    permission: "git_connection:create",
    targetKind: "organization"
  },
  "git_connection.delete": {
    permission: "git_connection:delete",
    targetKind: "organization"
  },
  "git_connection.read": {
    permission: "git_connection:read",
    targetKind: "organization"
  },
  "git_connection.update": {
    permission: "git_connection:update",
    targetKind: "organization"
  },
  "stripe_connection.payout.update": {
    permission: "stripe_connection:create",
    targetKind: "organization"
  },
  "stripe_connection.close": {
    permission: "stripe_connection:close",
    targetKind: "organization"
  },
  "stripe_connection.create": {
    permission: "stripe_connection:create",
    targetKind: "organization"
  },
  "stripe_connection.read": {
    permission: "stripe_connection:read",
    targetKind: "organization"
  },
  "agents.disable": { permission: "agent:configure", targetKind: "business" },
  "agents.enable": { permission: "agent:configure", targetKind: "business" },
  "agents.list": { permission: "agent:read", targetKind: "business" },
  "agents.runs.show": { permission: "agent:read", targetKind: "business" },
  "agents.status": { permission: "agent:read", targetKind: "business" },
  "activity.list": { permission: "analytics:read", targetKind: "business" },
  "activity.retrieve": { permission: "analytics:read", targetKind: "business" },
  "activity.trace": { permission: "analytics:read", targetKind: "business" },
  "analytics.requests": {
    permission: "analytics:read",
    targetKind: "business"
  },
  "analytics.query": { permission: "analytics:read", targetKind: "business" },
  "analytics.funnel": { permission: "analytics:read", targetKind: "business" },
  "analytics.cohorts": { permission: "analytics:read", targetKind: "business" },
  "analytics.retention.read": {
    permission: "analytics:read",
    targetKind: "business"
  },
  "analytics.retention.update": {
    permission: "analytics_retention:update",
    targetKind: "business"
  },
  "analytics.catalog": { permission: "analytics:read", targetKind: "business" },
  "apply_timeline.list": {
    permission: "apply_timeline:read",
    targetKind: "business"
  },
  "apply_timeline.read": {
    permission: "apply_timeline:read",
    targetKind: "business"
  },
  "audit_log.export": {
    permission: "audit_log:export",
    targetKind: "organization"
  },
  "audit_log.read": {
    permission: "audit_log:read",
    targetKind: "organization"
  },
  "audit_log.business.read": {
    permission: "audit_log:read",
    targetKind: "business"
  },
  "audit_log.business.export": {
    permission: "audit_log:export",
    targetKind: "business"
  },
  "backend.bind": { permission: "backend:bind", targetKind: "business" },
  "backend.create": { permission: "backend:create", targetKind: "business" },
  "backend.delete": { permission: "backend:delete", targetKind: "business" },
  "backend.read": { permission: "backend:read", targetKind: "business" },
  "automation_rule.create": {
    permission: "automation_rule:create",
    targetKind: "business"
  },
  "automation_rule.delete": {
    permission: "automation_rule:delete",
    targetKind: "business"
  },
  "automation_rule.read": {
    permission: "automation_rule:read",
    targetKind: "business"
  },
  "automation_rule.update": {
    permission: "automation_rule:update",
    targetKind: "business"
  },
  "bulletin.ack": { permission: "bulletin:ack", targetKind: "business" },
  "bulletin.list": { permission: "bulletin:read", targetKind: "business" },
  "bulletin.read": { permission: "bulletin:read", targetKind: "business" },
  "bulletin.resolve": {
    permission: "bulletin:resolve",
    targetKind: "business"
  },
  "business.create": {
    permission: "business:create",
    targetKind: "organization"
  },
  "business.compile": {
    permission: "business:compile",
    targetKind: "business"
  },
  // Same read-effect authority as the manifest dry run: both are halves of
  // `farthershore validate`. (`business:docs_update` is the write permission
  // that toggles docs, not a check.)
  "business.docs.validate": {
    permission: "business:compile",
    targetKind: "business"
  },
  "business.delete": { permission: "business:delete", targetKind: "business" },
  "business.docs.disable": {
    permission: "business:docs_update",
    targetKind: "business"
  },
  "business.docs.enable": {
    permission: "business:docs_update",
    targetKind: "business"
  },
  "business.list": {
    permission: BUSINESS_READ_PERMISSION,
    targetKind: "organization"
  },
  "business.cors.update": {
    permission: "business:cors_update",
    targetKind: "business"
  },
  "business.preview_env.set": {
    permission: "business:preview_env_update",
    targetKind: "business"
  },
  "business.publish": {
    permission: "business:publish",
    targetKind: "business"
  },
  "business.release": {
    permission: "business:publish",
    targetKind: "business"
  },
  "business.release_tag.set": {
    permission: "business:publish",
    targetKind: "business"
  },
  "business.read": {
    permission: BUSINESS_READ_PERMISSION,
    targetKind: "business"
  },
  "business.routes.read": {
    permission: BUSINESS_READ_PERMISSION,
    targetKind: "business"
  },
  "business.contract.read": {
    permission: BUSINESS_READ_PERMISSION,
    targetKind: "business"
  },
  "business.config_attempts.read": {
    permission: BUSINESS_READ_PERMISSION,
    targetKind: "business"
  },
  "business.subdomain_availability.read": {
    permission: BUSINESS_READ_PERMISSION,
    targetKind: "organization"
  },
  "business.status": {
    permission: BUSINESS_READ_PERMISSION,
    targetKind: "business"
  },
  "business_dependents.read": {
    permission: "business_dependents:read",
    targetKind: "business"
  },
  "business_variable.delete": {
    permission: "business_variable:delete",
    targetKind: "business"
  },
  "business_variable.create": {
    permission: "business_variable:create",
    targetKind: "business"
  },
  "business_variable.operation.read": {
    permission: "business_variable:operation_read",
    targetKind: "business"
  },
  "business_variable.read": {
    permission: "business_variable:read",
    targetKind: "business"
  },
  "business_variable.rotate": {
    permission: "business_variable:rotate",
    targetKind: "business"
  },
  "business_variable.revoke": {
    permission: "business_variable:revoke",
    targetKind: "business"
  },
  "change_set.preview": {
    permission: "change_set:propose",
    targetKind: "business"
  },
  "change_set.proposal_list": {
    permission: "change_set:read",
    targetKind: "business"
  },
  "change_set.proposal_read": {
    permission: "change_set:read",
    targetKind: "business"
  },
  "change_set.propose": {
    permission: "change_set:propose",
    targetKind: "business"
  },
  "consumer.block": { permission: "consumer:block", targetKind: "business" },
  "consumer.migrate_latest": {
    permission: "consumer:migrate_latest",
    targetKind: "business"
  },
  "consumer.data.erase": {
    permission: "consumer:remove",
    targetKind: "business"
  },
  "consumer.data.erasure.read": {
    permission: "consumer:read",
    targetKind: "business"
  },
  "consumer.data.export": {
    permission: "consumer:read",
    targetKind: "business"
  },
  "consumer.read": { permission: "consumer:read", targetKind: "business" },
  "consumer.remove": { permission: "consumer:remove", targetKind: "business" },
  "consumer.roles.assign": {
    permission: "consumer:roles_assign",
    targetKind: "business"
  },
  "consumer.rbac.enable": {
    permission: "consumer:roles_assign",
    targetKind: "business"
  },
  "consumer.rbac.disable": {
    permission: "consumer:roles_assign",
    targetKind: "business"
  },
  "consumer.role.create": {
    permission: "consumer:roles_assign",
    targetKind: "business"
  },
  "consumer.role.update": {
    permission: "consumer:roles_assign",
    targetKind: "business"
  },
  "consumer.role.delete": {
    permission: "consumer:roles_assign",
    targetKind: "business"
  },
  "environment.create": {
    permission: "environment:create",
    targetKind: "business"
  },
  "environment.delete": {
    permission: "environment:delete",
    targetKind: "business"
  },
  "denial.read": { permission: "denial:read", targetKind: "business" },
  "environment.read": {
    permission: "environment:read",
    targetKind: "business"
  },
  "frontend.rollback": {
    permission: "frontend:rollback",
    targetKind: "business"
  },
  "frontend.status": { permission: "frontend:read", targetKind: "business" },
  "notification.preferences.read": {
    permission: "notification:preferences_read",
    targetKind: "business"
  },
  "notification.preferences.update": {
    permission: "notification:preferences_update",
    targetKind: "business"
  },
  "knowledge.guide.read": {
    permission: "knowledge:read",
    targetKind: "self"
  },
  "knowledge.business.read": {
    permission: "knowledge:read",
    targetKind: "business"
  },
  "organization.bulletin.read": {
    permission: "organization_bulletin:read",
    targetKind: "organization"
  },
  "organization.billing.manage": {
    permission: "organization:manage_billing",
    targetKind: "organization"
  },
  "organization.create": {
    permission: "organization:create",
    targetKind: "self"
  },
  "network.list": {
    permission: "organization:manage_networks",
    targetKind: "organization"
  },
  "network.create": {
    permission: "organization:manage_networks",
    targetKind: "organization"
  },
  "network.delete": {
    permission: "organization:manage_networks",
    targetKind: "organization"
  },
  "network.rules.list": {
    permission: "organization:manage_networks",
    targetKind: "organization"
  },
  "network.enrollment.issue": {
    permission: "organization:manage_networks",
    targetKind: "organization"
  },
  "network.connector.revoke": {
    permission: "organization:manage_networks",
    targetKind: "organization"
  },
  "organization.delete": {
    permission: "organization:delete",
    targetKind: "organization"
  },
  "organization.invitation.accept": {
    permission: "organization_invitation:accept",
    targetKind: "self"
  },
  "organization.invitation.create": {
    permission: "organization_invitation:create",
    targetKind: "organization"
  },
  "organization.invitation.list": {
    permission: "organization_invitation:list",
    targetKind: "self"
  },
  "organization.invitation.list_sent": {
    permission: "organization_invitation:list",
    targetKind: "organization"
  },
  "organization.invitation.revoke": {
    permission: "organization_invitation:revoke",
    targetKind: "organization"
  },
  "organization.list": { permission: "organization:read", targetKind: "self" },
  "organization.role.list": {
    permission: "organization_role:read",
    targetKind: "organization"
  },
  "organization.role.show": {
    permission: "organization_role:read",
    targetKind: "organization"
  },
  "organization.role.create": {
    permission: "organization_role:create",
    targetKind: "organization"
  },
  "organization.role.update": {
    permission: "organization_role:update",
    targetKind: "organization"
  },
  "organization.role.delete": {
    permission: "organization_role:delete",
    targetKind: "organization"
  },
  "organization.member.list": {
    permission: "organization_member:list",
    targetKind: "organization"
  },
  "organization.member.remove": {
    permission: "organization_member:remove",
    targetKind: "organization"
  },
  "organization.member.update": {
    permission: "organization_member:update",
    targetKind: "organization"
  },
  "organization.overview.read": {
    permission: "organization:read",
    targetKind: "organization"
  },
  "organization.seller_details.read": {
    permission: "organization:read",
    targetKind: "organization"
  },
  "organization.ownership.transfer": {
    permission: "organization:ownership_transfer",
    targetKind: "organization"
  },
  "organization.active.select": {
    permission: "organization:read",
    targetKind: "organization"
  },
  "persona.bootstrap": { permission: "persona:issue", targetKind: "business" },
  "persona.read": { permission: "persona:read", targetKind: "business" },
  "persona.login": { permission: "persona:issue", targetKind: "business" },
  "persona.local_preview.issue": {
    permission: "persona:issue",
    targetKind: "business"
  },
  "persona.local_preview.renew": {
    permission: "persona:issue",
    targetKind: "business"
  },
  "persona.local_preview.revoke": {
    permission: "persona:issue",
    targetKind: "business"
  },
  "persona.delete": { permission: "persona:revoke", targetKind: "business" },
  "persona.rotate": { permission: "persona:rotate", targetKind: "business" },
  "plan.create": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "plan.read": { permission: "plan:read", targetKind: "business" },
  "auth_provider_connection.create": {
    permission: "auth_provider_connection:create",
    targetKind: "business"
  },
  "auth_provider_connection.delete": {
    permission: "auth_provider_connection:delete",
    targetKind: "business"
  },
  "auth_provider_connection.read": {
    permission: "auth_provider_connection:read",
    targetKind: "business"
  },
  "auth_provider_connection.update": {
    permission: "auth_provider_connection:update",
    targetKind: "business"
  },
  "promo_code.archive": {
    permission: "promo_code:archive",
    targetKind: "business"
  },
  "promo_code.create": {
    permission: "promo_code:create",
    targetKind: "business"
  },
  "promo_code.reactivate": {
    permission: "promo_code:reactivate",
    targetKind: "business"
  },
  "promo_code.read": { permission: "promo_code:read", targetKind: "business" },
  "promo_code.update": {
    permission: "promo_code:update",
    targetKind: "business"
  },
  // The Managed-RBAC flag is a field of the business record and the route
  // bound to this key serves the accepted business config, so reading either
  // is a business read (`rbac:read` stays the subject/role catalog authority).
  "rbac.read": { permission: BUSINESS_READ_PERMISSION, targetKind: "business" },
  "secret_key.mint": {
    permission: "secret_key:mint",
    targetKind: "business"
  },
  "secret_key.read": {
    permission: "secret_key:read",
    targetKind: "business"
  },
  "secret_key.revoke": {
    permission: "secret_key:revoke",
    targetKind: "business"
  },
  "secret_key.rotate": {
    permission: "secret_key:rotate",
    targetKind: "business"
  },
  "resource_count.report": {
    permission: "resource_count:report",
    targetKind: "business"
  },
  "tax_settings.read": {
    permission: "tax_settings:read",
    targetKind: "business"
  },
  "tax_settings.update": {
    permission: "tax_settings:update",
    targetKind: "business"
  },
  "usage.read": { permission: "usage:read", targetKind: "business" },
  "workflow.replay": {
    permission: "workflow:replay",
    targetKind: "business"
  },
  "workflow.rollback": {
    permission: "workflow:rollback",
    targetKind: "business"
  },
  "webhook.create": { permission: "webhook:create", targetKind: "business" },
  "webhook.delete": { permission: "webhook:delete", targetKind: "business" },
  "webhook.delivery.payload.read": {
    permission: "webhook:delivery_payload_read",
    targetKind: "business"
  },
  "webhook.delivery.read": {
    permission: "webhook:delivery_read",
    targetKind: "business"
  },
  "webhook.read": { permission: "webhook:read", targetKind: "business" },
  "webhook.test": { permission: "webhook:test", targetKind: "business" },
  "webhook.trigger": { permission: "webhook:test", targetKind: "business" },
  "webhook.listen": { permission: "webhook:create", targetKind: "business" },
  "webhook.update": { permission: "webhook:update", targetKind: "business" },
  "webhook.delivery.redeliver": {
    permission: "webhook:update",
    targetKind: "business"
  },
  "webhook.redeliver": {
    permission: "webhook:update",
    targetKind: "business"
  },
  "webhook.event_type.read": {
    permission: "webhook:read",
    targetKind: "business"
  },
  "plan.update": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "plan.delete": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "plan.variant.create": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "plan.promote": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "plan.rollback": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "route.define": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "gateway.config": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "auth_strategy.update": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "rate_limit.update": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "meter.define": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "backend.define": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "business.contract_field.update": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "rbac.enable": {
    permission: "business:rbac_update",
    targetKind: "business"
  },
  "rbac.disable": {
    permission: "business:rbac_update",
    targetKind: "business"
  },
  // FAR-852 — custom permission subjects are repo-owned; the read-only API
  // surface rides the existing rbac:read authority.
  "rbac.subjects.read": {
    permission: "rbac:read",
    targetKind: "business"
  },
  "manifest.apply": {
    permission: LOCAL_REPOSITORY_WRITE_PERMISSION,
    targetKind: "local_repository"
  },
  "backend.status.read": {
    permission: "backend:read",
    targetKind: "business"
  },
  "brand.update": {
    permission: "brand:update",
    targetKind: "business"
  }
};
var EXCLUDED_AGENT_REASONS = /* @__PURE__ */ new Set([
  "subscriber_portal",
  "human_decision",
  "runtime_surface",
  "credential_administration"
]);
function operationSideEffectFor(operation2) {
  if (operation2.sideEffect !== void 0)
    return operation2.sideEffect;
  return /[._](read|list|status|show|export)$/.test(operation2.key) ? "read" : "write";
}
var OPERATION_TARGET_KINDS = /* @__PURE__ */ new Set([
  "business",
  "organization",
  "self",
  "local_repository"
]);
function validateOperationAuthorization(operation2, authorization) {
  if (!/^[a-z_]+:[a-z_]+$/.test(authorization.permission) || authorization.permission.includes("*")) {
    throw new Error(`Agent operation ${operation2.key} must declare one exact permission`);
  }
  if (!OPERATION_TARGET_KINDS.has(authorization.targetKind)) {
    throw new Error(`Agent operation ${operation2.key} has an invalid target kind`);
  }
  if (authorization.permission === LOCAL_REPOSITORY_WRITE_PERMISSION) {
    if (authorization.targetKind !== "local_repository") {
      throw new Error(`Local repository operation ${operation2.key} has an invalid authorization binding`);
    }
    if (operationSideEffectFor(operation2) !== "write") {
      throw new Error(`Local repository operation ${operation2.key} has a read side effect but uses write-effect authority`);
    }
    return;
  }
  const metadata = PLATFORM_PERMISSION_CATALOG[authorization.permission];
  if (metadata === void 0) {
    throw new Error(`Agent operation ${operation2.key} uses an unknown platform permission`);
  }
  const sideEffect = operationSideEffectFor(operation2);
  const declaredReadOnWriteAuthority = operation2.sideEffect === "read" && metadata.effect === "write";
  if (sideEffect !== metadata.effect && !declaredReadOnWriteAuthority) {
    throw new Error(`Agent operation ${operation2.key} has ${sideEffect} side effect but uses ${metadata.effect}-effect authority`);
  }
  if (!metadata.allowedTargetKinds.includes(authorization.targetKind)) {
    throw new Error(`Agent operation ${operation2.key} uses a target kind not allowed by ${authorization.permission}`);
  }
}
function validatePlatformOperationCatalog(operations) {
  const seen = /* @__PURE__ */ new Set();
  for (const operation2 of operations) {
    if (seen.has(operation2.key)) {
      throw new Error(`Duplicate platform operation key: ${operation2.key}`);
    }
    seen.add(operation2.key);
    const validDiscoverableHandoff = operation2.agentDiscoverableHandoff === true && operation2.agentVisibility === "visible" && operation2.authorization === void 0 && operation2.unavailable?.reason === "subscriber_portal";
    if (operation2.agentDiscoverableHandoff === true && !validDiscoverableHandoff) {
      throw new Error(`Discoverable handoff ${operation2.key} has an invalid agent visibility binding`);
    }
    if (operation2.agentVisibility === "excluded") {
      const core = AGENT_OPERATION_AUTHORIZATIONS[operation2.key];
      const validBoundary = operation2.unavailable !== void 0 && EXCLUDED_AGENT_REASONS.has(operation2.unavailable.reason);
      const validEligibility = operation2.unavailable === void 0 && core !== void 0 && core.permission !== LOCAL_REPOSITORY_WRITE_PERMISSION && (PLATFORM_PERMISSION_CATALOG[core.permission].delegation === "browser_only" || isHumanOnlyOperation(operation2.key));
      if (operation2.authorization !== void 0 || !validBoundary && !validEligibility) {
        throw new Error(`Excluded operation ${operation2.key} has an invalid agent visibility binding`);
      }
      continue;
    }
    if (operation2.authorization === void 0) {
      if (validDiscoverableHandoff)
        continue;
      throw new Error(`Agent operation ${operation2.key} is missing an authorization binding`);
    }
    validateOperationAuthorization(operation2, operation2.authorization);
  }
}
var PLATFORM_OPERATIONS = PLATFORM_OPERATION_DEFINITIONS.map((operation2) => {
  const excluded = operation2.unavailable !== void 0 && EXCLUDED_AGENT_REASONS.has(operation2.unavailable.reason) && operation2.agentDiscoverableHandoff !== true;
  if (excluded) {
    return {
      ...operation2,
      sideEffect: operationSideEffectFor(operation2),
      agentVisibility: "excluded",
      authorization: void 0
    };
  }
  const core = AGENT_OPERATION_AUTHORIZATIONS[operation2.key];
  const excludedByPrincipalEligibility = core !== void 0 && core.permission !== LOCAL_REPOSITORY_WRITE_PERMISSION && (PLATFORM_PERMISSION_CATALOG[core.permission].delegation === "browser_only" || isHumanOnlyOperation(operation2.key));
  if (excludedByPrincipalEligibility) {
    return {
      ...operation2,
      sideEffect: operationSideEffectFor(operation2),
      agentVisibility: "excluded",
      authorization: void 0
    };
  }
  if (core === void 0) {
    return {
      ...operation2,
      sideEffect: operationSideEffectFor(operation2),
      agentVisibility: "visible",
      authorization: void 0
    };
  }
  return {
    ...operation2,
    sideEffect: operationSideEffectFor(operation2),
    agentVisibility: "visible",
    authorization: core
  };
});
validatePlatformOperationCatalog(PLATFORM_OPERATIONS);
var AGENT_PLATFORM_OPERATIONS = PLATFORM_OPERATIONS.filter((operation2) => operation2.agentVisibility === "visible");
for (const key of Object.keys(AGENT_OPERATION_AUTHORIZATIONS)) {
  if (!PLATFORM_OPERATIONS.some((operation2) => operation2.key === key)) {
    throw new Error(`Authorization binding references unknown operation: ${key}`);
  }
}
function operationAuthorizationFor(key) {
  return AGENT_OPERATION_AUTHORIZATIONS[key];
}
function isHumanOnlyOperation(key) {
  if (PLATFORM_OPERATION_DEFINITIONS.find((operation2) => operation2.key === key)?.unavailable?.reason === "human_decision")
    return true;
  const permission2 = operationAuthorizationFor(key)?.permission;
  return permission2 !== void 0 && permission2 !== LOCAL_REPOSITORY_WRITE_PERMISSION && PLATFORM_PERMISSION_CATALOG[permission2].humanOnly === true;
}

// ../contracts/dist/operation-spec.js
var SPECS = {
  "account_erasure.request": {
    summary: "Delete your account",
    description: "Request account erasure in the dashboard after typing your account email. Transfer or delete shared organizations and published businesses, and settle money first.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "account_erasure.read" }
  },
  "account_erasure.read": {
    summary: "Read your account deletion status",
    description: "Read progress or refusal for your own account deletion request.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "consumer.data.erase": {
    summary: "Erase customer data",
    description: "Erase one customer relationship after settlement and dashboard confirmation. Retain financial, usage, legal and audit evidence.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "consumer.data.erasure.read" }
  },
  "consumer.data.erasure.read": {
    summary: "Read customer erasure status",
    description: "Read the progress or refusal of customer data erasure for one business.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "consumer.data.export": {
    summary: "Export a customer's data",
    description: "Export one customer's data for one business as JSON.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "personal_data.export": {
    summary: "Export your personal data",
    description: "Download your own account data as JSON. Organization credentials cannot export personal data.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "git_connection.read": {
    summary: "Show whether the organization has connected GitHub",
    description: "Read whether the organization has a GitHub connection, which hosts its business repositories. Read-only. Connecting GitHub happens in the browser; `farthershore github connect` opens it and waits.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "platform_legal.read": {
    summary: "Read required legal document acceptance",
    description: "Read which current platform legal documents the signed-in person has accepted and the dashboard link for outstanding documents. Acceptance is a human decision in the dashboard.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "business.list": {
    summary: "List businesses in the current org",
    description: "List every business in the authenticated FartherShore workspace (id, name, status). Read-only; use this to discover business ids for the other tools.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "offset"
  },
  "business.read": {
    summary: "Show a business",
    description: "Show a business",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "business.routes.read": {
    summary: "List a business's compiled routes",
    description: "List a business's compiled routes",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "business.subdomain_availability.read": {
    summary: "Check whether a slug is free to use as a business subdomain before creating it",
    description: "Check whether a candidate slug is free to use as a business subdomain (normalized, blocked-word and collision checked). Read-only; run before fs_business_create.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "business.config_attempts.read": {
    summary: "List rejected configuration attempts for a business",
    description: "List rejected configuration attempts for a business",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "business.contract.read": {
    summary: "Show a business's accepted contract synopsis",
    description: "Show a business's accepted contract synopsis",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "business.status": {
    summary: "Show whether one environment is fully live: its lifecycle, release, and whether every part serves that release",
    description: "Check one environment of a business, by id or slug: its lifecycle state, the release it should serve, and whether every part of the environment is serving exactly that release yet. Use it to prove a publish is fully live. Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "rbac.read": {
    summary: "Show a business's Managed-RBAC state: the platform `rbacEnabled` flag",
    description: "Show a business's Managed-RBAC state: the platform `rbacEnabled` flag.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  // DECISION: Stays NOT destructive: enforcement is reversible and denials are retryable.
  "rbac.enable": {
    summary: "Enable Managed RBAC for a business",
    description: "Enable Managed RBAC for a business. Subscriber organizations can then manage roles in their portal. Safe to repeat: enabling it when already enabled changes nothing.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "rbac.read" }
  },
  // DECISION: NEITHER side → destructive. Disabling Managed RBAC for the business is an access expansion for every subscriber; requests authorized while it is off cannot be undone.
  "rbac.disable": {
    summary: "Disable Managed RBAC for a business",
    description: "Disable Managed RBAC for a business. Subscriber roles and assignments are kept, so enabling it again restores them. Safe to repeat: disabling it when already disabled changes nothing.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "rbac.read" }
  },
  "rbac.subjects.read": {
    summary: "List the raw permission subjects subscriber organizations can assemble into their own roles (repo-owned: authored via fs.group permission config in business/)",
    description: "List a business's raw permission vocabulary (subject, verbs, escalatory verbs, description). The SDK/compiler do not create roles: each subscribing organization assembles this catalog into its own CUSTOM roles, default, and assignments. Subjects are declared via permission-carrying `fs.group(id, routes, { permission })` in the business/ repo; run `farthershore validate` and push to change them. Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "business.create": {
    summary: "Create a new business and provision its managed GitHub repo",
    description: "Create a new business and provision its managed GitHub repo. Also issues the business's default key (every environment, every runtime operation) and returns it ONCE as defaultKey \u2014 set it as FS_SECRET_KEY in your backend.",
    destructive: false,
    oneTimeSecret: true,
    preview: false,
    reconcile: { op: "business.list" }
  },
  "brand.update": {
    summary: "Update business presentation metadata",
    description: "Update a business's brand and presentation \u2014 display name, description, icon, logo (wordmark), key prefix, and organization-page visibility. Plans, pricing, routes, and backend origins are managed through their dedicated surfaces. Only the fields you pass are changed.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "business.read" }
  },
  // Publish keeps its explicit preview and the CLI confirmation prompt.
  "business.publish": {
    summary: "Publish a draft business (make it live) and cut a versioned release with an auto-computed semver. Requires at least one plan, a bound backend, and a verified Stripe connection",
    description: "Publish a business \u2014 validate its current spec and queue a versioned release with an auto-computed semver. Use business status to prove it is live.",
    destructive: false,
    oneTimeSecret: false,
    preview: true,
    reconcile: { op: "business.status" }
  },
  "business.release": {
    summary: "Release what is on the default branch of a live business, with the version picked from what changed",
    description: "Cut the next release of a live business from its default branch. Compares that commit with the last release, picks a major, minor or patch version from what changed (removals and tightened access are major, additions and price changes minor, everything else patch), runs the go-live checks and creates the release, which then deploys. Use a dry run first to see the plan, and business status to prove it is live. A draft business goes live with business publish instead.",
    destructive: false,
    oneTimeSecret: false,
    preview: true,
    reconcile: { op: "business.status" }
  },
  "business.delete": {
    summary: "Permanently delete a business (stage only)",
    description: "(stage only) Permanently delete a business. Requires --yes. Registered only in the stage channel (`make cli-stage`); production businesses are deleted from the dashboard.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "business.list" }
  },
  "business.preview_env.set": {
    summary: "Configure automatic preview-environment creation for a business",
    description: "Configure automatic preview environment creation for a business. Modes: BRANCH_PREFIX creates previews from matching env branches, PULL_REQUEST creates previews for PRs against the default branch, and DISABLED stops automatic creation while explicit `farthershore environments create` continues to work. Pass envBranchPrefix to customize the branch-prefix mode, or null to reset to env/.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "environment.read" }
  },
  "business.release_tag.set": {
    summary: "Choose the prefix of a business's release tags",
    description: "Choose the prefix of a business's release tags. Releases are tagged `<prefix>X.Y.Z`: `v` by default, or for example `release-`, `prod/` or an empty prefix for bare numbers. Changing the prefix continues the version numbers and never renames existing tags.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "business.read" }
  },
  "business.docs.enable": {
    summary: "Enable docs for a business (publish/serve docs scaffold)",
    description: "Enable docs for a business \u2014 published docs become available in the portal. Safe to repeat: enabling them when already enabled changes nothing.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "business.read" }
  },
  // DECISION: Stays NOT destructive: docs stop serving but the scaffold is kept and `business.docs.enable` restores them.
  "business.docs.disable": {
    summary: "Disable docs for a business (stop publishing/serving docs; scaffold kept in the repo)",
    description: "Disable docs for a business \u2014 docs are no longer shown in the portal. The docs scaffold stays in the repo, so enabling them again restores them. Safe to repeat: disabling them when already disabled changes nothing.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "business.read" }
  },
  "apply_timeline.list": {
    summary: "List a business's Apply Timeline: repo-triggered manifest applies (PRs, pushes, releases), checks, semantic diffs, and apply phases",
    description: "List a business's Apply Timeline: repo-triggered manifest applies (PRs, pushes, releases), checks, semantic diffs, and apply phases.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "apply_timeline.read": {
    summary: "Inspect one Apply Timeline entry by id, release tag, PR number, branch, or commit SHA",
    description: "Inspect one Apply Timeline entry by id, release tag, PR number, branch, or commit SHA.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "change_set.propose": {
    summary: "Propose a governed ChangeSet against a subscriber (agent/builder proposer; a human approves + applies in the portal)",
    description: "Propose a governed ChangeSet against a subscriber's live RBAC state (Agent Proposal Flow). Creates a DRAFT proposal that a HUMAN in the subscriber org must preview, approve, and apply in the portal \u2014 an agent can propose but never self-approve or apply. Operate-class live-state action; does not edit repo-authored business behavior.",
    destructive: false,
    oneTimeSecret: false,
    preview: true,
    reconcile: { op: "change_set.proposal_list" }
  },
  "change_set.preview": {
    summary: "Simulate + store a preview on a proposed ChangeSet (rides the propose authority)",
    description: "Simulate the impact of a proposed ChangeSet and store the preview (Agent Proposal Flow). Enforced by the same authority as propose \u2014 there is no separate preview permission. Read-shaped but writes the stored simulation; does not apply the change.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "change_set.proposal_read" }
  },
  "change_set.proposal_list": {
    summary: "List governed ChangeSets proposed against a subscriber",
    description: "List governed ChangeSets proposed against a subscriber (Agent Proposal Flow). Read-only; use it to discover proposal ids + their status before previewing.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "cursor"
  },
  "change_set.proposal_read": {
    summary: "Read one governed ChangeSet proposed against a subscriber",
    description: "Read one governed ChangeSet proposed against a subscriber (Agent Proposal Flow) \u2014 its operations, risk, simulation, approvals, and status. Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "plan.read": {
    summary: "List plans for a business",
    description: "List a business's pricing plans (read-only). Plans are managed as code in the business's GitHub repo \u2014 to add/change/remove a plan, edit business/ and push; this tool only reads the current state. Without environmentId the PRODUCTION plans are returned; pass environmentId to see what a preview environment serves. Pass the business id from fs_business_list.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "offset"
  },
  "environment.read": {
    summary: "List environments for a business",
    description: "List a business's preview environments (name, branch, hostnames). Production is not an environment row: it is the live business, addressed with `--env production` (or by omitting the environment) on every verb that takes one. The API returns only preview environment rows; the CLI listing prepends a synthetic `production` row with `id: null` and no branch. Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "offset"
  },
  "environment.create": {
    summary: "Create a preview environment bound to a git branch",
    description: "Create a preview environment from its env/NAME branch. The environment name is derived from the branch; names are lowercase slugs of at most 63 characters.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "environment.read" }
  },
  "environment.delete": {
    summary: "Delete an environment by name",
    description: "Delete an environment by name. Requires --yes.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "environment.read" }
  },
  "backend.read": {
    summary: "List backends for a business (id, scope, name, transport, status)",
    description: "List a business's backend deployments \u2014 id, scope (all | production | non-production | kind:<kind> | env:<environment>), name, slug, transport (direct|tunnel), default flag, and derived status. A backend has one deployment per scope; each environment is served by the most specific one. Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "offset"
  },
  "backend.create": {
    summary: "Create a backend (default transport: direct)",
    description: "Create a backend deployment for a business. Pick a transport mode: direct (public HTTPS URL, secured by request signing) or tunnel (private outbound-only connection). Mark it default to route traffic to it. With an origin, the default backend gets its webhook receiver at <origin>/_fs/webhooks automatically, and a business without a default key gets one, returned ONCE as defaultKey.",
    destructive: false,
    oneTimeSecret: true,
    preview: true,
    reconcile: { op: "backend.read" }
  },
  "backend.bind": {
    summary: "Set a backend's origin (every environment unless overridden)",
    description: "Set the origin of a backend declared in business/. Without a scope it sets the `all` deployment, which serves every environment; with scope env:<environment> (or non-production / kind:<kind>, or an origin template with {env}) it creates or updates that override. Farther Shore keeps the default backend's webhook receiver at <origin>/_fs/webhooks, and a business without a default key gets one, returned ONCE as defaultKey.",
    destructive: false,
    oneTimeSecret: true,
    preview: true,
    reconcile: { op: "backend.read" }
  },
  "backend.delete": {
    summary: "Delete a backend (revokes its secret keys)",
    description: "Delete a backend (origin). Traffic routed to it stops; re-create to restore.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "backend.read" }
  },
  "secret_key.read": {
    summary: "List secret keys for a business",
    description: "List a business's secret keys (fsrt_) \u2014 id, last-four, operations, status, and env scope. Read-only; secrets are never shown.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "offset"
  },
  "secret_key.mint": {
    summary: "Create a secret key (returns it once)",
    description: "Mint an additional secret key (fsrt_), e.g. a dedicated key for one environment (scope env:<environment>) that can act for no other. The business's default key already covers every environment. Returns the plaintext ONCE. Operations default to gateway_verification, metering and health.",
    destructive: false,
    oneTimeSecret: true,
    preview: false,
    reconcile: { op: "secret_key.read" }
  },
  // DECISION: NEITHER side → destructive (+ oneTimeSecret, already declared). Rotation revokes the previous FS_SECRET_KEY immediately; a backend still using it starts failing.
  "secret_key.rotate": {
    summary: "Rotate a secret key (returns a fresh FS_SECRET_KEY once)",
    description: "Rotate a secret key: mint a fresh secret carrying the same scope and revoke the old one. Returns the new plaintext token ONCE.",
    destructive: true,
    oneTimeSecret: true,
    preview: false,
    reconcile: { op: "secret_key.read" }
  },
  "secret_key.revoke": {
    summary: "Revoke a secret key",
    description: "Revoke a secret key. The backend using it stops verifying.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "secret_key.read" }
  },
  "frontend.status": {
    summary: "Show the current frontend release, recent releases, and recent builds (incl. failure reasons)",
    description: "Read a business's current frontend serve state (uiMode, active release id + producing build, pin flag), the recent SUCCEEDED releases (rollback targets), and the recent builds \u2014 a FAILED build's `error` explains why a deploy didn't go live. Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  // DECISION: NEITHER side → destructive. Rollbacks are destructive: they re-activate an older frontend release for every visitor.
  "frontend.rollback": {
    summary: "Roll the business frontend back to a prior release (re-activate its releaseId)",
    description: "Roll a business's frontend back to a prior release by its releaseId (from fs_frontend_status). Flips the live pointer back and pins it. The releaseId must belong to this target's build history.",
    destructive: true,
    oneTimeSecret: false,
    preview: true,
    reconcile: { op: "frontend.status" }
  },
  "webhook.read": {
    summary: "List API-managed webhook endpoints",
    description: "List API-managed outbound webhook endpoints for a business. Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "offset"
  },
  "webhook.create": {
    summary: "Create an API-managed webhook endpoint",
    description: "Create an outbound webhook endpoint for a business. Deliveries are signed by the platform; the receiver verifies them with its secret key.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "webhook.read" }
  },
  "webhook.update": {
    summary: "Update a webhook endpoint's URL, events, environment or enabled state",
    description: "Update an API-managed webhook endpoint's URL, event list, environment scope and/or enabled state.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "webhook.read" }
  },
  "webhook.delete": {
    summary: "Delete an API-managed webhook endpoint",
    description: "Delete an outbound webhook endpoint.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "webhook.read" }
  },
  "webhook.test": {
    summary: "Send a signed test event to a webhook endpoint",
    description: "Send a signed test event to an API-managed webhook endpoint and persist the delivery result.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "webhook.delivery.read" }
  },
  "webhook.trigger": {
    summary: "Send a signed sample of a specific event (e.g. payment.failed) to a webhook endpoint",
    description: "Send a signed sample of a specific event (e.g. payment.failed) to a webhook endpoint",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "webhook.delivery.read" }
  },
  // Creates a temporary endpoint; nothing secret is returned and nothing is
  // revoked, so no `--yes`.
  "webhook.listen": {
    summary: "Tunnel platform webhooks to a local receiver and tail deliveries until Ctrl-C",
    description: "Tunnel platform webhooks to a local receiver and tail deliveries until Ctrl-C",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    // The listener's temporary endpoint id arrives only in the create
    // response. If that is lost, find the endpoint by its tunnel URL in the
    // webhook list and delete it; deliveries need the id it never received.
    reconcile: { op: "webhook.read" }
  },
  // Redelivery queues the SAME delivery again (same webhook-id), so a
  // receiver that already processed it can dedupe. Each call sends again;
  // read the delivery log before repeating an ambiguous one.
  "webhook.delivery.redeliver": {
    summary: "Send one webhook delivery again",
    description: "Queue one delivery to be sent again right away, with the same webhook-id and payload. Works for a delivered, failed or dead delivery; one still being sent is refused. It gets a fresh 72-hour retry window.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "webhook.delivery.read" }
  },
  "webhook.redeliver": {
    summary: "Send every failed or dead delivery of a webhook endpoint in a time range again",
    description: "Queue every failed or dead delivery of one webhook endpoint created in [since, until) to be sent again right away, each with its own webhook-id and a fresh 72-hour retry window. Returns how many were queued.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "webhook.delivery.read" }
  },
  "webhook.event_type.read": {
    summary: "List the event names a webhook endpoint can subscribe to",
    description: "List the event names a webhook endpoint can subscribe to, with descriptions.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "webhook.delivery.payload.read": {
    summary: "Read a webhook delivery payload and response",
    description: "Read the exact webhook event envelope and the last response diagnostic. Requires webhook:delivery_payload_read, available to owner and admin user sessions only. Response diagnostics are capped at 4096 characters; unreachable endpoints get a plain-language reason that never names a host or IP.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "webhook.delivery.read": {
    summary: "List recent delivery attempts for a webhook endpoint",
    description: "List recent delivery attempts for a webhook endpoint. Lists omit payloads and response bodies. Single-delivery reads include them only with webhook:delivery_payload_read.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "offset"
  },
  "agents.list": {
    summary: "List saved agent settings + enableable roles",
    description: "The agent roster for a business: the enabled/disabled Operator plus any roles that can still be enabled. Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "agents.status": {
    summary: "The Operator's activation state, recent runs, and usage totals",
    description: "The Operator's activation state, recent run history (newest-first), and lifetime usage totals (LLM tokens + actions). Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "agents.runs.show": {
    summary: "One run's full paper trail: trace, launches, action receipts",
    description: "One run's full audit view: the orchestrator's trace summary (composed launches, verify flags, catalog changes), the per-launch performance ledger, and every platform-action receipt. Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "agents.enable": {
    summary: "Save the retired Operator's enabled setting",
    description: "Save the enabled setting. The Operator is retired and no longer runs or publishes Bulletin posts.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "agents.status" }
  },
  // DECISION: NEITHER side → stays NOT destructive. Turning the Operator off removes nothing and is re-enabled at any time.
  "agents.disable": {
    summary: "Save the retired Operator's disabled setting",
    description: "Save the disabled setting without deleting past runs or Bulletin posts.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "agents.status" }
  },
  "bulletin.list": {
    summary: "List the agents' bulletin feed (trends + change requests)",
    description: "The agents' bulletin feed for a business: trend/insight posts (aggregated data + deltas) and change_request posts (the coding agent's backlog \u2014 filter --kind change_request --status open). Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "cursor"
  },
  "bulletin.read": {
    summary: "Show one bulletin post (full body + data payload)",
    description: "One bulletin post in full: markdown body, the dataJson payload backing the claim, and for change requests the referenced ChangeSet id + proposal. Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "bulletin.ack": {
    summary: "Acknowledge a post (the coding agent picked it up)",
    description: "Mark a bulletin post acknowledged \u2014 the hand-off signal that the coding agent (or builder) has picked the item up. Forward-only; acknowledging an already-acknowledged post changes nothing.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "bulletin.read" }
  },
  "bulletin.resolve": {
    summary: "Resolve a post (the work landed)",
    description: "Mark a bulletin post resolved \u2014 the referenced work landed (or the trend was addressed). Terminal state.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "bulletin.read" }
  },
  "promo_code.read": {
    summary: "List API-managed promo codes for checkout",
    description: "List API-managed promo codes for a business. Promo codes are checkout operational state, not repo-authored Business SDK state.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "promo_code.create": {
    summary: "Create an API-managed checkout promo code",
    description: "Create an API-managed checkout promo code. Use percent for percent_off, amountCents for amount_off, and no amount for free_months.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "promo_code.read" }
  },
  "promo_code.update": {
    summary: "Update an API-managed checkout promo code",
    description: "Update an API-managed checkout promo code. Spec changes rotate the Stripe coupon/promotion code behind the scenes.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "promo_code.read" }
  },
  // DECISION: MISMATCH (CLI no, MCP yes) → NOT destructive. Archiving is reversible with `promo_code.reactivate`; it removes nothing and revokes no credential.
  "promo_code.archive": {
    summary: "Archive a checkout promo code",
    description: "Archive an API-managed checkout promo code.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "promo_code.read" }
  },
  "promo_code.reactivate": {
    summary: "Reactivate an archived checkout promo code",
    description: "Reactivate an archived API-managed checkout promo code.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "promo_code.read" }
  },
  "consumer.read": {
    summary: "List a business's consumers, or read one consumer's API keys, balances or Managed-RBAC roles",
    description: "Reads a business's consumers (subscribers). The same capability lists one consumer's API keys (metadata only; key material is never returned), reads its usage-unit balances (exact amounts, with whether each read is live or an estimate), and lists one subscriber's Managed-RBAC roles.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "consumer.block": {
    summary: "Block a consumer (revoking every API key) or revoke one of its API keys",
    description: "Blocks a consumer and revokes every active API key, or surgically revokes ONE of the consumer's API keys. Revoked keys stop authenticating.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "consumer.read" }
  },
  // DECISION: NEITHER side → destructive. Moving a consumer to the head of its plan lineage irreversibly changes its live pricing and entitlements (there is no move back).
  "consumer.migrate_latest": {
    summary: "Move one consumer to the active head of their plan lineage",
    description: "Move one consumer onto the current head of their plan lineage immediately. Operates on live subscription state.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "consumer.read" }
  },
  "consumer.remove": {
    summary: "Remove a user from live business access",
    description: "Remove a user/consumer from live business access: cancel subscriptions, revoke credentials, purge related live state, and archive the subscriber while retaining billing/audit history. Destructive and convergent on retry; it does not edit repo-authored business behavior.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "consumer.read" }
  },
  "consumer.roles.assign": {
    summary: "Replace a client-org member's Managed-RBAC business roles (builder support override)",
    description: "Support override: replace a client-org member's Managed-RBAC business-role assignment on a business (set-replace \u2014 the given list becomes the member's full assignment; an empty list clears it). Role keys must exist in the org's role set. Live-state operation; it does not edit repo-authored business behavior.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "consumer.read" }
  },
  "consumer.rbac.enable": {
    summary: "Turn Managed-RBAC enforcement on for one subscriber",
    description: "Turn Managed-RBAC enforcement ON for ONE subscriber, and optionally set the org's default role. Enforcement requires BOTH this flag and the product flag (rbac.enable). Safe to repeat. Live-state operation; it does not edit repo-authored business behavior.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "consumer.read" }
  },
  // DECISION: destructive, like rbac.disable. Switching one subscriber's enforcement off is an access expansion (credential permission resolution can return ['*']); requests authorized while it is off cannot be undone.
  "consumer.rbac.disable": {
    summary: "Turn Managed-RBAC enforcement off for one subscriber",
    description: "Turn Managed-RBAC enforcement OFF for ONE subscriber. This is an ACCESS EXPANSION \u2014 with enforcement off, credential permission resolution can return ['*']. Role definitions are preserved for re-enable. Live-state operation; it does not edit repo-authored business behavior.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "consumer.read" }
  },
  "consumer.role.create": {
    summary: "Create a CUSTOM Managed-RBAC role for one subscriber",
    description: "Create a CUSTOM Managed-RBAC role for ONE subscriber from the business's derived permission catalog. A duplicate role key is refused. Live-state operation; it does not edit repo-authored business behavior.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "consumer.read" }
  },
  "consumer.role.update": {
    summary: "Rename or re-permission one subscriber Managed-RBAC role",
    description: "Rename and/or re-permission ONE subscriber Managed-RBAC role. `permissions` is set-replace \u2014 the given list becomes the role's full grant. Live-state operation; it does not edit repo-authored business behavior.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "consumer.read" }
  },
  "consumer.role.delete": {
    summary: "Delete one subscriber Managed-RBAC role",
    description: "Delete ONE subscriber Managed-RBAC role. The key is stripped from every member and credential that holds it and cleared as the org default. Live-state operation; it does not edit repo-authored business behavior.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "consumer.read" }
  },
  "business_variable.read": {
    summary: "List variables: FS_PUBLIC_* values, secret metadata only",
    description: "Lists variables. Returns readable FS_PUBLIC_* values; every other variable is a write-only secret and only its lifecycle metadata is returned. Each entry includes its business or environment scope and source environmentId.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  // Variable writes reconcile through the variable list: it shows the named
  // variable's scope, generation and lifecycle state from inputs the caller
  // already has. `business_variable.operation.read` needs the operation id
  // that only the (possibly lost) response returns.
  "business_variable.create": {
    summary: "Create a variable from stdin (secret unless named FS_PUBLIC_*)",
    description: "Creates an immutable variable generation. An FS_PUBLIC_-prefixed name is public (inlined into the frontend bundle); any other name is a write-only secret whose plaintext is accepted once and never returned.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "business_variable.read" }
  },
  // DECISION: Stays NOT destructive and not oneTimeSecret: the caller supplies the new value (write-only, never returned) as a new immutable generation.
  "business_variable.rotate": {
    summary: "Rotate a variable from stdin (the name, and so the class, is unchanged)",
    description: "Creates an immutable variable generation. An FS_PUBLIC_-prefixed name is public (inlined into the frontend bundle); any other name is a write-only secret whose plaintext is accepted once and never returned.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "business_variable.read" }
  },
  "business_variable.revoke": {
    summary: "Revoke runtime access to a secret",
    description: "Revokes runtime access after explicit confirmation and returns a durable operation.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "business_variable.read" }
  },
  "business_variable.delete": {
    summary: "Destroy a revoked secret in Main or preview",
    description: "Permanently destroys ciphertext after acknowledged revocation. Main and preview use the same contract.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "business_variable.read" }
  },
  "business_variable.operation.read": {
    summary: "Read a durable secret mutation operation",
    description: "Reads publication status and frozen impact metadata.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "usage.read": {
    summary: "Show usage summary for the last 30 days",
    description: "Read a business's usage summary \u2014 request counts (all time and the last 30 days), active API keys, a per-member breakdown, and served requests that can never be rated. Without environmentId this rolls up EVERY environment. Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    // The summary is one object; the operation's list endpoint (usage limits)
    // returns `{ data, pagination }`.
    pagination: "offset"
  },
  "persona.bootstrap": {
    summary: "Issue a fresh fsk_test_ API key in a test environment",
    description: "Issue a one-time test bootstrap key for a business environment \u2014 use it to provision a test persona. Returns the key ONCE; store it now.",
    destructive: false,
    oneTimeSecret: true,
    preview: false,
    reconcile: { op: "persona.read" }
  },
  "persona.read": {
    summary: "List personas for a test environment",
    description: "List a business environment's test personas (id, label, status). Read-only.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  // DECISION: oneTimeSecret. Each call mints a fresh single-use, 60-second
  // browser handoff bearer that the response alone carries, the same shape as
  // `persona.local_preview.issue`. Nothing is revoked, so no `--yes`.
  "persona.login": {
    summary: "Open a browser signed in as a test persona",
    description: "Open a browser signed in as a test persona",
    destructive: false,
    oneTimeSecret: true,
    preview: false
  },
  // DECISION: MISMATCH (CLI no, MCP yes) → destructive + oneTimeSecret. Rotation revokes the persona's previous test key immediately and returns the replacement once.
  "persona.rotate": {
    summary: "Rotate a persona's test API key and return the new key once",
    description: "Rotate a test persona's API key. Returns the replacement key once.",
    destructive: true,
    oneTimeSecret: true,
    preview: false,
    reconcile: { op: "persona.read" }
  },
  // DECISION: MISMATCH (CLI no, MCP yes) → destructive. It removes the persona and its test-owned identity state.
  "persona.delete": {
    summary: "Delete a temporary persona and its test-owned identity state",
    description: "Delete a temporary test persona, including its credential, browser access, and test-owned identity state.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "persona.read" }
  },
  "activity.list": {
    summary: "List activity",
    description: "Read business activity and its freshness.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "activity.retrieve": {
    summary: "Retrieve activity",
    description: "Read business activity and its freshness.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "activity.trace": {
    summary: "Trace activity",
    description: "Read business activity and its freshness.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "analytics.query": {
    summary: "Query analytics",
    description: "Query metrics with comparison and change detection. Analytics data is not region-pinned.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "analytics.requests": {
    summary: "Read request rows",
    description: "Read individual production requests with selected columns, filters and a cursor. Analytics data is not region-pinned.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "analytics.funnel": {
    summary: "Run an analytics funnel",
    description: "Count customers through ordered steps (activity or requests) within a window. Analytics data is not region-pinned.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "analytics.cohorts": {
    summary: "Run an analytics cohort retention analysis",
    description: "Group customers by the period of a start step and report the share returning with a return step in each later period. Analytics data is not region-pinned.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "analytics.retention.read": {
    summary: "List analytics retention windows",
    description: "Read the default, chosen and effective retention windows for one business.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "analytics.retention.update": {
    summary: "Change analytics retention",
    description: "Choose a shorter finite analytics retention window or restore its default. Read the current setting after an uncertain result before repeating.",
    // Shortening retention deletes data at the next purge: confirm with --yes.
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "analytics.retention.read" }
  },
  "analytics.catalog": {
    summary: "Discover analytics metrics, dimensions, tables, activity and events",
    description: "Read the analytics catalog and release-aware dimension values for one business.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "organization.list": {
    summary: "List builder organizations available to the caller",
    description: "List builder organizations available to the caller",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "organization.create": {
    summary: "Create a team or company organization",
    description: "Create a team or company organization",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "organization.list" }
  },
  "organization.role.list": {
    summary: "List the roles available in an organization",
    description: "List the roles available in an organization",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "organization.role.show": {
    summary: "Show one organization role and its exact permissions",
    description: "Show one organization role and its exact permissions",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "organization.member.list": {
    summary: "List organization members",
    description: "List organization members",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "offset"
  },
  "organization.invitation.list": {
    summary: "List the caller's pending organization invitations",
    description: "List the caller's pending organization invitations",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "organization.invitation.list_sent": {
    summary: "List an organization's outstanding sent invitations",
    description: "List an organization's outstanding sent invitations",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "organization.invitation.accept": {
    summary: "Accept an organization invitation",
    description: "Accept an organization invitation",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "organization.list" }
  },
  "organization.ownership.transfer": {
    summary: "Transfer primary ownership of a team or company organization to another member",
    description: "Transfer primary ownership of a team or company organization to another existing member. Destructive and irreversible for the caller; requires the signed-in owner's session.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "organization.overview.read" }
  },
  "network.list": {
    summary: "List organization tunnel networks",
    description: "List private tunnel networks, active rules, connectors, and plan capacity for this organization.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "network.create": {
    summary: "Create a tunnel network",
    description: "Create a named organization-scoped or Scale business-scoped tunnel network.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "network.list" }
  },
  "network.delete": {
    summary: "Delete a tunnel network",
    description: "Soft-delete a tunnel network, withdraw its ingress rules, and retire its connector generation.",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "network.list" }
  },
  "network.rules.list": {
    summary: "List ingress rules on a tunnel network",
    description: "List exact (business, backend, environment, epoch) ingress rules attached to a tunnel network.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "network.enrollment.issue": {
    summary: "Issue a network enrollment",
    description: "Issue one machine-bound network enrollment.",
    destructive: false,
    oneTimeSecret: true,
    preview: false
  },
  "network.connector.revoke": {
    summary: "Revoke a network connector",
    description: "Stop network rules and revoke connector authority.",
    destructive: true,
    oneTimeSecret: false,
    preview: false
  },
  "organization.delete": {
    summary: "Delete an organization and its managed state",
    description: "Delete an organization and its managed state",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "organization.list" }
  },
  "organization.overview.read": {
    summary: "Read the organization overview shown on the dashboard",
    description: "Read the organization overview shown on the dashboard",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "organization.bulletin.read": {
    summary: "List the consolidated bulletin across the organization",
    description: "List the consolidated bulletin across the organization",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "cursor"
  },
  "organization.seller_details.read": {
    summary: "Read the organization's seller details",
    description: "Read the public seller details every business in the organization shows customers on its site, at checkout, on receipts and in emails. They come from the organization's payment account (legal name, support email, postal address, support URL); a business cannot go live until the account has them.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "org_maker_token.permission_catalog.read": {
    summary: "List the exact permissions a human may delegate to an org access token",
    description: "List the exact permissions a human may delegate to an org access token",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "org_maker_token.list": {
    summary: "List organization-owned access tokens",
    description: "List organization-owned access tokens",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "offset"
  },
  "org_maker_token.revoke": {
    summary: "Permanently revoke an org access token",
    description: "Permanently revoke an org access token",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "org_maker_token.list" }
  },
  "stripe_connection.read": {
    summary: "Show the organization Stripe connection a business bills through",
    description: "Read whether a business bills through its organization connected Stripe account and whether that account can take charges and card payments. Read-only. Connecting Stripe is browser-only and has no tool.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "audit_log.read": {
    summary: "List organization or business-scoped audit-log rows",
    description: "List organization or business-scoped audit-log rows",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "cursor"
  },
  "audit_log.business.read": {
    summary: "List one business's audit-log rows",
    description: "List one business's audit-log rows",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "cursor"
  },
  "audit_log.export": {
    summary: "Export organization or business-scoped audit logs as CSV",
    description: "Export organization or business-scoped audit logs as CSV",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "audit_log.business.export": {
    summary: "Export one business's audit logs as CSV",
    description: "Export one business's audit logs as CSV",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "notification.preferences.read": {
    summary: "Get notification (email) opt-out preferences",
    description: "Get notification (email) opt-out preferences",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "notification.preferences.update": {
    summary: "Patch notification (email) opt-out preferences",
    description: "Patch notification (email) opt-out preferences",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "notification.preferences.read" }
  },
  // DECISION: oneTimeSecret (CLI-only op, never declared): the response carries a bearer context token.
  "auth.context.issue": {
    summary: "Issue a short-lived gateway context token for a subscriber member",
    description: "Issue a short-lived gateway context token for a subscriber member",
    destructive: false,
    oneTimeSecret: true,
    preview: false
  },
  "tax_settings.read": {
    summary: "Show a business's Stripe Tax settings",
    description: "Show a business's Stripe Tax settings",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "tax_settings.update": {
    summary: "Update a business's Stripe Tax settings",
    description: "Update a business's Stripe Tax settings",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "tax_settings.read" }
  },
  "resource_count.report": {
    summary: "Report a subscription resource count",
    description: "Report a subscription resource count",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "usage.read" }
  },
  "denial.read": {
    summary: "Explain a denied request",
    description: "Explain a denied request",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "business_dependents.read": {
    summary: "List active dependents for a business route",
    description: "List active dependents for a business route",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "workflow.replay": {
    summary: "Preview a historical billing replay",
    description: "Preview a historical billing replay",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "workflow.rollback": {
    summary: "Preview restoring a business config commit",
    description: "Preview restoring a business config commit",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "automation_rule.read": {
    summary: "List automation rules",
    description: "List automation rules",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "cursor"
  },
  "automation_rule.create": {
    summary: "Create an automation rule",
    description: "Create an automation rule",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "automation_rule.read" }
  },
  "automation_rule.update": {
    summary: "Update an automation rule",
    description: "Update an automation rule",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "automation_rule.read" }
  },
  "automation_rule.delete": {
    summary: "Delete an automation rule",
    description: "Delete an automation rule",
    destructive: true,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "automation_rule.read" }
  },
  "knowledge.guide.read": {
    summary: "List platform guide resources",
    description: "List platform guide resources",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "cursor"
  },
  "knowledge.business.read": {
    summary: "List one business's knowledge resources",
    description: "List one business's knowledge resources",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    pagination: "cursor"
  },
  "plan.create": {
    summary: "Create a plan (repo-authored)",
    description: "Declare the plan with `fs.plan()` in the business repo's business/ folder and push \u2014 the platform applies it.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "plan.update": {
    summary: "Change a plan's shape (repo-authored)",
    description: "Declare the plan's new shape with `fs.plan()` in the business repo's business/ folder and push \u2014 the platform applies it.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  // DECISION: destructive by the rule (removes a plan). Repo-authored: not callable through the CLI or MCP.
  "plan.delete": {
    summary: "Delete a plan (repo-authored)",
    description: "Declare the removal (delete the `fs.plan()` call) in the business repo's business/ folder and push \u2014 the platform applies it.",
    destructive: true,
    oneTimeSecret: false,
    preview: false
  },
  "plan.variant.create": {
    summary: "Create a plan variant (repo-authored)",
    description: "Declare the plan variant with `fs.plan()` in the business repo's business/ folder and push \u2014 the platform applies it.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "plan.promote": {
    summary: "Promote a plan version (repo-authored)",
    description: "Declare the promoted plan version in the business repo's business/ folder and push \u2014 the platform applies it.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  // DECISION: destructive by the rule (rollbacks are destructive). Repo-authored: not callable through the CLI or MCP.
  "plan.rollback": {
    summary: "Roll a plan back to a prior shape (repo-authored)",
    description: "Declare the prior plan shape (revert the commit) in the business repo's business/ folder and push \u2014 the platform applies it.",
    destructive: true,
    oneTimeSecret: false,
    preview: false
  },
  "route.define": {
    summary: "Define a route (repo-authored)",
    description: "Declare the route with `fs.route()` in the business repo's business/ folder and push \u2014 the platform applies it.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "gateway.config": {
    summary: "Configure the gateway (repo-authored)",
    description: "Declare the gateway block on `fs.business()` in the business repo's business/ folder and push \u2014 the platform applies it.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "auth_strategy.update": {
    summary: "Change the auth strategy (repo-authored)",
    description: "Declare the auth strategy on `fs.business()` in the business repo's business/ folder and push \u2014 the platform applies it.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "rate_limit.update": {
    summary: "Change plan or route limits (repo-authored)",
    description: "Declare the limits on the plan or route in the business repo's business/ folder and push \u2014 the platform applies it.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "meter.define": {
    summary: "Define a meter (repo-authored)",
    description: "Declare the meter with `fs.meter()` in the business repo's business/ folder and push \u2014 the platform applies it.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "backend.define": {
    summary: "Declare a backend (repo-authored)",
    description: "Declare the backend with `fs.backend()` in the business repo's business/ folder and push \u2014 the platform applies it.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "business.contract_field.update": {
    summary: "Change a contractual business field (repo-authored)",
    description: "Declare the field (name / meters / subscriberChangePolicy) on `fs.business()` in the business repo's business/ folder and push \u2014 the platform applies it.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "backend.status.read": {
    summary: "Return the last-persisted readiness verdict for a backend",
    description: "Return the last-persisted readiness verdict for a backend",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  // DECISION: oneTimeSecret. The response is the only copy of the one-time
  // handoff and the opaque proxy lease.
  "persona.local_preview.issue": {
    summary: "Create a local-preview persona handoff and proxy lease",
    description: "Create a local-preview persona handoff and proxy lease",
    destructive: false,
    oneTimeSecret: true,
    preview: false
  },
  // DECISION: destructive + oneTimeSecret. Renewal atomically retires the
  // supplied lease and returns its replacement once — a credential rotation.
  // No CLI command (the local-preview proxy renews internally), so no `--yes`.
  "persona.local_preview.renew": {
    summary: "Renew a CLI local-preview proxy lease",
    description: "Renew a CLI local-preview proxy lease",
    destructive: true,
    oneTimeSecret: true,
    preview: false
  },
  // DECISION: destructive by the rule (it revokes a lease). No CLI command, so no CLI behaviour change.
  "persona.local_preview.revoke": {
    summary: "Revoke a CLI local-preview proxy lease",
    description: "Revoke a CLI local-preview proxy lease",
    destructive: true,
    oneTimeSecret: false,
    preview: false
  },
  "organization.active.select": {
    summary: "Select the active organization",
    description: "Run `farthershore auth organization use <id-or-slug>` to change the stored default organization, or pass `--organization <id-or-slug>` on any command for a one-off selection. The dashboard's active-organization cookie is browser-local and is not emulated.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "business.cors.update": {
    summary: "Update a business's CORS settings",
    description: "Updates the business's platform-owned CORS settings through the business PATCH surface.",
    destructive: false,
    oneTimeSecret: false,
    preview: false,
    reconcile: { op: "business.read" }
  },
  "business.compile": {
    summary: "Validate a business-as-code Manifest IR envelope (dry-run compile)",
    description: "Validate a business-as-code Manifest IR envelope (dry-run compile)",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "business.docs.validate": {
    summary: "Check docs files the way a pull request's docs check does",
    description: "Runs the same docs check a pull request gets on the docs/ files sent, and returns the issues its Docs comment would show. Nothing is saved or published; a repeat returns a fresh result.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "manifest.apply": {
    summary: "Apply a compiled business manifest (git-triggered)",
    description: "The repo pipeline applies the compiled IR on a push/release through the same neutral apply service. `farthershore validate` runs the identical verdict locally WITHOUT applying; `farthershore timeline list` shows what the platform applied.",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  },
  "auth.context.read": {
    summary: "Read the authenticated caller's identity and runtime context",
    description: "Returns metadata about the authenticated credential and the caller's resolved runtime context (never secrets).",
    destructive: false,
    oneTimeSecret: false,
    preview: false
  }
};
var OPERATION_SPECS = SPECS;
function operationSpecFor(key) {
  return Object.hasOwn(OPERATION_SPECS, key) ? OPERATION_SPECS[key] : void 0;
}
var ROOT_NAMESPACES = {
  account_erasure: ["account", "erasure"],
  personal_data: ["personalData"],
  platform_legal: ["platform", "legal"],
  analytics: ["analytics"],
  activity: ["activity"],
  apply_timeline: ["changeSets", "timeline"],
  auth: ["auth"],
  auth_strategy: ["gateway", "authStrategy"],
  brand: ["businesses", "brand"],
  bulletin: ["bulletin"],
  business_dependents: ["platform", "dependents"],
  business_variable: ["variables"],
  denial: ["platform", "denials"],
  frontend: ["frontend"],
  gateway: ["gateway"],
  knowledge: ["knowledge"],
  manifest: ["manifest"],
  org_maker_token: ["makerTokens"],
  rate_limit: ["gateway", "rateLimits"],
  rbac: ["businesses", "rbac"],
  resource_count: ["platform", "resourceCounts"],
  stripe_connection: ["billing", "stripe"],
  tax_settings: ["billing", "taxSettings"],
  usage: ["usage"],
  workflow: ["platform", "workflowControl"]
};
function camelCase(segment) {
  return segment.replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
}
function pluralize(segment) {
  if (/(ss|x|ch|sh)$/.test(segment))
    return `${segment}es`;
  if (/[^aeiou]y$/.test(segment))
    return `${segment.slice(0, -1)}ies`;
  if (segment.endsWith("s"))
    return segment;
  return `${segment}s`;
}
function namespacePathFor(key) {
  const [root, ...rest] = key.split(".");
  if (!root || rest.length === 0) {
    throw new Error(`Operation key "${key}" is not resource.verb`);
  }
  const base = ROOT_NAMESPACES[root] ?? [camelCase(pluralize(root))];
  return [...base, ...rest.map(camelCase)];
}

// ../contracts/dist/runtime.js
var FS_SECRET_KEY_ENV = "FS_SECRET_KEY";
var RESPONSE_METERING_HEADER_NAMES = {
  payload: "x-fs-metering",
  signature: "x-fs-metering-sig",
  token: "x-fs-metering-token"
};
var RESPONSE_METERING_TOKEN_CONTRACT = {
  environmentVariable: FS_SECRET_KEY_ENV,
  presentation: RESPONSE_METERING_HEADER_NAMES.token,
  storage: "sha256-hash-only"
};
var RUNTIME_ERROR_CODES = {
  missingSignature: "missing_signature",
  malformedSignature: "malformed_signature",
  unknownKeyId: "unknown_key_id",
  jwksUnavailable: "jwks_unavailable",
  badSignature: "bad_signature",
  bodyHashMismatch: "body_hash_mismatch",
  routeMismatch: "route_mismatch",
  clockSkew: "clock_skew",
  expiredSignature: "expired_signature",
  replayedNonce: "replayed_nonce",
  bodyTooLarge: "body_too_large",
  environmentMismatch: "environment_mismatch",
  environmentUnknown: "environment_unknown",
  missingToken: "missing_token",
  invalidToken: "invalid_token",
  /** The X-Fs-Context claim is missing, unparseable, or contradicts the
   *  signed request (wrong business or environment). Fail-closed. */
  contextUnverified: "context_unverified",
  /** Consumer-principal wave — the route requires a MEMBER subject but the
   *  request's principal carried no member subject (403). */
  memberSubjectRequired: "member_subject_required",
  /** Consumer-principal wave — the route requires a SERVICE subject but the
   *  request's principal carried no service subject (403). */
  serviceSubjectRequired: "service_subject_required",
  /** The route's surface set excludes the caller's credential surface and the
   *  route is visible, so the deny is actionable (403). A hidden route in the
   *  same situation returns 404 `route_not_found` instead. */
  surfaceNotAllowed: "surface_not_allowed"
};
var MAX_BODY_BYTES = 10 * 1024 * 1024;
var STREAMING_EXEMPT_CONTENT_TYPES = [
  "text/event-stream",
  "application/octet-stream",
  "multipart/form-data"
];
var STREAMING_EXEMPT_CONTENT_TYPE_SET = new Set(STREAMING_EXEMPT_CONTENT_TYPES);
var MAX_CONTEXT_HEADER_LENGTH = 16 * 1024;
var ED25519_SEED_PKCS8_PREFIX = new Uint8Array([
  48,
  46,
  2,
  1,
  0,
  48,
  5,
  6,
  3,
  43,
  101,
  112,
  4,
  34,
  4,
  32
]);

// ../contracts/dist/error-codes.js
var ERROR_CODES = {
  CUSTOMER_ERASURE_UNSETTLED_MONEY: "CUSTOMER_ERASURE_UNSETTLED_MONEY",
  CUSTOMER_ERASURE_ORGANIZATION_AUTHORITY: "CUSTOMER_ERASURE_ORGANIZATION_AUTHORITY",
  CUSTOMER_ERASURE_CONFIRMATION_MISMATCH: "CUSTOMER_ERASURE_CONFIRMATION_MISMATCH",
  ACCOUNT_ERASURE_SHARED_ORGANIZATION: "ACCOUNT_ERASURE_SHARED_ORGANIZATION",
  ACCOUNT_ERASURE_PUBLISHED_BUSINESS: "ACCOUNT_ERASURE_PUBLISHED_BUSINESS",
  ACCOUNT_ERASURE_UNSETTLED_MONEY: "ACCOUNT_ERASURE_UNSETTLED_MONEY",
  ACCOUNT_ERASURE_CONFIRMATION_MISMATCH: "ACCOUNT_ERASURE_CONFIRMATION_MISMATCH",
  /** A legal obligation stands in front of the action; `details.unmet` names each fix. */
  LEGAL_OBLIGATION_UNMET: "LEGAL_OBLIGATION_UNMET",
  /** The agreement versions submitted for acceptance are no longer the ones required. */
  LEGAL_DOCUMENT_VERSION_CHANGED: "LEGAL_DOCUMENT_VERSION_CHANGED",
  MAINTENANCE_JOB_RETIRED: "MAINTENANCE_JOB_RETIRED",
  HUMAN_ONLY_ACTION: "HUMAN_ONLY_ACTION",
  // --- Generic / cross-cutting ---------------------------------------
  VALIDATION_ERROR: "VALIDATION_ERROR",
  CONFLICT: "CONFLICT",
  NOT_FOUND: "NOT_FOUND",
  NOT_IMPLEMENTED: "NOT_IMPLEMENTED",
  NOT_CONFIGURED: "NOT_CONFIGURED",
  /** A release cut by an earlier publish is still being applied. Wait for it
   *  to be accepted (or fail) before cutting another release. */
  RELEASE_PENDING_ACCEPTANCE: "RELEASE_PENDING_ACCEPTANCE",
  /** The default branch holds nothing that the last release did not ship. */
  NOTHING_TO_RELEASE: "NOTHING_TO_RELEASE",
  /** The latest push is still being checked; retry the release shortly. */
  RELEASE_SOURCE_NOT_READY: "RELEASE_SOURCE_NOT_READY",
  /** A RollbackWorkflow for this source execution is already running. */
  ROLLBACK_IN_FLIGHT: "ROLLBACK_IN_FLIGHT",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  SERVICE_UNAVAILABLE: "SERVICE_UNAVAILABLE",
  RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED",
  DELETE_CONFIRMATION_REQUIRED: "DELETE_CONFIRMATION_REQUIRED",
  MISSING_HOST: "MISSING_HOST",
  SECRET_NOT_CONFIGURED: "SECRET_NOT_CONFIGURED",
  INVALID_DRY_RUN: "INVALID_DRY_RUN",
  DRY_RUN_NOT_SUPPORTED: "DRY_RUN_NOT_SUPPORTED",
  // --- Auth ---------------------------------------------------------
  UNAUTHORIZED: "UNAUTHORIZED",
  /** An internal service JWT whose jti was already used. The token is spent,
   *  not invalid: the caller may retry once with a freshly minted token. */
  SERVICE_JWT_REPLAYED: "SERVICE_JWT_REPLAYED",
  FORBIDDEN: "FORBIDDEN",
  INVALID_ACCESS_KEY: "INVALID_ACCESS_KEY",
  AUTO_KEY_CREATION_FAILED: "AUTO_KEY_CREATION_FAILED",
  // --- Persona / impersonation --------------------------------------
  PERSONA_NOT_FOUND: "PERSONA_NOT_FOUND",
  PERSONA_REVOKED: "PERSONA_REVOKED",
  PERSONA_SESSIONS_NOT_SUPPORTED: "PERSONA_SESSIONS_NOT_SUPPORTED",
  NOT_TEST_PERSONA_ENV: "NOT_TEST_PERSONA_ENV",
  TEST_PERSONA_ENVIRONMENT_NOT_READY: "TEST_PERSONA_ENVIRONMENT_NOT_READY",
  PERSONA_AUTH_DISABLED_IN_PROD: "PERSONA_AUTH_DISABLED_IN_PROD",
  /**
   * CLI local-preview proxy lease was not accepted. `details.reason` is one
   * of malformed | unknown | expired | revoked | replaced | origin_mismatch —
   * accurate for the holder, never revealing a lease it does not hold.
   */
  LOCAL_PREVIEW_LEASE_INVALID: "LOCAL_PREVIEW_LEASE_INVALID",
  // --- Maker tokens -------------------------------------------------
  MAKER_TOKEN_NOT_FOUND: "MAKER_TOKEN_NOT_FOUND",
  MAKER_TOKEN_NOT_REVOKED: "MAKER_TOKEN_NOT_REVOKED",
  MAKER_TOKEN_NO_PRODUCT: "MAKER_TOKEN_NO_PRODUCT",
  MAKER_TOKEN_REVOKED: "MAKER_TOKEN_REVOKED",
  // --- Organizations / members / invites ----------------------------
  ORGANIZATION_NOT_FOUND: "ORGANIZATION_NOT_FOUND",
  ORG_HAS_ACTIVE_SUBSCRIPTIONS: "ORG_HAS_ACTIVE_SUBSCRIPTIONS",
  ORGANIZATION_HAS_PAID_SUBSCRIBERS: "ORGANIZATION_HAS_PAID_SUBSCRIBERS",
  BILLING_AUTHORITY_RECONCILIATION_REQUIRED: "BILLING_AUTHORITY_RECONCILIATION_REQUIRED",
  BUSINESS_HAS_PAID_SUBSCRIBERS: "BUSINESS_HAS_PAID_SUBSCRIBERS",
  // PR-H: returned with HTTP 409 from DELETE /builder/organizations/:orgId
  // (and the defense-in-depth Clerk-deletion guard) when the org still has
  // an outstanding bill — a FINALIZED/FAILED Invoice with a non-zero
  // `totalMicros` it owes. A user may not delete their account/org (incl.
  // via Clerk self-service) while a balance is owed; they must settle it
  // first. Distinct from the audit-chain guards (PRODUCT_DELETE_BLOCKED)
  // and from the Stripe-Connect-payout guard (STRIPE_BALANCE_OUTSTANDING,
  // which is money the BUILDER is owed by Stripe, not money they owe).
  ORG_HAS_OUTSTANDING_BALANCE: "ORG_HAS_OUTSTANDING_BALANCE",
  PERSONAL_ORG_NOT_DELETABLE: "PERSONAL_ORG_NOT_DELETABLE",
  /** A personal organization's fixed primary owner cannot be changed. */
  PERSONAL_OWNER_IMMUTABLE: "PERSONAL_OWNER_IMMUTABLE",
  /** Owner-exclusive authority cannot be delegated inside a personal organization. */
  PERSONAL_OWNER_AUTHORITY_NOT_DELEGABLE: "PERSONAL_OWNER_AUTHORITY_NOT_DELEGABLE",
  /** Personal organizations cannot add another owner. */
  PERSONAL_CO_OWNER_NOT_ALLOWED: "PERSONAL_CO_OWNER_NOT_ALLOWED",
  /** Removing or demoting the primary owner requires an ownership transfer. */
  PRIMARY_OWNER_TRANSFER_REQUIRED: "PRIMARY_OWNER_TRANSFER_REQUIRED",
  MEMBER_NOT_FOUND: "MEMBER_NOT_FOUND",
  INVITATION_NOT_FOUND: "INVITATION_NOT_FOUND",
  /** A pending, unexpired invitation already exists for this (organization,
   *  email). Revoke it or wait for it to expire before inviting again. */
  INVITATION_PENDING: "INVITATION_PENDING",
  ROLE_NOT_FOUND: "ROLE_NOT_FOUND",
  ROLE_KEY_CONFLICT: "ROLE_KEY_CONFLICT",
  ROLE_IN_USE: "ROLE_IN_USE",
  BUILT_IN_ROLE_NOT_DELETABLE: "BUILT_IN_ROLE_NOT_DELETABLE",
  /** The role's permission version changed after the editor opened. */
  ROLE_VERSION_CONFLICT: "ROLE_VERSION_CONFLICT",
  /** The owner role always holds every permission — it can never be edited,
   *  reduced, or deleted, on either the builder or subscriber plane. */
  OWNER_ROLE_IMMUTABLE: "OWNER_ROLE_IMMUTABLE",
  SUBSCRIBER_ROLE_IMMUTABLE: "SUBSCRIBER_ROLE_IMMUTABLE",
  /** Floor→rows: the seeded account-role rows (`account_admin` /
   *  `account_member`) replace the fixed bundles. They cannot be created,
   *  deleted, renamed, or referenced from assignments/defaultRoleKey — and
   *  until the enforcement cutover, not edited either. */
  ACCOUNT_ROLE_PROTECTED: "ACCOUNT_ROLE_PROTECTED",
  INVALID_PLATFORM_PERMISSION: "INVALID_PLATFORM_PERMISSION",
  INVALID_ROLE_KEY: "INVALID_ROLE_KEY",
  // --- Managed RBAC (Lane E, FAR-698) --------------------------------
  // Org-facing RBAC management APIs (/portal/.../me/rbac/*). All three
  // gates return before any RBAC state is read or written:
  //   - RBAC_NOT_ENABLED_BY_PRODUCT (400): the accepted spec's
  //     `product.rbac` is absent/false — the product never compiled the
  //     `permission` constraint, so org role config would be inert.
  // UNKNOWN_PERMISSION (400) rejects role permissions outside the derived
  // catalog (`routePermission` grammar; `"*"` is always allowed).
  RBAC_NOT_ENABLED_BY_PRODUCT: "RBAC_NOT_ENABLED_BY_PRODUCT",
  UNKNOWN_PERMISSION: "UNKNOWN_PERMISSION",
  // FAR-852 — a custom permission subject write collides with a reserved
  // subject: the kernel SDK vocabulary, the subscriber vocabulary, a platform
  // catalog subject, the business's own route-derived subjects, or reserved
  // syntax ("*" / anything containing ":").
  RESERVED_PERMISSION_SUBJECT: "RESERVED_PERMISSION_SUBJECT",
  // --- Customers ----------------------------------------------------
  CUSTOMER_NOT_FOUND: "CUSTOMER_NOT_FOUND",
  // --- Businesses / plans / pricing -----------------------------------
  PRODUCT_NOT_FOUND: "PRODUCT_NOT_FOUND",
  PRODUCT_DELETE_BLOCKED: "PRODUCT_DELETE_BLOCKED",
  PRODUCT_REPO_NOT_LINKED: "PRODUCT_REPO_NOT_LINKED",
  PRODUCT_SCOPE_MISMATCH: "PRODUCT_SCOPE_MISMATCH",
  YAML_PARSE_ERROR: "YAML_PARSE_ERROR",
  COMPILATION_NOT_FOUND: "COMPILATION_NOT_FOUND",
  PLAN_NOT_FOUND: "PLAN_NOT_FOUND",
  PLAN_HAS_ACTIVE_SUBSCRIPTIONS: "PLAN_HAS_ACTIVE_SUBSCRIPTIONS",
  PLAN_SLUG_CONFLICT: "PLAN_SLUG_CONFLICT",
  // Portal action needs an active plan pinned on the subscription first
  // (e.g. api-key creation while onboarding is incomplete).
  PLAN_REQUIRED: "PLAN_REQUIRED",
  PLAN_UPGRADE_REQUIRED: "PLAN_UPGRADE_REQUIRED",
  // Managed Stripe Price Integrity (E2): a checkout/free-activation carried an
  // `offerFingerprint` that no longer matches the target plan's current
  // billing fingerprint — the offer the subscriber consented to has changed
  // economically. Remedy: refetch /me/plan-offers and re-present the price.
  PLAN_OFFER_CHANGED: "PLAN_OFFER_CHANGED",
  // The selected immutable CompiledPlan is no longer purchasable because the
  // environment's contract moved on — a branch reapply mints new CompiledPlan
  // ids, so an SPA holding the retired id selects a plan that no longer exists
  // in this environment (or whose version/plan has been deactivated). Remedy:
  // reload the plan catalog and re-present the choice.
  //
  // This exists so a CLIENT can recognize the condition from the CODE rather
  // than by string-matching the human message. Message matching made the
  // recovery silently fragile — a copy edit would have turned the reload into
  // a raw error banner — and it pushed platform-authored prose through a URL
  // query parameter on the way back to the page.
  PLAN_SELECTION_STALE: "PLAN_SELECTION_STALE",
  // The selected plan exists and is active but is operator-only: it is not
  // offered for self-serve checkout. Distinct from PLAN_SELECTION_STALE —
  // reloading the catalog will not make it purchasable.
  PLAN_NOT_SELF_SERVE: "PLAN_NOT_SELF_SERVE",
  SLUG_CONFLICT: "SLUG_CONFLICT",
  SLUG_BLOCKED: "SLUG_BLOCKED",
  SLUG_OFFENSIVE: "SLUG_OFFENSIVE",
  SLUG_RESERVED: "SLUG_RESERVED",
  SLUG_IMPERSONATION: "SLUG_IMPERSONATION",
  SLUG_INVALID_FORMAT: "SLUG_INVALID_FORMAT",
  SLUG_VALIDATOR_NOT_READY: "SLUG_VALIDATOR_NOT_READY",
  PRICING_PREVIEW_FAILED: "PRICING_PREVIEW_FAILED",
  PRICING_REPLAY_FAILED: "PRICING_REPLAY_FAILED",
  RESERVATION_NOT_FOUND: "RESERVATION_NOT_FOUND",
  PROMO_CODE_NOT_FOUND: "PROMO_CODE_NOT_FOUND",
  PROMO_CODE_INVALID: "PROMO_CODE_INVALID",
  // --- Subscriptions / billing --------------------------------------
  BILLING_EVENT_NOT_FOUND: "BILLING_EVENT_NOT_FOUND",
  BILLING_NOT_CONFIGURED: "BILLING_NOT_CONFIGURED",
  // Their last period's invoice is unpaid after every retry, so this customer
  // cannot subscribe to this business again until it is paid.
  UNPAID_USAGE_INVOICE: "UNPAID_USAGE_INVOICE",
  SUBSCRIPTION_NOT_READY: "SUBSCRIPTION_NOT_READY",
  SUBSCRIPTION_FETCH_FAILED: "SUBSCRIPTION_FETCH_FAILED",
  // There is no paid, Stripe-managed subscription to end: the subscription is
  // on a `free`-kind plan (or has no Stripe customer behind it). Distinct from
  // INVALID_STATE, which means "refresh and retry" — this one never becomes
  // cancellable by retrying, so the portal hides the control entirely rather
  // than offering a button that can only fail. Mirrors
  // `PortalSubscriptionDto.cancellable`.
  SUBSCRIPTION_NOT_CANCELLABLE: "SUBSCRIPTION_NOT_CANCELLABLE",
  INVALID_STATE: "INVALID_STATE",
  // Edge-Lifecycle PR 4: surfaced when a caller tries to schedule a
  // PENDING SubscriptionTransition that collides with an existing
  // PENDING row on (subscriptionId, scheduledFor). Backed by the
  // partial unique index added in 20260525_subscription_transition_pending_unique.
  DUPLICATE_TRANSITION: "DUPLICATE_TRANSITION",
  // The target CompiledPlan has been archived since the client picked
  // it. Returned by subscription-actions/_loader.ts before the action
  // body runs. Clients should refresh the plan list and retry.
  ARCHIVED_TARGET: "ARCHIVED_TARGET",
  // Post-3bd2570: FREE subs have no Stripe Customer / Subscription, so
  // the change-plan path can't "upgrade" them — it would only update the
  // local DB row and silently no-op on the Stripe side. FREE → PAID must
  // go through POST /subscription/checkout-session, which creates a
  // fresh Stripe Customer + Subscription. Refusing the operation here is
  // the only barrier (lifecycle.ts has no route-level FREE-source check).
  FREE_TO_PAID_VIA_CHECKOUT_ONLY: "FREE_TO_PAID_VIA_CHECKOUT_ONLY",
  // The mirror of the above, for the DOWNGRADE direction: a live Stripe
  // subscription cannot be repinned IMMEDIATELY onto a provider-less (free)
  // plan — there is no provider saga for that shape, so the old subscription
  // would keep charging after Core granted the new plan. The move is an
  // end-of-period transition. Returned with HTTP 409; before L11 this code
  // had no `mapActionError` case and surfaced as a 500.
  PAID_TO_PROVIDERLESS_REQUIRES_PERIOD_END: "PAID_TO_PROVIDERLESS_REQUIRES_PERIOD_END",
  // --- Resource limits (Phase 1a-3) -------------------------------
  // Returned with HTTP 402 when a control-plane object-creation route
  // hits the plan's `resource_limits` ceiling (e.g. "free plan
  // allows 1 webhook; you have 1") or boolean gate (e.g. "enterprise
  // SSO is not on this plan"). Details include `{resource, limit,
  // current}` so the client can render the right upgrade prompt.
  RESOURCE_LIMIT_EXCEEDED: "RESOURCE_LIMIT_EXCEEDED",
  // Returned with HTTP 409 when resource-limit enforcement can't run
  // (e.g. subscription points at a deleted compiled plan).
  RESOURCE_LIMIT_CHECK_UNAVAILABLE: "RESOURCE_LIMIT_CHECK_UNAVAILABLE",
  // --- Stripe -------------------------------------------------------
  STRIPE_NOT_CONFIGURED: "STRIPE_NOT_CONFIGURED",
  // The BUILDER has not connected a Stripe account, so this product cannot
  // take payments at all. Already used by the publish gate
  // (`validateStripeConnected`, 402) and the tax-settings routes; the portal
  // checkout precondition now answers with it too, instead of claiming a plan
  // is "still being provisioned" — nothing is going to provision it until
  // someone connects Stripe, so "try again shortly" is never true here.
  STRIPE_NOT_CONNECTED: "STRIPE_NOT_CONNECTED",
  STRIPE_BALANCE_OUTSTANDING: "STRIPE_BALANCE_OUTSTANDING",
  // POST /builder/stripe/close (409): the Connect account cannot be closed
  // yet. `details.blockers` names every reason found — money-bearing
  // subscriptions, a non-zero Stripe balance, open disputes — so the
  // dashboard can explain all of them at once.
  STRIPE_ACCOUNT_CLOSE_BLOCKED: "STRIPE_ACCOUNT_CLOSE_BLOCKED",
  // A Stripe API call the route depended on failed (e.g. balance
  // retrieve or account delete during product disconnect). The human
  // `message` carries the upstream Stripe error text; the route blocks
  // the in-flight destructive operation rather than proceeding blind.
  STRIPE_OPERATION_FAILED: "STRIPE_OPERATION_FAILED",
  STRIPE_RESYNC_FAILED: "STRIPE_RESYNC_FAILED",
  CHECKOUT_SESSION_FAILED: "CHECKOUT_SESSION_FAILED",
  POLAR_PRODUCT_NOT_CONFIGURED: "POLAR_PRODUCT_NOT_CONFIGURED",
  // Wave B3: publish gate rejects builders whose Stripe Connect account
  // has not completed Stripe Tax enrollment (tax_settings.status !== "active").
  // Surfaced via POST /businesses/:id/publish; the builder must configure
  // tax jurisdictions / default tax codes through the management
  // /tax-settings endpoint before re-attempting publish. Activates only
  // after the platform owner toggles Stripe Tax on at
  // https://dashboard.stripe.com/settings/tax — until then the field is
  // not reachable on Connect accounts and the validator no-ops.
  BILLING_TAX_NOT_ENROLLED: "BILLING_TAX_NOT_ENROLLED",
  // --- Webhooks -----------------------------------------------------
  WEBHOOK_NOT_FOUND: "WEBHOOK_NOT_FOUND",
  WEBHOOK_DISPATCH_FAILED: "WEBHOOK_DISPATCH_FAILED",
  WEBHOOK_SECRET_NOT_CONFIGURED: "WEBHOOK_SECRET_NOT_CONFIGURED",
  INVALID_WEBHOOK_SIGNATURE: "INVALID_WEBHOOK_SIGNATURE",
  // HP-1: Polar webhook handler refuses requests when the express.json
  // verify hook didn't preserve the raw body buffer. Re-stringifying
  // already-parsed JSON does NOT reproduce the bytes that Polar's HMAC
  // was computed over, so we hard-fail rather than fall back unsafely
  // and silently accept un-verifiable payloads.
  MISSING_RAW_BODY: "MISSING_RAW_BODY",
  // SB-2: outbound delivery refused because the endpoint replied with
  // a 3xx redirect. We deliberately don't follow redirects to prevent
  // SSRF -- an attacker's endpoint could 302 to 169.254.169.254 and
  // bypass the runtime DNS check that runs before the initial fetch.
  WEBHOOK_REDIRECTED: "WEBHOOK_REDIRECTED",
  // A webhook create/update URL refused by the SSRF guard. ONE code and ONE
  // message for every refusal reason: telling "did not resolve" apart from
  // "resolves to a private address" (or echoing the address) would let a
  // caller map Core's internal network through the guard.
  WEBHOOK_URL_NOT_ALLOWED: "WEBHOOK_URL_NOT_ALLOWED",
  // Business-as-code (A5): contractual product state (plans / pricing /
  // gateway config / meters) is managed in the product's repo; core write
  // routes for it 409 once the product leaves its DRAFT creation window.
  // Body carries `repoFullName` + `manifestEntry` so callers can deep-link.
  MANAGED_BY_CODE: "MANAGED_BY_CODE",
  // --- GitHub / git provider ----------------------------------------
  GITHUB_CONNECTION_NOT_FOUND: "GITHUB_CONNECTION_NOT_FOUND",
  GITHUB_NOT_CONNECTED: "GITHUB_NOT_CONNECTED",
  GITHUB_SYNC_FAILED: "GITHUB_SYNC_FAILED",
  GITHUB_SYNC_UNAVAILABLE: "GITHUB_SYNC_UNAVAILABLE",
  GITHUB_TOKEN_FAILED: "GITHUB_TOKEN_FAILED",
  GIT_PROVIDER_NOT_CONFIGURED: "GIT_PROVIDER_NOT_CONFIGURED",
  // --- Environments / deployments / branches ------------------------
  ENVIRONMENT_NOT_FOUND: "ENVIRONMENT_NOT_FOUND",
  // Returned with HTTP 502 from DELETE environment when one or more
  // teardown steps (preview branch, R2 docs, runtime state) fail. The
  // env record is left intact so the caller can safely retry deletion;
  // `details.failures` lists the steps that did not complete.
  ENVIRONMENT_CLEANUP_FAILED: "ENVIRONMENT_CLEANUP_FAILED",
  DEPLOYMENT_RUN_NOT_FOUND: "DEPLOYMENT_RUN_NOT_FOUND",
  BRANCH_NO_MATCHING_ENV: "BRANCH_NO_MATCHING_ENV",
  APPLY_SPEC_FAILED: "APPLY_SPEC_FAILED",
  BOOTSTRAP_FAILED: "BOOTSTRAP_FAILED",
  JOB_ALREADY_RUNNING: "JOB_ALREADY_RUNNING",
  // --- Logos --------------------------------------------------------
  LOGO_DELETE_FAILED: "LOGO_DELETE_FAILED",
  LOGO_UPLOAD_FAILED: "LOGO_UPLOAD_FAILED",
  INVALID_LOGO_FORMAT: "INVALID_LOGO_FORMAT",
  // --- Evolution control plane (FAR-714, governed ChangeSets) --------
  // CHANGE_SET_STALE (409): the ChangeSet's optimistic-concurrency guard
  //   (a GovernedResourceVersion expectedVersion) no longer matches the
  //   live resource — it was mutated since the proposer read it. Re-preview.
  // SIMULATION_STALE (409): apply refused because the attached simulation's
  //   inputsFingerprint no longer matches current inputs — re-preview so the
  //   approver reviews the real impact.
  // SELF_APPROVAL_FORBIDDEN (403): the approver is the proposer and the
  //   requirement is distinctFromProposer.
  // HUMAN_APPROVAL_REQUIRED (403): a non-human principal (api key / persona)
  //   tried to satisfy a humanApproverRequired gate.
  // GOVERNED_BY_CHANGE_SET (409): a direct write was refused because the
  //   resource is governed — it must be mutated through a ChangeSet.
  CHANGE_SET_STALE: "CHANGE_SET_STALE",
  SIMULATION_STALE: "SIMULATION_STALE",
  // Backend create can have externally visible connector state before a
  // handoff/rollback failure. Reconcile current state before repeating.
  BACKEND_PROVISIONING_OUTCOME_UNKNOWN: "BACKEND_PROVISIONING_OUTCOME_UNKNOWN",
  SELF_APPROVAL_FORBIDDEN: "SELF_APPROVAL_FORBIDDEN",
  HUMAN_APPROVAL_REQUIRED: "HUMAN_APPROVAL_REQUIRED",
  GOVERNED_BY_CHANGE_SET: "GOVERNED_BY_CHANGE_SET"
};
var RUNTIME_ERROR_CODE_TO_ERROR_CODE = {
  // Credential / token presentation faults → UNAUTHORIZED (401).
  missing_token: ERROR_CODES.UNAUTHORIZED,
  invalid_token: ERROR_CODES.UNAUTHORIZED,
  // UA-6 — fail-closed signed-context requirement: an unverifiable
  // X-Fs-Context claim is an authorization failure.
  context_unverified: ERROR_CODES.UNAUTHORIZED,
  // Signature / key faults → UNAUTHORIZED (401, fail-closed verification).
  missing_signature: ERROR_CODES.UNAUTHORIZED,
  malformed_signature: ERROR_CODES.UNAUTHORIZED,
  unknown_key_id: ERROR_CODES.UNAUTHORIZED,
  bad_signature: ERROR_CODES.UNAUTHORIZED,
  expired_signature: ERROR_CODES.UNAUTHORIZED,
  // Replay / freshness faults → UNAUTHORIZED (401).
  clock_skew: ERROR_CODES.UNAUTHORIZED,
  replayed_nonce: ERROR_CODES.UNAUTHORIZED,
  // Request/route binding faults → UNAUTHORIZED (401, fail-closed).
  body_hash_mismatch: ERROR_CODES.UNAUTHORIZED,
  route_mismatch: ERROR_CODES.UNAUTHORIZED,
  environment_mismatch: ERROR_CODES.UNAUTHORIZED,
  environment_unknown: ERROR_CODES.UNAUTHORIZED,
  // JWKS fetch unavailable — a dependency fault, but the backend still
  // fail-closes the request as 401 (statusForCode), so the canonical code is
  // SERVICE_UNAVAILABLE to preserve the "dependency down" semantic for callers.
  jwks_unavailable: ERROR_CODES.SERVICE_UNAVAILABLE,
  // The single non-401 (413) — oversized request body.
  body_too_large: ERROR_CODES.VALIDATION_ERROR,
  // Consumer-principal wave — route subject-requirement faults are authorization
  // failures (403): the caller authenticated but the principal's subject kind is
  // not permitted on this route.
  member_subject_required: ERROR_CODES.FORBIDDEN,
  service_subject_required: ERROR_CODES.FORBIDDEN,
  // A visible route whose surface set excludes the caller (403):
  // authenticated, but using the wrong surface.
  surface_not_allowed: ERROR_CODES.FORBIDDEN
};
var RUNTIME_ERROR_CODE_VALUES = Object.values(RUNTIME_ERROR_CODES);
function paidSubscriberDeletionMessage(code) {
  if (code === ERROR_CODES.BUSINESS_HAS_PAID_SUBSCRIBERS) {
    return "Cancel or migrate paid subscriptions and resolve remaining purchased or promotional credit, including credit held by archived customers, before deleting this business.";
  }
  if (code === ERROR_CODES.ORGANIZATION_HAS_PAID_SUBSCRIBERS) {
    return "Cancel or migrate the paid subscribers of every business in this organization before deleting it.";
  }
  return void 0;
}

// ../contracts/dist/request-id.js
var REQUEST_ID_HEADER = "x-request-id";
var MAX_REQUEST_ID_LENGTH = 128;
var REQUEST_ID_PATTERN = /^[A-Za-z0-9._:-]+$/;
function isValidRequestId(value) {
  return typeof value === "string" && value.length > 0 && value.length <= MAX_REQUEST_ID_LENGTH && REQUEST_ID_PATTERN.test(value);
}
function adoptableRequestId(value) {
  return isValidRequestId(value) ? value : null;
}

// src/errors.ts
var FartherShoreError = class extends Error {
  constructor(message, status, extra) {
    super(
      paidSubscriberDeletionMessage(extra?.code) ?? message,
      extra?.cause === void 0 ? void 0 : { cause: extra.cause }
    );
    this.status = status;
    this.name = "FartherShoreError";
    this.code = extra?.code;
    this.details = extra?.details;
    this.param = extra?.param;
    this.retryable = extra?.retryable;
    this.retryDisposition = extra?.retryDisposition;
    this.outcomeUnknown = extra?.outcomeUnknown;
    this.requestId = adoptableRequestId(extra?.requestId) ?? adoptableRequestId(extra?.headers?.get?.(REQUEST_ID_HEADER)) ?? void 0;
    if (extra?.headers !== void 0)
      Object.defineProperty(this, "headers", {
        value: extra.headers,
        enumerable: false
      });
  }
  status;
  code;
  /** As the server sent it: an object, a validator's issue array, … */
  details;
  /** Offending field/param, when known. */
  param;
  /** Authoritative server retry verdict, when the response supplied one. */
  retryable;
  /** Required recovery protocol for the failed mutation, when supplied. */
  retryDisposition;
  /**
   * True when a write was sent but no authoritative answer proves whether it
   * ran (a 5xx or a lost response). Read current state before repeating it;
   * the client never repeats such a write on its own.
   */
  outcomeUnknown;
  /**
   * The id the server logged the failed request under — quote it when
   * reporting the failure. From the error envelope, else a valid
   * `x-request-id` response header; absent when no answer arrived.
   */
  requestId;
  /** Plain data (no `cause`, no stack) — safe to serialize and log. */
  toJSON() {
    const json = {
      name: this.name,
      message: this.message
    };
    if (this.status !== void 0) json.status = this.status;
    if (this.code !== void 0) json.code = this.code;
    if (this.details !== void 0) json.details = this.details;
    if (this.param !== void 0) json.param = this.param;
    if (this.retryable !== void 0) json.retryable = this.retryable;
    if (this.retryDisposition !== void 0)
      json.retryDisposition = this.retryDisposition;
    if (this.outcomeUnknown !== void 0)
      json.outcomeUnknown = this.outcomeUnknown;
    if (this.requestId !== void 0) json.requestId = this.requestId;
    return json;
  }
};
var FartherShoreTransportError = class extends FartherShoreError {
  constructor(message, cause, extra = { code: "NETWORK_ERROR", retryable: false }) {
    super(message, 0, {
      code: extra.code,
      retryable: extra.retryable,
      cause,
      ...extra.outcomeUnknown ? {
        outcomeUnknown: true,
        retryDisposition: "reconcile_before_repeat"
      } : {}
    });
    this.name = "FartherShoreTransportError";
  }
};
var ANALYTICS_CODES = {
  allowed_only: true,
  customers_partially_identified: true,
  unknown_metric: true,
  unknown_dimension: true,
  unknown_meter: true,
  unknown_environment: true,
  unknown_release: true,
  range_too_large: true,
  too_many_groups: true,
  query_limit_exceeded: true,
  budget_exceeded: true,
  forbidden_field: true,
  forbidden_permission: true,
  not_yet_complete: true,
  unsupported_query: true,
  analytics_unavailable: true,
  unknown_step: true,
  mixed_step_sources: true
};
function isAnalyticsErrorCode(code) {
  return typeof code === "string" && Object.hasOwn(ANALYTICS_CODES, code);
}
function isAnalyticsErrorDetails(details) {
  if (typeof details !== "object" || details === null || Array.isArray(details))
    return false;
  const fields = details;
  return Array.isArray(fields.did_you_mean) && fields.did_you_mean.every((value) => typeof value === "string") && Array.isArray(fields.valid_values) && fields.valid_values.every((value) => typeof value === "string") && typeof fields.hint === "string" && /^(?:$|farthershore analytics (catalog|query|explain|overview|funnel|cohorts)(?:\s.*)?)$/.test(
    fields.hint
  );
}
var AnalyticsQueryError = class extends FartherShoreError {
  didYouMean;
  validValues;
  hint;
  constructor(message, status, extra) {
    super(message, status, extra);
    this.name = "AnalyticsQueryError";
    this.didYouMean = extra.details.did_you_mean;
    this.validValues = extra.details.valid_values;
    this.hint = extra.details.hint;
  }
  toJSON() {
    return {
      ...super.toJSON(),
      didYouMean: this.didYouMean,
      validValues: this.validValues,
      hint: this.hint
    };
  }
};

// src/operations/define.ts
function operation(entry) {
  return { ...entry, preview: false };
}
function previewOperation(entry) {
  return { ...entry, preview: true };
}
function seg(value) {
  if (typeof value !== "string" || value === "" || value === "." || value === "..")
    throw new FartherShoreError(
      'A path parameter must be a non-empty string other than "." or "..".',
      400,
      { code: "INVALID_INPUT" }
    );
  return encodeURIComponent(value);
}
function withQuery(path2, params) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string") {
      if (value) query.set(key, value);
    } else if (value !== void 0) {
      for (const entry of value) {
        if (entry) query.append(key, entry);
      }
    }
  }
  const queryString2 = query.toString();
  return queryString2 ? `${path2}?${queryString2}` : path2;
}
function num(value) {
  return value === void 0 ? void 0 : String(value);
}
function listQueryParams(query) {
  return {
    filter: query?.filters.map(({ field, value }) => `${field}=${value}`),
    sort: query?.sort ? `${query.sort.field}:${query.sort.direction}` : void 0,
    q: query?.q
  };
}
function readOnly(ctx) {
  return { ...ctx.options, readOnly: true };
}
function send(ctx, method, path2, body, options = ctx.options) {
  return ctx.transport.request(method, path2, body, options);
}

// src/operations/activity.ts
var activityOperations = {
  "activity.list": operation({
    op: "activity.list",
    run: (ctx, { businessId, query = {} }) => send(
      ctx,
      "GET",
      withQuery(
        `/businesses/${seg(businessId)}/activity`,
        Object.fromEntries(
          Object.entries(query).filter(([, value]) => value !== void 0).map(([key, value]) => [
            key,
            typeof value === "object" ? JSON.stringify(value) : String(value)
          ])
        )
      ),
      void 0,
      readOnly(ctx)
    )
  }),
  "activity.retrieve": operation({
    op: "activity.retrieve",
    run: (ctx, input) => send(
      ctx,
      "GET",
      withQuery(
        `/businesses/${seg(input.businessId)}/activity/${seg(input.activityId)}`,
        {
          diff: input.diff === void 0 ? void 0 : String(input.diff),
          environment: input.environment
        }
      ),
      void 0,
      readOnly(ctx)
    )
  }),
  "activity.trace": operation({
    op: "activity.trace",
    run: (ctx, input) => send(
      ctx,
      "GET",
      withQuery(
        `/businesses/${seg(input.businessId)}/activity/${seg(input.activityId)}/trace`,
        { environment: input.environment }
      ),
      void 0,
      readOnly(ctx)
    )
  })
};

// src/operations/analytics-query.ts
var analyticsQueryOperations = {
  "analytics.requests": operation({
    op: "analytics.requests",
    run: (ctx, { businessId, query }) => send(
      ctx,
      "POST",
      `/businesses/${seg(businessId)}/analytics/queries`,
      query,
      readOnly(ctx)
    )
  }),
  "analytics.funnel": operation({
    op: "analytics.funnel",
    run: (ctx, { businessId, query }) => send(
      ctx,
      "POST",
      `/businesses/${seg(businessId)}/analytics/funnels`,
      query,
      readOnly(ctx)
    )
  }),
  "analytics.cohorts": operation({
    op: "analytics.cohorts",
    run: (ctx, { businessId, query }) => send(
      ctx,
      "POST",
      `/businesses/${seg(businessId)}/analytics/cohorts`,
      query,
      readOnly(ctx)
    )
  }),
  "analytics.query": operation({
    op: "analytics.query",
    run: (ctx, { businessId, query }) => send(
      ctx,
      "POST",
      `/businesses/${seg(businessId)}/analytics/queries`,
      query,
      readOnly(ctx)
    )
  })
};

// src/operations/agents.ts
var agents = (businessId) => `/businesses/${seg(businessId)}/agents`;
var bulletin = (businessId) => `/businesses/${seg(businessId)}/bulletin`;
var configure = (op, enabled) => operation({
  op,
  run: (ctx, { businessId, role, config }) => send(
    ctx,
    "PUT",
    `${agents(businessId)}/${seg(role)}`,
    config === void 0 ? { enabled } : { enabled, config }
  )
});
var setStatus = (op, status) => operation({
  op,
  run: (ctx, { businessId, postId }) => send(ctx, "PATCH", `${bulletin(businessId)}/${seg(postId)}`, { status })
});
var agentOperations = {
  "agents.list": operation({
    op: "agents.list",
    run: (ctx, { businessId }) => send(ctx, "GET", agents(businessId))
  }),
  "agents.status": operation({
    op: "agents.status",
    run: (ctx, { businessId, role }) => send(ctx, "GET", `${agents(businessId)}/${seg(role)}`)
  }),
  "agents.runs.show": operation({
    op: "agents.runs.show",
    run: (ctx, { businessId, role, runId }) => send(ctx, "GET", `${agents(businessId)}/${seg(role)}/runs/${seg(runId)}`)
  }),
  "agents.enable": configure("agents.enable", true),
  "agents.disable": configure("agents.disable", false),
  "bulletin.list": operation({
    op: "bulletin.list",
    run: (ctx, { businessId, kind, status, cursor, limit }) => send(
      ctx,
      "GET",
      withQuery(bulletin(businessId), {
        kind,
        status,
        cursor,
        limit: num(limit)
      })
    )
  }),
  "bulletin.read": operation({
    op: "bulletin.read",
    run: (ctx, { businessId, postId }) => send(ctx, "GET", `${bulletin(businessId)}/${seg(postId)}`)
  }),
  "bulletin.ack": setStatus("bulletin.ack", "acknowledged"),
  "bulletin.resolve": setStatus("bulletin.resolve", "resolved")
};

// src/operations/analytics-catalog.ts
function path(input, suffix = "") {
  return withQuery(
    `/businesses/${seg(input.businessId)}/analytics/catalog${suffix}`,
    {
      search: input.search,
      include_retired: input.includeRetired === void 0 ? void 0 : String(input.includeRetired),
      as_of_release: input.asOfRelease,
      as_of: input.asOf
    }
  );
}
var analyticsCatalogOperations = {
  "analytics.catalog": operation({
    op: "analytics.catalog",
    run: (ctx, input) => send(ctx, "GET", path(input), void 0, readOnly(ctx))
  }),
  "analytics.catalogEntry": operation({
    op: "analytics.catalog",
    summary: "Describe one analytics catalog entry",
    run: (ctx, input) => send(
      ctx,
      "GET",
      path(input, `/${seg(input.kind)}/${seg(input.name)}`),
      void 0,
      readOnly(ctx)
    )
  })
};

// src/operations/analytics.ts
var retentionPath = (businessId, table) => `/businesses/${seg(businessId)}/analytics/retention${table === void 0 ? "" : `/${seg(table)}`}`;
var analyticsOperations = {
  "analytics.retention.read": operation({
    op: "analytics.retention.read",
    run: (ctx, { businessId }) => send(ctx, "GET", retentionPath(businessId), void 0, readOnly(ctx))
  }),
  "analytics.retention.update": operation({
    op: "analytics.retention.update",
    run: (ctx, { businessId, table, retention }) => send(ctx, "PUT", retentionPath(businessId, table), { retention })
  }),
  "analytics.retention.reset": operation({
    op: "analytics.retention.update",
    run: (ctx, { businessId, table }) => send(ctx, "DELETE", retentionPath(businessId, table))
  })
};

// src/operations/audit-notifications.ts
var orgAudit = (organizationId) => `/builder/organizations/${seg(organizationId)}`;
var businessAudit = (organizationId, businessId) => `${orgAudit(organizationId)}/businesses/${seg(businessId)}`;
var filters = (input) => ({
  action: input.action,
  actorUserId: input.actorUserId,
  decision: input.decision,
  from: input.from,
  to: input.to,
  ..."cursor" in input ? { cursor: input.cursor } : {},
  limit: num(input.limit)
});
var auditNotificationOperations = {
  "auditLogs.read": operation({
    op: "audit_log.read",
    run: (ctx, input) => send(
      ctx,
      "GET",
      withQuery(
        `${orgAudit(input.organizationId)}/audit-logs`,
        filters(input)
      )
    )
  }),
  "auditLogs.business.read": operation({
    op: "audit_log.business.read",
    run: (ctx, input) => send(
      ctx,
      "GET",
      withQuery(
        `${businessAudit(input.organizationId, input.businessId)}/audit-logs`,
        filters(input)
      )
    )
  }),
  // CSV exports: the answer is text.
  "auditLogs.export": operation({
    op: "audit_log.export",
    run: (ctx, input) => ctx.transport.requestText(
      "GET",
      withQuery(
        `${orgAudit(input.organizationId)}/audit-logs/export.csv`,
        filters(input)
      ),
      ctx.options
    )
  }),
  "auditLogs.business.export": operation({
    op: "audit_log.business.export",
    run: (ctx, input) => ctx.transport.requestText(
      "GET",
      withQuery(
        `${businessAudit(input.organizationId, input.businessId)}/audit-logs/export.csv`,
        filters(input)
      ),
      ctx.options
    )
  }),
  "notifications.preferences.read": operation({
    op: "notification.preferences.read",
    run: (ctx, { businessId }) => send(
      ctx,
      "GET",
      `/businesses/${seg(businessId)}/notification-preferences`
    )
  }),
  "notifications.preferences.update": operation({
    op: "notification.preferences.update",
    run: (ctx, { businessId, ...patch }) => send(
      ctx,
      "PATCH",
      `/businesses/${seg(businessId)}/notification-preferences`,
      patch
    )
  })
};

// src/operations/auth.ts
var authOperations = {
  "account.erasure.read": operation({
    op: "account_erasure.read",
    run: (ctx) => send(ctx, "GET", "/agent/v1/account-erasure")
  }),
  "personalData.export": operation({
    op: "personal_data.export",
    run: (ctx) => send(ctx, "GET", "/agent/v1/personal-data/export")
  }),
  "platform.legal.read": operation({
    op: "platform_legal.read",
    run: (ctx) => send(
      ctx,
      "GET",
      "/agent/v1/platform-legal"
    )
  }),
  "auth.context.read": operation({
    op: "auth.context.read",
    async run(ctx) {
      const kind = ctx.transport.credentialKind;
      if (kind === "access_token" || kind === "sign_in") {
        const who2 = await send(ctx, "GET", "/agent/v1/whoami");
        if (who2.credentialType === "oauth")
          return { kind: "oauth_user", ...who2 };
        return { kind: "maker", ...who2 };
      }
      const who = await send(
        ctx,
        "POST",
        "/builder/context/bootstrap",
        void 0,
        readOnly(ctx)
      );
      return { kind: "builder", ...who };
    }
  }),
  "auth.context.issue": operation({
    op: "auth.context.issue",
    async run(ctx, { businessId, ...data }) {
      const res = await send(
        ctx,
        "POST",
        `/agent/v1/businesses/${seg(businessId)}/auth/context-token`,
        { ...data, actorType: "user" }
      );
      return res.data;
    }
  }),
  "auth.listOrganizations": operation({
    op: null,
    summary: "List the organizations a user login can act in",
    sideEffect: "read",
    run: (ctx) => ctx.transport.listOrganizations({
      signal: ctx.options.signal,
      ...ctx.options.retry === "none" ? { retry: "none" } : {}
    })
  }),
  "auth.selectedOrganization": operation({
    op: null,
    summary: "The organization this credential acts in",
    sideEffect: "read",
    run: (ctx) => ctx.transport.selectedOrganizationId({
      signal: ctx.options.signal,
      ...ctx.options.retry === "none" ? { retry: "none" } : {}
    })
  })
};

// src/operations/backends.ts
var backends = (businessId) => `/businesses/${seg(businessId)}/backends`;
var secretKeys = (businessId) => `/businesses/${seg(businessId)}/secret-keys`;
var backendOperations = {
  "backends.read": operation({
    op: "backend.read",
    run: (ctx, { businessId, environmentId, limit, offset }) => send(
      ctx,
      "GET",
      withQuery(backends(businessId), {
        environmentId,
        limit: num(limit),
        offset: num(offset)
      })
    )
  }),
  "backends.create": previewOperation({
    op: "backend.create",
    run: (ctx, { businessId, ...data }) => send(ctx, "POST", backends(businessId), data)
  }),
  "backends.bind": previewOperation({
    op: "backend.bind",
    run: (ctx, { businessId, backend, ...data }) => send(ctx, "PATCH", `${backends(businessId)}/${seg(backend)}`, data)
  }),
  "backends.delete": operation({
    op: "backend.delete",
    run: (ctx, { businessId, backendId }) => send(ctx, "DELETE", `${backends(businessId)}/${seg(backendId)}`)
  }),
  "secretKeys.read": operation({
    op: "secret_key.read",
    run: (ctx, { businessId, environmentId, limit, offset }) => send(
      ctx,
      "GET",
      withQuery(secretKeys(businessId), {
        environmentId,
        limit: num(limit),
        offset: num(offset)
      })
    )
  }),
  "secretKeys.mint": operation({
    op: "secret_key.mint",
    run: (ctx, { businessId, ...data }) => send(ctx, "POST", secretKeys(businessId), data)
  }),
  "secretKeys.rotate": operation({
    op: "secret_key.rotate",
    run: (ctx, { businessId, tokenId }) => send(ctx, "POST", `${secretKeys(businessId)}/${seg(tokenId)}/rotate`)
  }),
  "secretKeys.revoke": operation({
    op: "secret_key.revoke",
    run: (ctx, { businessId, tokenId }) => send(ctx, "DELETE", `${secretKeys(businessId)}/${seg(tokenId)}`)
  })
};

// src/operations/billing.ts
var billingOperations = {
  // The organization's connections, for a person's sign-in (CLI login setup
  // and the connect commands). Read-only: connecting stays in the browser.
  "gitConnections.read": operation({
    op: "git_connection.read",
    run: (ctx) => send(
      ctx,
      "GET",
      "/agent/v1/organization/github/status"
    )
  }),
  "billing.stripe.readOrganization": operation({
    op: "stripe_connection.read",
    run: (ctx) => send(
      ctx,
      "GET",
      "/agent/v1/organization/stripe/status"
    )
  }),
  "billing.stripe.read": operation({
    op: "stripe_connection.read",
    run: (ctx, { businessId }) => send(
      ctx,
      "GET",
      `/businesses/${seg(businessId)}/stripe/status`
    )
  }),
  "billing.taxSettings.read": operation({
    op: "tax_settings.read",
    run: (ctx, { businessId }) => send(
      ctx,
      "GET",
      `/agent/v1/businesses/${seg(businessId)}/tax-settings`
    )
  }),
  "billing.taxSettings.update": operation({
    op: "tax_settings.update",
    run: (ctx, { businessId, body }) => send(
      ctx,
      "POST",
      `/agent/v1/businesses/${seg(businessId)}/tax-settings`,
      body
    )
  })
};

// src/operations/businesses.ts
var business = (businessId) => `/businesses/${seg(businessId)}`;
var patchBusiness = (op) => operation({
  op,
  run: (ctx, { businessId, env, body }) => send(ctx, "PATCH", withQuery(business(businessId), { env }), body)
});
var setDocs = (op, docsEnabled) => operation({
  op,
  run: (ctx, { businessId, env }) => send(ctx, "PATCH", withQuery(business(businessId), { env }), {
    docsEnabled
  })
});
var BUSINESS_PAGE_MAX = 50;
var businessOperations = {
  "businesses.list": operation({
    op: "business.list",
    maxPageSize: BUSINESS_PAGE_MAX,
    run: (ctx, input) => send(
      ctx,
      "GET",
      withQuery("/businesses", {
        limit: num(
          input?.limit === void 0 ? void 0 : Math.min(input.limit, BUSINESS_PAGE_MAX)
        ),
        offset: num(input?.offset),
        ...listQueryParams(input?.query)
      })
    )
  }),
  "businesses.read": operation({
    op: "business.read",
    run: (ctx, { businessId, env }) => send(ctx, "GET", withQuery(business(businessId), { env }))
  }),
  "businesses.create": operation({
    op: "business.create",
    run: (ctx, data) => send(ctx, "POST", "/businesses", data)
  }),
  "businesses.routes.read": operation({
    op: "business.routes.read",
    run: (ctx, { businessId, env }) => send(ctx, "GET", withQuery(`${business(businessId)}/routes`, { env }))
  }),
  "businesses.contract.read": operation({
    op: "business.contract.read",
    run: (ctx, { businessId, env }) => send(ctx, "GET", withQuery(`${business(businessId)}/contract`, { env }))
  }),
  // Core authorizes `GET /businesses/:id/config` as `rbac.read`.
  "businesses.config.read": operation({
    op: "rbac.read",
    summary: "Show a business's accepted configuration as JSON",
    run: (ctx, { businessId, env }) => send(
      ctx,
      "GET",
      withQuery(`${business(businessId)}/config`, { format: "json", env })
    )
  }),
  "businesses.configAttempts.read": operation({
    op: "business.config_attempts.read",
    run: (ctx, { businessId }) => send(ctx, "GET", `${business(businessId)}/config-attempts`)
  }),
  "businesses.subdomainAvailability.read": operation({
    op: "business.subdomain_availability.read",
    run: (ctx, { subdomain }) => send(
      ctx,
      "GET",
      withQuery("/agent/v1/businesses/subdomain-availability", {
        subdomain
      })
    )
  }),
  // The lifecycle/release/deployment read: recent deployment runs plus the
  // business's status, latest release, and derived `live`.
  "businesses.status": operation({
    op: "business.status",
    run: (ctx, { businessId, env }) => send(
      ctx,
      "GET",
      withQuery(`${business(businessId)}/deployments`, { env })
    )
  }),
  "businesses.publish": previewOperation({
    op: "business.publish",
    run: (ctx, { businessId, ...body }) => send(
      ctx,
      "POST",
      `${business(businessId)}/publish`,
      Object.keys(body).length > 0 ? body : void 0
    )
  }),
  "businesses.release": previewOperation({
    op: "business.release",
    run: (ctx, { businessId, ...body }) => send(
      ctx,
      "POST",
      `${business(businessId)}/release`,
      Object.keys(body).length > 0 ? body : void 0
    )
  }),
  // A retry may append another diagnostic compilation record; it never
  // applies or publishes the contract.
  "businesses.compile": operation({
    op: "business.compile",
    run: (ctx, { businessId, ir, env }) => send(
      ctx,
      "POST",
      `${business(businessId)}/manifest/compile`,
      { ir, ...env ? { env } : {} },
      readOnly(ctx)
    )
  }),
  // Check docs files (`docs/_index.yaml` + MDX pages) the way the PR check
  // does, without publishing anything. Read-only, so it retries like a read.
  // `issues` lists errors first; notes after them carry a `severity`.
  "businesses.docs.validate": operation({
    op: "business.docs.validate",
    run: (ctx, { businessId, env, files }) => send(
      ctx,
      "POST",
      withQuery(`${business(businessId)}/docs/validate`, { env }),
      { files },
      readOnly(ctx)
    )
  }),
  "businesses.brand.update": patchBusiness("brand.update"),
  "businesses.brand.uploadAsset": operation({
    op: "brand.update",
    summary: "Upload a business icon or logo image",
    run: (ctx, { businessId, kind, body, contentType }) => ctx.transport.requestRaw(
      "PUT",
      `${business(businessId)}/${seg(kind)}`,
      body,
      contentType,
      ctx.options
    )
  }),
  "businesses.brand.deleteAsset": operation({
    op: "brand.update",
    summary: "Remove a business icon or logo image",
    run: (ctx, { businessId, kind }) => send(ctx, "DELETE", `${business(businessId)}/${seg(kind)}`)
  }),
  "businesses.previewEnv.set": patchBusiness("business.preview_env.set"),
  "businesses.releaseTag.set": patchBusiness("business.release_tag.set"),
  "businesses.docs.enable": setDocs("business.docs.enable", true),
  "businesses.docs.disable": setDocs("business.docs.disable", false),
  "businesses.cors.update": patchBusiness("business.cors.update"),
  "businesses.rbac.read": operation({
    op: "rbac.read",
    run: (ctx, { businessId }) => send(ctx, "GET", business(businessId))
  }),
  "businesses.rbac.enable": operation({
    op: "rbac.enable",
    run: (ctx, { businessId }) => send(ctx, "PUT", `${business(businessId)}/rbac`, { rbacEnabled: true })
  }),
  "businesses.rbac.disable": operation({
    op: "rbac.disable",
    run: (ctx, { businessId }) => send(ctx, "PUT", `${business(businessId)}/rbac`, {
      rbacEnabled: false
    })
  }),
  "businesses.rbac.subjects.read": operation({
    op: "rbac.subjects.read",
    run: (ctx, { businessId }) => send(ctx, "GET", `${business(businessId)}/rbac/subjects`)
  })
};

// src/operations/change-sets.ts
var changeSets = (businessId, subscriberId) => `/businesses/${seg(businessId)}/consumers/${seg(subscriberId)}/change-sets`;
var listTimeline = (ctx, { businessId, env }) => send(
  ctx,
  "GET",
  withQuery(`/businesses/${seg(businessId)}/apply-timeline`, { env })
);
function selectTimelineEntry(entries, selector) {
  return entries.find((entry) => entry.id === selector) ?? entries.find((entry) => entry.releaseTag === selector) ?? entries.find(
    (entry) => entry.prNumber !== null && String(entry.prNumber) === selector
  ) ?? entries.find((entry) => entry.branch === selector) ?? entries.find((entry) => entry.commitSha.startsWith(selector));
}
var changeSetOperations = {
  "changeSets.timeline.list": operation({
    op: "apply_timeline.list",
    run: listTimeline
  }),
  "changeSets.timeline.read": operation({
    op: "apply_timeline.read",
    run: async (ctx, { businessId, env, selector }) => {
      const { data } = await listTimeline(ctx, { businessId, env });
      const entry = selectTimelineEntry(data, selector);
      if (!entry) {
        throw new FartherShoreError(
          `Apply timeline entry ${selector} was not found.`,
          404,
          { code: "APPLY_TIMELINE_ENTRY_NOT_FOUND", retryable: false }
        );
      }
      return entry;
    }
  }),
  "changeSets.propose": previewOperation({
    op: "change_set.propose",
    run: (ctx, { businessId, subscriberId, env, ...body }) => send(
      ctx,
      "POST",
      withQuery(changeSets(businessId, subscriberId), { env }),
      body
    )
  }),
  // Stores a simulation: a write, never repeated after a lost response.
  "changeSets.preview": operation({
    op: "change_set.preview",
    run: (ctx, { businessId, subscriberId, changeSetId, env }) => send(
      ctx,
      "POST",
      withQuery(
        `${changeSets(businessId, subscriberId)}/${seg(changeSetId)}/preview`,
        { env }
      )
    )
  }),
  "changeSets.proposalList": operation({
    op: "change_set.proposal_list",
    run: (ctx, { businessId, subscriberId, env, status, cursor, limit }) => send(
      ctx,
      "GET",
      withQuery(changeSets(businessId, subscriberId), {
        env,
        status,
        cursor,
        limit: num(limit)
      })
    )
  }),
  "changeSets.proposalRead": operation({
    op: "change_set.proposal_read",
    run: (ctx, { businessId, subscriberId, changeSetId, env }) => send(
      ctx,
      "GET",
      withQuery(
        `${changeSets(businessId, subscriberId)}/${seg(changeSetId)}`,
        { env }
      )
    )
  })
};

// src/operations/consumers.ts
var consumer = (businessId, subscriberId) => `/businesses/${seg(businessId)}/consumers/${seg(subscriberId)}`;
var rbacRoles = (businessId, subscriberId) => `${consumer(businessId, subscriberId)}/rbac/roles`;
var setRbac = (op, enabled) => operation({
  op,
  run: (ctx, { businessId, subscriberId, ...rest }) => send(ctx, "PUT", `${consumer(businessId, subscriberId)}/rbac`, {
    enabled,
    ...rest
  })
});
var consumerOperations = {
  "consumers.data.export": operation({
    op: "consumer.data.export",
    run: (ctx, { businessId, subscriberId }) => send(ctx, "GET", `${consumer(businessId, subscriberId)}/data-export`)
  }),
  // Status of a customer's erasure request for this business, or null when
  // none exists. Starting an erasure is done by a person in the dashboard.
  "consumers.data.erasure.read": operation({
    op: "consumer.data.erasure.read",
    run: (ctx, { businessId, subscriberId }) => send(ctx, "GET", `${consumer(businessId, subscriberId)}/data-erasure`)
  }),
  "consumers.read": operation({
    op: "consumer.read",
    run: (ctx, { businessId, env }) => send(
      ctx,
      "GET",
      withQuery(`/businesses/${seg(businessId)}/consumers`, { env })
    )
  }),
  "consumers.block": operation({
    op: "consumer.block",
    run: (ctx, { businessId, subscriberId }) => send(ctx, "POST", `${consumer(businessId, subscriberId)}/block`)
  }),
  "consumers.remove": operation({
    op: "consumer.remove",
    run: (ctx, { businessId, subscriberId }) => send(ctx, "POST", `${consumer(businessId, subscriberId)}/remove`)
  }),
  "consumers.migrateLatest": operation({
    op: "consumer.migrate_latest",
    run: (ctx, { businessId, subscriberId }) => send(ctx, "POST", `${consumer(businessId, subscriberId)}/migrate-latest`)
  }),
  // Set-replace one client-org member's business-role assignment.
  "consumers.roles.assign": operation({
    op: "consumer.roles.assign",
    run: (ctx, { businessId, subscriberId, userExternalId, roles }) => send(
      ctx,
      "POST",
      `${consumer(businessId, subscriberId)}/members/${seg(userExternalId)}/roles`,
      { roles }
    )
  }),
  // The per-subscriber Managed-RBAC flag. Enforcement also needs the
  // business-level flag (`businesses.rbac.enable`).
  "consumers.rbac.enable": setRbac("consumer.rbac.enable", true),
  "consumers.rbac.disable": setRbac("consumer.rbac.disable", false),
  "consumers.role.list": operation({
    op: "consumer.read",
    summary: "List one subscriber's own roles",
    run: (ctx, { businessId, subscriberId }) => send(ctx, "GET", rbacRoles(businessId, subscriberId))
  }),
  "consumers.role.create": operation({
    op: "consumer.role.create",
    run: (ctx, { businessId, subscriberId, ...body }) => send(ctx, "POST", rbacRoles(businessId, subscriberId), body)
  }),
  "consumers.role.update": operation({
    op: "consumer.role.update",
    run: (ctx, { businessId, subscriberId, roleKey, ...body }) => send(
      ctx,
      "PATCH",
      `${rbacRoles(businessId, subscriberId)}/${seg(roleKey)}`,
      body
    )
  }),
  "consumers.role.delete": operation({
    op: "consumer.role.delete",
    run: (ctx, { businessId, subscriberId, roleKey }) => send(
      ctx,
      "DELETE",
      `${rbacRoles(businessId, subscriberId)}/${seg(roleKey)}`
    )
  }),
  // Metadata only: the server never returns key material.
  "consumers.apiKeys.list": operation({
    op: "consumer.read",
    summary: "List one subscriber's API keys (metadata only)",
    run: (ctx, { businessId, subscriberId }) => send(ctx, "GET", `${consumer(businessId, subscriberId)}/api-keys`)
  }),
  // Exact amounts, whatever the plan's subscriber-facing disclosure. Each
  // balance says whether it was read live or is an estimate.
  "consumers.balance.read": operation({
    op: "consumer.read",
    summary: "Read one subscriber's usage-unit balances",
    run: (ctx, { businessId, subscriberId }) => send(ctx, "GET", `${consumer(businessId, subscriberId)}/balance`)
  }),
  "consumers.apiKeys.revoke": operation({
    op: "consumer.block",
    summary: "Revoke one subscriber API key",
    run: (ctx, { businessId, subscriberId, keyId }) => send(
      ctx,
      "POST",
      `${consumer(businessId, subscriberId)}/api-keys/${seg(keyId)}/revoke`
    )
  })
};

// src/operations/environments.ts
var environments = (businessId) => `/businesses/${seg(businessId)}/environments`;
var environmentOperations = {
  "environments.read": operation({
    op: "environment.read",
    run: (ctx, { businessId, limit, offset, query }) => send(
      ctx,
      "GET",
      withQuery(environments(businessId), {
        limit: num(limit),
        offset: num(offset),
        ...listQueryParams(query)
      })
    )
  }),
  "environments.create": operation({
    op: "environment.create",
    run: (ctx, { businessId, ...data }) => send(ctx, "POST", environments(businessId), data)
  }),
  /** Resolves with no body; an environment already gone also resolves. */
  "environments.delete": operation({
    op: "environment.delete",
    run: (ctx, { businessId, environment }) => send(ctx, "DELETE", `${environments(businessId)}/${seg(environment)}`)
  })
};

// src/operations/frontend.ts
var frontendOperations = {
  "frontend.status": operation({
    op: "frontend.status",
    run: (ctx, { businessId, environmentId, ref }) => send(
      ctx,
      "GET",
      withQuery(`/businesses/${seg(businessId)}/frontend/status`, {
        environmentId,
        ref
      })
    )
  }),
  "frontend.rollback": previewOperation({
    op: "frontend.rollback",
    run: (ctx, { businessId, ...data }) => send(
      ctx,
      "POST",
      `/businesses/${seg(businessId)}/frontend/rollback`,
      data
    )
  })
};

// src/operations/maker-tokens.ts
var makerTokenOperations = {
  "makerTokens.permissionCatalog.read": operation({
    op: "org_maker_token.permission_catalog.read",
    run: (ctx) => send(ctx, "GET", "/maker-tokens/permission-catalog")
  }),
  "makerTokens.list": operation({
    op: "org_maker_token.list",
    run: (ctx, input) => send(
      ctx,
      "GET",
      withQuery("/maker-tokens/org", {
        ...listQueryParams(input?.query),
        limit: num(input?.limit),
        offset: num(input?.offset)
      })
    )
  }),
  "makerTokens.revoke": operation({
    op: "org_maker_token.revoke",
    run: (ctx, { tokenId }) => send(ctx, "POST", `/maker-tokens/org/${seg(tokenId)}/revoke`)
  })
};

// src/operations/networks.ts
var networkOperations = {
  "networks.list": operation({
    op: "network.list",
    run: (ctx) => send(ctx, "GET", "/agent/v1/networks")
  }),
  "networks.create": operation({
    op: "network.create",
    run: (ctx, body) => send(ctx, "POST", "/agent/v1/networks", body)
  }),
  "networks.delete": operation({
    op: "network.delete",
    run: (ctx, { networkId }) => send(ctx, "DELETE", `/agent/v1/networks/${seg(networkId)}`)
  }),
  "networks.rules.list": operation(
    {
      op: "network.rules.list",
      run: (ctx, { networkId }) => send(ctx, "GET", `/agent/v1/networks/${seg(networkId)}/rules`)
    }
  ),
  "networks.enrollment.issue": operation({
    op: "network.enrollment.issue",
    run: (ctx, { networkId, machinePublicKey }) => send(ctx, "POST", `/agent/v1/networks/${seg(networkId)}/enrollments`, {
      machinePublicKey
    })
  }),
  "networks.connector.revoke": operation({
    op: "network.connector.revoke",
    run: (ctx, { networkId, credentialId }) => send(
      ctx,
      "DELETE",
      `/agent/v1/networks/${seg(networkId)}/connectors/${seg(credentialId)}`
    )
  })
};

// src/operations/organizations.ts
var org = (organizationId) => `/builder/organizations/${seg(organizationId)}`;
var organizationOperations = {
  "organizations.list": operation({
    op: "organization.list",
    run: (ctx) => send(ctx, "GET", "/builder/organizations")
  }),
  "organizations.create": operation({
    op: "organization.create",
    run: (ctx, data) => send(ctx, "POST", "/builder/organizations", data)
  }),
  "organizations.overview.read": operation({
    op: "organization.overview.read",
    run: (ctx, { organizationId }) => send(ctx, "GET", `${org(organizationId)}/overview`)
  }),
  "organizations.bulletin.read": operation({
    op: "organization.bulletin.read",
    run: (ctx, { organizationId, kind, status, cursor, limit }) => send(
      ctx,
      "GET",
      withQuery(`${org(organizationId)}/bulletin`, {
        kind,
        status,
        cursor,
        limit: num(limit)
      })
    )
  }),
  "organizations.sellerDetails.read": operation({
    op: "organization.seller_details.read",
    run: (ctx, { organizationId }) => send(ctx, "GET", `${org(organizationId)}/seller-details`)
  }),
  "organizations.role.list": operation({
    op: "organization.role.list",
    run: (ctx, { organizationId, query }) => send(
      ctx,
      "GET",
      withQuery(`${org(organizationId)}/roles`, listQueryParams(query))
    )
  }),
  "organizations.role.show": operation({
    op: "organization.role.show",
    run: (ctx, { organizationId, roleKey }) => send(ctx, "GET", `${org(organizationId)}/roles/${seg(roleKey)}`)
  }),
  "organizations.member.list": operation({
    op: "organization.member.list",
    run: (ctx, { organizationId, query, limit, offset }) => send(
      ctx,
      "GET",
      withQuery(`${org(organizationId)}/members`, {
        ...listQueryParams(query),
        limit: num(limit),
        offset: num(offset)
      })
    )
  }),
  "organizations.invitation.list": operation({
    op: "organization.invitation.list",
    run: (ctx) => send(ctx, "GET", "/builder/invitations")
  }),
  "organizations.invitation.listSent": operation({
    op: "organization.invitation.list_sent",
    run: (ctx, { organizationId }) => send(ctx, "GET", `${org(organizationId)}/invitations`)
  }),
  // The server requires the one-time token from the invitation email.
  "organizations.invitation.accept": operation({
    op: "organization.invitation.accept",
    run: (ctx, { invitationId, token }) => send(ctx, "POST", `/builder/invitations/${seg(invitationId)}/accept`, {
      token
    })
  })
};

// src/operations/personas.ts
var testPlane = (businessId, environmentId) => `/portal/businesses/${seg(businessId)}/environments/${seg(environmentId)}/test`;
var persona = ({ businessId, environmentId, personaId }) => `${testPlane(businessId, environmentId)}/personas/${seg(personaId)}`;
var personaOperations = {
  "personas.bootstrap": operation({
    op: "persona.bootstrap",
    run: (ctx, { businessId, environmentId, ...data }) => send(
      ctx,
      "POST",
      `${testPlane(businessId, environmentId)}/bootstrap-key`,
      data
    )
  }),
  "personas.read": operation({
    op: "persona.read",
    run: (ctx, { businessId, environmentId }) => send(ctx, "GET", `${testPlane(businessId, environmentId)}/personas`)
  }),
  "personas.login": operation({
    op: "persona.login",
    run: (ctx, ref) => send(ctx, "POST", `${persona(ref)}/login`)
  }),
  "personas.rotate": operation({
    op: "persona.rotate",
    run: (ctx, ref) => send(ctx, "POST", `${persona(ref)}/rotate`)
  }),
  "personas.delete": operation({
    op: "persona.delete",
    run: (ctx, ref) => send(ctx, "DELETE", persona(ref))
  }),
  // The CLI local-preview lease lifecycle. Renew from
  // `localProxyLeaseExpiresAt`; `expiresAt` is the 60-second one-time handoff.
  "personas.localPreview.issue": operation({
    op: "persona.local_preview.issue",
    run: (ctx, { localOrigin, ...ref }) => send(ctx, "POST", `${persona(ref)}/local-preview-login`, {
      localOrigin
    })
  }),
  "personas.localPreview.renew": operation({
    op: "persona.local_preview.renew",
    run: (ctx, { localProxyLease, localOrigin, ...ref }) => send(ctx, "POST", `${persona(ref)}/local-preview-lease/renew`, {
      localProxyLease,
      localOrigin
    })
  }),
  "personas.localPreview.revoke": operation({
    op: "persona.local_preview.revoke",
    run: (ctx, { localProxyLease, localOrigin, ...ref }) => send(ctx, "POST", `${persona(ref)}/local-preview-lease/revoke`, {
      localProxyLease,
      localOrigin
    })
  })
};

// src/operations/plans-usage.ts
var management = (businessId) => `/agent/v1/businesses/${seg(businessId)}`;
var plansUsageOperations = {
  "plans.read": operation({
    op: "plan.read",
    run: (ctx, { businessId, environmentId, limit, offset }) => send(
      ctx,
      "GET",
      withQuery(`${management(businessId)}/plans`, {
        environmentId: environmentId ?? void 0,
        limit: num(limit),
        offset: num(offset)
      })
    )
  }),
  // The summary is one object; the operation's paged list is `usage.limits`.
  "usage.read": operation({
    op: "usage.read",
    pagination: null,
    run: (ctx, { businessId, environmentId }) => send(
      ctx,
      "GET",
      withQuery(`${management(businessId)}/usage`, {
        environmentId: environmentId ?? void 0
      })
    )
  }),
  "usage.limits": operation({
    op: "usage.read",
    summary: "List subscriber-owned usage limits with their current aggregate utilization",
    pagination: "offset",
    run: (ctx, { businessId, limit, offset }) => send(
      ctx,
      "GET",
      withQuery(`${management(businessId)}/usage-limits`, {
        limit: num(limit),
        offset: num(offset)
      })
    )
  })
};

// src/operations/platform.ts
var management2 = (businessId) => `/agent/v1/businesses/${seg(businessId)}`;
var rules = (businessId) => `/businesses/${seg(businessId)}/automation-rules`;
var platformOperations = {
  "platform.resourceCounts.report": operation({
    op: "resource_count.report",
    run: (ctx, { businessId, resource, body }) => send(
      ctx,
      "PUT",
      `${management2(businessId)}/resources/${seg(resource)}/count`,
      body
    )
  }),
  "platform.denials.read": operation({
    op: "denial.read",
    run: (ctx, { businessId, requestId }) => send(
      ctx,
      "GET",
      `${management2(businessId)}/explain-denial/${seg(requestId)}`
    )
  }),
  "platform.dependents.read": operation({
    op: "business_dependents.read",
    run: (ctx, { businessId, ...query }) => send(
      ctx,
      "GET",
      withQuery(`${management2(businessId)}/dependents`, query)
    )
  }),
  // Both compute a preview only; the POST carries the query.
  "platform.workflowControl.replay": operation({
    op: "workflow.replay",
    run: (ctx, { body }) => send(ctx, "POST", "/agent/v1/replay", body, readOnly(ctx))
  }),
  "platform.workflowControl.rollback": operation({
    op: "workflow.rollback",
    run: (ctx, { body }) => send(ctx, "POST", "/agent/v1/rollback-to-config", body, readOnly(ctx))
  }),
  "automationRules.read": operation({
    op: "automation_rule.read",
    run: (ctx, { businessId, env, cursor, limit }) => send(
      ctx,
      "GET",
      withQuery(rules(businessId), { env, cursor, limit: num(limit) })
    )
  }),
  "automationRules.get": operation({
    op: "automation_rule.read",
    summary: "Show one automation rule",
    run: (ctx, { businessId, ruleId }) => send(ctx, "GET", `${rules(businessId)}/${seg(ruleId)}`)
  }),
  "automationRules.create": operation({
    op: "automation_rule.create",
    run: (ctx, { businessId, body }) => send(ctx, "POST", rules(businessId), body)
  }),
  "automationRules.update": operation({
    op: "automation_rule.update",
    run: (ctx, { businessId, ruleId, body }) => send(ctx, "PATCH", `${rules(businessId)}/${seg(ruleId)}`, body)
  }),
  "automationRules.delete": operation({
    op: "automation_rule.delete",
    run: (ctx, { businessId, ruleId }) => send(ctx, "DELETE", `${rules(businessId)}/${seg(ruleId)}`)
  }),
  "knowledge.guide.read": operation({
    op: "knowledge.guide.read",
    run: (ctx, input) => send(
      ctx,
      "GET",
      withQuery("/knowledge/index", {
        cursor: input?.cursor,
        limit: num(input?.limit)
      })
    )
  }),
  "knowledge.business.read": operation({
    op: "knowledge.business.read",
    run: (ctx, { businessId, cursor, limit }) => send(
      ctx,
      "GET",
      withQuery(`/businesses/${seg(businessId)}/knowledge/index`, {
        cursor,
        limit: num(limit)
      })
    )
  })
};

// src/operations/portal.ts
var me = (businessId) => `/portal/businesses/${seg(businessId)}/me`;
async function portal(ctx, method, path2, body) {
  const parsed = await ctx.transport.request(
    method,
    path2,
    body,
    ctx.options
  );
  if (parsed && typeof parsed === "object" && "ok" in parsed && parsed.ok === true && "data" in parsed) {
    return parsed.data;
  }
  return parsed;
}
var PORTAL_PAGE_MAX = 100;
var paged = (path2, { limit, offset }) => withQuery(path2, { limit: num(limit), offset: num(offset) });
var portalOperations = {
  "portal.serviceAccounts.list": operation({
    op: null,
    pagination: "offset",
    maxPageSize: PORTAL_PAGE_MAX,
    summary: "List the subscribing organization's service accounts",
    sideEffect: "read",
    run: (ctx, { businessId, ...page }) => portal(ctx, "GET", paged(`${me(businessId)}/service-accounts`, page))
  }),
  "portal.serviceAccounts.create": operation({
    op: null,
    oneTimeSecret: true,
    summary: "Create a service account (may return its one-time secret)",
    sideEffect: "write",
    run: (ctx, { businessId, body }) => portal(ctx, "POST", `${me(businessId)}/service-accounts`, body)
  }),
  "portal.serviceAccounts.update": operation({
    op: null,
    summary: "Update a service account (may open a pending approval)",
    sideEffect: "write",
    run: (ctx, { businessId, serviceAccountId, body }) => portal(
      ctx,
      "PATCH",
      `${me(businessId)}/service-accounts/${seg(serviceAccountId)}`,
      body
    )
  }),
  "portal.serviceAccounts.approvals": operation({
    op: null,
    pagination: "offset",
    maxPageSize: PORTAL_PAGE_MAX,
    summary: "List pending service-account approvals",
    sideEffect: "read",
    run: (ctx, { businessId, ...page }) => portal(
      ctx,
      "GET",
      paged(`${me(businessId)}/service-account-approvals`, page)
    )
  }),
  "portal.serviceAccounts.approve": operation({
    op: null,
    oneTimeSecret: true,
    summary: "Approve a pending service-account change (an approved creation returns its one-time secret)",
    sideEffect: "write",
    run: (ctx, { businessId, approvalId, body }) => portal(
      ctx,
      "POST",
      `${me(businessId)}/service-account-approvals/${seg(approvalId)}/approve`,
      body
    )
  }),
  "portal.serviceAccounts.deny": operation({
    op: null,
    summary: "Deny a pending service-account change",
    sideEffect: "write",
    run: (ctx, { businessId, approvalId }) => portal(
      ctx,
      "POST",
      `${me(businessId)}/service-account-approvals/${seg(approvalId)}/deny`,
      {}
    )
  }),
  "portal.serviceAccounts.rotate": operation({
    op: null,
    destructive: true,
    oneTimeSecret: true,
    summary: "Rotate a service account's key (returns the new one-time secret)",
    sideEffect: "write",
    run: (ctx, { businessId, serviceAccountId }) => portal(
      ctx,
      "POST",
      `${me(businessId)}/service-accounts/${seg(serviceAccountId)}/rotate`,
      {}
    )
  }),
  "portal.serviceAccounts.revoke": operation({
    op: null,
    destructive: true,
    summary: "Revoke a service account",
    sideEffect: "write",
    run: (ctx, { businessId, serviceAccountId }) => portal(
      ctx,
      "POST",
      `${me(businessId)}/service-accounts/${seg(serviceAccountId)}/revoke`,
      {}
    )
  }),
  "portal.balance.read": operation({
    op: null,
    // Amounts on a plan that discloses pricing; only the share of each
    // allowance used and left on an opaque plan.
    summary: "Read the signed-in subscriber's usage-unit balances",
    sideEffect: "read",
    run: (ctx, { businessId }) => portal(ctx, "GET", `${me(businessId)}/balance`)
  }),
  "portal.usageLimits.list": operation({
    op: null,
    pagination: "offset",
    maxPageSize: PORTAL_PAGE_MAX,
    summary: "List the subscribing organization's usage limits",
    sideEffect: "read",
    run: (ctx, { businessId, ...page }) => portal(ctx, "GET", paged(`${me(businessId)}/usage-limits`, page))
  }),
  "portal.usageLimits.set": operation({
    op: null,
    summary: "Create a usage limit, or update one by id",
    sideEffect: "write",
    run: (ctx, { businessId, limitId, body }) => portal(
      ctx,
      limitId ? "PUT" : "POST",
      limitId ? `${me(businessId)}/usage-limits/${seg(limitId)}` : `${me(businessId)}/usage-limits`,
      body
    )
  }),
  "portal.usageLimits.remove": operation({
    op: null,
    destructive: true,
    summary: "Remove a usage limit",
    sideEffect: "write",
    run: (ctx, { businessId, limitId }) => portal(ctx, "DELETE", `${me(businessId)}/usage-limits/${seg(limitId)}`)
  })
};

// src/operations/promo-codes.ts
var promoCodes = (businessId) => `/businesses/${seg(businessId)}/promo-codes`;
var update = operation({
  op: "promo_code.update",
  run: (ctx, { businessId, promoCodeId, ...data }) => send(ctx, "PATCH", `${promoCodes(businessId)}/${seg(promoCodeId)}`, data)
});
var setStatus2 = (op, status) => operation({
  op,
  run: (ctx, { businessId, promoCodeId }) => update.run(ctx, { businessId, promoCodeId, status })
});
var promoCodeOperations = {
  "promoCodes.read": operation({
    op: "promo_code.read",
    run: (ctx, { businessId }) => send(ctx, "GET", promoCodes(businessId))
  }),
  "promoCodes.create": operation(
    {
      op: "promo_code.create",
      run: (ctx, { businessId, ...data }) => send(ctx, "POST", promoCodes(businessId), data)
    }
  ),
  "promoCodes.update": update,
  "promoCodes.archive": setStatus2("promo_code.archive", "ARCHIVED"),
  "promoCodes.reactivate": setStatus2("promo_code.reactivate", "ACTIVE")
};

// src/operations/variables.ts
var variables = (businessId) => `/businesses/${seg(businessId)}/variables`;
var variableOperations = {
  "variables.read": operation({
    op: "business_variable.read",
    async run(ctx, { businessId, environmentId }) {
      const res = await send(
        ctx,
        "GET",
        withQuery(variables(businessId), { environmentId })
      );
      return res.variables;
    }
  }),
  "variables.create": operation({
    op: "business_variable.create",
    async run(ctx, { businessId, name, ...data }) {
      const res = await send(
        ctx,
        "POST",
        `${variables(businessId)}/${seg(name)}`,
        data
      );
      return res.operation;
    }
  }),
  "variables.rotate": operation({
    op: "business_variable.rotate",
    async run(ctx, { businessId, name, ...data }) {
      const res = await send(
        ctx,
        "POST",
        `${variables(businessId)}/${seg(name)}/rotate`,
        data
      );
      return res.operation;
    }
  }),
  "variables.revoke": operation({
    op: "business_variable.revoke",
    async run(ctx, { businessId, name, environmentId }) {
      const res = await send(
        ctx,
        "POST",
        `${variables(businessId)}/${seg(name)}/revoke`,
        { environmentId, confirmation: "REVOKE" }
      );
      return res.operation;
    }
  }),
  "variables.delete": operation({
    op: "business_variable.delete",
    async run(ctx, { businessId, name, environmentId }) {
      const res = await send(
        ctx,
        "DELETE",
        `${variables(businessId)}/${seg(name)}`,
        { environmentId, confirmation: "DELETE" }
      );
      return res.operation;
    }
  }),
  "variables.operation.read": operation({
    op: "business_variable.operation.read",
    async run(ctx, { businessId, operationId }) {
      const res = await send(
        ctx,
        "GET",
        `${variables(businessId)}/operations/${seg(operationId)}`
      );
      return res.operation;
    }
  })
};

// src/operations/webhooks.ts
var webhooks = (businessId) => `/agent/v1/businesses/${seg(businessId)}/webhooks`;
var webhook = (businessId, webhookId) => `${webhooks(businessId)}/${seg(webhookId)}`;
var sendTest = operation({
  op: "webhook.test",
  run: (ctx, input) => send(
    ctx,
    "POST",
    `${webhook(input.businessId, input.webhookId)}/test`,
    // A present `type` key (even undefined) sends a JSON object body.
    "type" in input ? { type: input.type } : void 0
  )
});
var webhookOperations = {
  "webhooks.read": operation({
    op: "webhook.read",
    run: (ctx, { businessId, limit, offset }) => send(
      ctx,
      "GET",
      withQuery(webhooks(businessId), {
        limit: num(limit),
        offset: num(offset)
      })
    )
  }),
  "webhooks.create": operation({
    op: "webhook.create",
    run: (ctx, { businessId, ...data }) => send(ctx, "POST", webhooks(businessId), data)
  }),
  "webhooks.update": operation({
    op: "webhook.update",
    run: (ctx, { businessId, webhookId, ...data }) => send(ctx, "PATCH", webhook(businessId, webhookId), data)
  }),
  "webhooks.delete": operation({
    op: "webhook.delete",
    run: (ctx, { businessId, webhookId }) => send(ctx, "DELETE", webhook(businessId, webhookId))
  }),
  "webhooks.test": sendTest,
  "webhooks.trigger": operation({
    op: "webhook.trigger",
    run: (ctx, input) => {
      if (typeof input.type !== "string" || input.type.length === 0) {
        return Promise.reject(
          new FartherShoreError(
            "webhooks.trigger needs the event type to send a sample of.",
            0,
            { code: "VALIDATION_ERROR", param: "type", retryable: false }
          )
        );
      }
      return send(
        ctx,
        "POST",
        `${webhook(input.businessId, input.webhookId)}/test`,
        { type: input.type }
      );
    }
  }),
  "webhooks.redeliver": operation({
    op: "webhook.redeliver",
    run: (ctx, { businessId, webhookId, since, until }) => send(ctx, "POST", `${webhook(businessId, webhookId)}/redeliver`, {
      since,
      ...until !== void 0 ? { until } : {}
    })
  }),
  "webhooks.eventType.read": operation({
    op: "webhook.event_type.read",
    run: (ctx, { businessId }) => send(
      ctx,
      "GET",
      `/agent/v1/businesses/${seg(businessId)}/webhook-event-types`
    )
  }),
  "webhooks.delivery.read": operation({
    op: "webhook.delivery.read",
    run: (ctx, { businessId, webhookId, limit, offset }) => send(
      ctx,
      "GET",
      withQuery(`${webhook(businessId, webhookId)}/deliveries`, {
        limit: num(limit),
        offset: num(offset)
      })
    )
  }),
  "webhooks.delivery.get": operation({
    op: "webhook.delivery.read",
    summary: "Show one delivery attempt for a webhook endpoint",
    pagination: null,
    run: (ctx, { businessId, webhookId, deliveryId }) => send(
      ctx,
      "GET",
      `${webhook(businessId, webhookId)}/deliveries/${seg(deliveryId)}`
    )
  }),
  "webhooks.delivery.redeliver": operation({
    op: "webhook.delivery.redeliver",
    run: (ctx, { businessId, webhookId, deliveryId }) => send(
      ctx,
      "POST",
      `${webhook(businessId, webhookId)}/deliveries/${seg(deliveryId)}/redeliver`
    )
  }),
  "webhooks.delivery.payload.read": operation({
    op: "webhook.delivery.payload.read",
    run: (ctx, { businessId, webhookId, deliveryId }) => send(
      ctx,
      "GET",
      `${webhook(businessId, webhookId)}/deliveries/${seg(deliveryId)}/payload`
    )
  })
};

// src/operations/index.ts
var OPERATION_TABLE = {
  ...agentOperations,
  ...analyticsOperations,
  ...analyticsQueryOperations,
  ...activityOperations,
  ...analyticsCatalogOperations,
  ...auditNotificationOperations,
  ...authOperations,
  ...backendOperations,
  ...billingOperations,
  ...businessOperations,
  ...changeSetOperations,
  ...consumerOperations,
  ...environmentOperations,
  ...frontendOperations,
  ...makerTokenOperations,
  ...networkOperations,
  ...organizationOperations,
  ...personaOperations,
  ...plansUsageOperations,
  ...platformOperations,
  ...portalOperations,
  ...promoCodeOperations,
  ...variableOperations,
  ...webhookOperations
};

// src/surface.ts
var DRY_RUN_NOT_SUPPORTED = "DRY_RUN_NOT_SUPPORTED";
var UNKNOWN_OPERATION = "UNKNOWN_OPERATION";
var SIDE_EFFECTS = new Map(
  PLATFORM_OPERATIONS.map((operation2) => [
    operation2.key,
    {
      sideEffect: operation2.sideEffect,
      permission: operation2.authorization?.permission ?? null
    }
  ])
);
function primaryPathFor(op) {
  return namespacePathFor(op).join(".");
}
function metaFor(path2, entry) {
  const spec = entry.op === null ? void 0 : operationSpecFor(entry.op);
  const platform = entry.op === null ? void 0 : SIDE_EFFECTS.get(entry.op);
  const primary = entry.op !== null && primaryPathFor(entry.op) === path2;
  const summary = entry.summary ?? spec?.summary ?? path2;
  return Object.freeze({
    path: path2,
    op: entry.op,
    summary,
    description: (primary ? spec?.description : void 0) ?? summary,
    sideEffect: entry.sideEffect ?? platform?.sideEffect ?? "write",
    destructive: spec?.destructive ?? entry.destructive ?? false,
    oneTimeSecret: spec?.oneTimeSecret ?? entry.oneTimeSecret ?? false,
    preview: primary && spec?.preview === true,
    reconcile: spec?.reconcile ? Object.freeze({ ...spec.reconcile }) : null,
    pagination: entry.pagination !== void 0 ? entry.pagination : (primary ? spec?.pagination : void 0) ?? null,
    maxPageSize: entry.maxPageSize ?? null,
    permission: platform?.permission ?? null
  });
}
var METADATA = new Map(
  Object.entries(OPERATION_TABLE).map(
    ([path2, entry]) => [path2, metaFor(path2, entry)]
  )
);
function transportOptions(options) {
  return {
    ...options.dryRun ? { dryRun: true } : {},
    ...options.retry === "none" ? { retry: "none" } : {},
    ...options.signal ? { signal: options.signal } : {}
  };
}
function isPlainRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function withReconcile(error, meta) {
  if (error instanceof FartherShoreError && error.outcomeUnknown === true && meta.reconcile !== null) {
    const details = error.details;
    if (details !== void 0 && details !== null && !isPlainRecord(details)) {
      return error;
    }
    Object.defineProperty(error, "details", {
      value: { ...details, reconcile: { op: meta.reconcile.op } },
      enumerable: true,
      configurable: true,
      writable: true
    });
  }
  return error;
}
function bindMethod(transport, entry, meta) {
  const method = async (input, options = {}) => {
    if (options.dryRun === true && !meta.preview) {
      throw new FartherShoreError(
        `${meta.path} has no preview; dryRun is not supported for it.`,
        0,
        { code: DRY_RUN_NOT_SUPPORTED, param: "dryRun", retryable: false }
      );
    }
    const ctx = {
      transport,
      options: transportOptions(options)
    };
    try {
      return await entry.run(ctx, input);
    } catch (error) {
      throw withReconcile(error, meta);
    }
  };
  Object.defineProperty(method, "name", { value: meta.path });
  Object.defineProperty(method, "meta", { value: meta, enumerable: true });
  return method;
}
function createFartherShore(options) {
  const { transport } = options;
  const root = {};
  const byPath = /* @__PURE__ */ new Map();
  for (const [path2, entry] of Object.entries(
    OPERATION_TABLE
  )) {
    const method = bindMethod(transport, entry, METADATA.get(path2));
    byPath.set(path2, method);
    const segments = path2.split(".");
    let node = root;
    for (const segment of segments.slice(0, -1)) {
      const next = node[segment] ??= {};
      if (typeof next === "function") {
        throw new Error(`Method path ${path2} collides with method ${segment}`);
      }
      node = next;
    }
    const leaf = segments.at(-1);
    if (node[leaf] !== void 0) {
      throw new Error(`Method path ${path2} collides with a namespace`);
    }
    node[leaf] = method;
  }
  const freeze = (node) => {
    for (const child of Object.values(node))
      if (typeof child !== "function") freeze(child);
    return Object.freeze(node);
  };
  const call = (op, input, callOptions2) => {
    const method = /^[a-z0-9_]+(\.[a-z0-9_]+)+$/.test(op) ? byPath.get(primaryPathFor(op)) : void 0;
    if (!method || method.meta.op !== op) {
      return Promise.reject(
        new FartherShoreError(`No client method implements ${op}.`, 0, {
          code: UNKNOWN_OPERATION,
          param: "op",
          retryable: false
        })
      );
    }
    return method(input, callOptions2);
  };
  if ("call" in root) throw new Error("Namespace call is reserved");
  return freeze({
    ...root,
    call
  });
}
var METHOD_PATHS = Object.keys(OPERATION_TABLE);

// src/types.ts
var ACCOUNT_ROLES = ["owner", "admin", "member"];

// src/helpers/abort.ts
function abortedError(_signal) {
  return new FartherShoreTransportError("Request aborted", void 0, {
    code: "REQUEST_ABORTED",
    retryable: false
  });
}
function throwIfAborted(signal) {
  if (signal?.aborted) throw abortedError(signal);
}
function sleepFor(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(abortedError(signal));
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      reject(abortedError(signal));
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

// src/helpers/paginate.ts
var NOT_PAGINATED = "NOT_PAGINATED";
var PAGINATION_NOT_ADVANCING = "PAGINATION_NOT_ADVANCING";
var INVALID_PAGE_PARAMETER = "INVALID_PAGE_PARAMETER";
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function itemsOf(page) {
  if (Array.isArray(page)) return page;
  if (!isRecord(page)) return [];
  for (const key of ["data", "items"]) {
    if (Array.isArray(page[key])) return page[key];
  }
  const arrays = Object.values(page).filter(Array.isArray);
  return arrays.length === 1 ? arrays[0] : [];
}
function paginationOf(page) {
  return isRecord(page) && isRecord(page.pagination) ? page.pagination : void 0;
}
function nextCursorOf(page) {
  if (!isRecord(page)) return null;
  const cursor = page.nextCursor ?? paginationOf(page)?.nextCursor;
  return typeof cursor === "string" && cursor.length > 0 ? cursor : null;
}
function notAdvancing(path2) {
  return new FartherShoreError(`Pagination of ${path2} did not advance.`, 0, {
    code: PAGINATION_NOT_ADVANCING,
    retryable: false
  });
}
async function* cursorPages(walk) {
  const { method, base, callOptions: callOptions2, signal } = walk;
  let cursor = typeof base.cursor === "string" ? base.cursor : void 0;
  const seen = new Set(cursor ? [cursor] : []);
  for (; ; ) {
    throwIfAborted(signal);
    const page = await method(
      { ...base, ...cursor ? { cursor } : {} },
      callOptions2
    );
    yield itemsOf(page);
    const next = nextCursorOf(page);
    if (next === null) return;
    if (seen.has(next)) throw notAdvancing(method.meta.path);
    seen.add(next);
    cursor = next;
  }
}
function nextOffset(page, items, offset, limit) {
  const pagination = paginationOf(page);
  if (pagination && typeof pagination.hasMore === "boolean") {
    if (!pagination.hasMore) return null;
    return typeof pagination.offset === "number" && typeof pagination.limit === "number" ? pagination.offset + pagination.limit : offset + items.length;
  }
  if (items.length === 0) return null;
  if (limit !== void 0 && items.length < limit) return null;
  return offset + items.length;
}
function clampLimit(limit, maxPageSize) {
  if (typeof limit !== "number") return void 0;
  return typeof maxPageSize === "number" ? Math.min(limit, maxPageSize) : limit;
}
function pageNumber(base, field, path2) {
  const value = base[field];
  if (value === void 0) return void 0;
  const parsed = typeof value === "number" ? value : typeof value === "string" && /^\d+$/.test(value) ? Number(value) : Number.NaN;
  if (!Number.isSafeInteger(parsed) || parsed < 0) {
    throw new FartherShoreError(
      `${path2}: ${field} must be a non-negative whole number.`,
      0,
      { code: INVALID_PAGE_PARAMETER, param: field, retryable: false }
    );
  }
  return parsed;
}
async function* offsetPages(walk) {
  const { method, base, callOptions: callOptions2, signal } = walk;
  const requested = pageNumber(base, "limit", method.meta.path);
  const limit = clampLimit(requested, method.meta.maxPageSize);
  if (limit !== void 0) base.limit = limit;
  let offset = pageNumber(base, "offset", method.meta.path) ?? 0;
  let previousFirst;
  for (; ; ) {
    throwIfAborted(signal);
    const page = await method({ ...base, offset }, callOptions2);
    const items = itemsOf(page);
    const first = items.length > 0 ? JSON.stringify(items[0]) : void 0;
    if (first !== void 0 && first === previousFirst) {
      throw notAdvancing(method.meta.path);
    }
    previousFirst = first;
    const served = paginationOf(page)?.offset;
    if (typeof served === "number" && served !== offset) {
      throw notAdvancing(method.meta.path);
    }
    const next = nextOffset(page, items, offset, limit);
    if (next !== null && next <= offset) throw notAdvancing(method.meta.path);
    yield items;
    if (next === null) return;
    offset = next;
  }
}
async function* paginate(method, input, options = {}) {
  const { maxItems, signal } = options;
  const style = method.meta.pagination;
  if (style !== "offset" && style !== "cursor") {
    throw new FartherShoreError(`${method.meta.path} is not paginated.`, 0, {
      code: NOT_PAGINATED,
      retryable: false
    });
  }
  if (maxItems !== void 0 && maxItems <= 0) return;
  const walk = {
    method,
    base: { ...input ?? {} },
    callOptions: signal ? { signal } : {},
    signal
  };
  let yielded = 0;
  for await (const items of style === "cursor" ? cursorPages(walk) : offsetPages(walk)) {
    for (const item of items) {
      yield item;
      yielded += 1;
      if (maxItems !== void 0 && yielded >= maxItems) return;
    }
  }
}
async function collect(method, input, options = {}) {
  const items = [];
  for await (const item of paginate(method, input, options)) items.push(item);
  return items;
}

// src/helpers/refs.ts
var BUSINESS_PAGE_SIZE = 50;
var BUSINESS_PAGE_CAP = 8;
var ENVIRONMENT_PAGE_SIZE = 100;
var BUSINESS_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var callOptions = (options) => options?.signal ? { signal: options.signal } : void 0;
function hostnameSlug(value) {
  const trimmed = value?.trim().toLowerCase();
  if (!trimmed) return null;
  return trimmed.split(".")[0] ?? null;
}
function findBusinessByRef(businesses, ref) {
  const normalized = ref.trim().toLowerCase();
  return businesses.find(
    (b) => b.id === ref || b.name.toLowerCase() === normalized || b.runtimeHostname?.toLowerCase() === normalized || b.portalHostname?.toLowerCase() === normalized || hostnameSlug(b.runtimeHostname) === normalized || hostnameSlug(b.portalHostname) === normalized
  );
}
async function listAllBusinesses(source, query, options) {
  const businesses = [];
  for (let page = 0; page < BUSINESS_PAGE_CAP; page++) {
    throwIfAborted(options?.signal);
    const rows = await source.businesses.list(
      {
        limit: BUSINESS_PAGE_SIZE,
        offset: page * BUSINESS_PAGE_SIZE,
        ...query ? { query } : {}
      },
      callOptions(options)
    );
    businesses.push(...rows);
    if (rows.length < BUSINESS_PAGE_SIZE) return { businesses, complete: true };
  }
  return { businesses, complete: false };
}
async function findBusinessPaged(source, ref, options) {
  for (let page = 0; page < BUSINESS_PAGE_CAP; page++) {
    throwIfAborted(options?.signal);
    const rows = await source.businesses.list(
      { limit: BUSINESS_PAGE_SIZE, offset: page * BUSINESS_PAGE_SIZE },
      callOptions(options)
    );
    const business2 = findBusinessByRef(rows, ref);
    if (business2) return { outcome: "matched", business: business2 };
    if (rows.length < BUSINESS_PAGE_SIZE) {
      return page === 0 ? { outcome: "absent" } : { outcome: "inconclusive" };
    }
  }
  return { outcome: "inconclusive" };
}
async function listAllEnvironments(source, businessId, query, options) {
  const environments2 = [];
  let offset = 0;
  for (; ; ) {
    throwIfAborted(options?.signal);
    const page = await source.environments.read(
      {
        businessId,
        limit: ENVIRONMENT_PAGE_SIZE,
        offset,
        ...query ? { query } : {}
      },
      callOptions(options)
    );
    environments2.push(...page.data);
    if (!page.pagination.hasMore) return environments2;
    const next = page.pagination.offset + page.pagination.limit;
    if (next <= offset) {
      throw new FartherShoreError(
        "Environment pagination did not advance.",
        0,
        { code: "PAGINATION_NOT_ADVANCING", retryable: false }
      );
    }
    offset = next;
  }
}
async function resolveBusiness(source, ref, options) {
  if (BUSINESS_ID_PATTERN.test(ref)) return ref;
  const found = await findBusinessPaged(source, ref, options);
  if (found.outcome === "matched") return found.business.id;
  if (found.outcome === "inconclusive") {
    throw new FartherShoreError(
      `Could not conclusively resolve "${ref}" \u2014 the business list could not be checked to the end. Pass the UUID business id directly, or retry.`,
      0,
      { code: "BUSINESS_RESOLUTION_INCONCLUSIVE" }
    );
  }
  throw new FartherShoreError(`Business "${ref}" not found`, 404, {
    code: "NOT_FOUND"
  });
}
async function resolveEnvironment(source, businessId, ref, options) {
  const rows = await listAllEnvironments(
    source,
    businessId,
    void 0,
    options
  );
  const match = rows.find(
    (row) => row.name.toLowerCase() === ref.toLowerCase() || row.id === ref
  );
  if (!match) {
    throw new FartherShoreError(
      `Environment "${ref}" not found on business ${businessId}.`,
      404,
      { code: "ENV_NOT_FOUND", param: "env" }
    );
  }
  return match;
}

// src/helpers/poll.ts
async function poll(options) {
  const intervalMs = options.intervalMs ?? 1e3;
  const sleep = options.sleep ?? sleepFor;
  const now = options.now ?? (() => Date.now());
  const deadline = now() + options.deadlineMs;
  for (; ; ) {
    throwIfAborted(options.signal);
    const value = await options.check(options.signal);
    if (options.until(value)) return { value, timedOut: false };
    const remaining = deadline - now();
    if (remaining <= 0) return { value, timedOut: true };
    await sleep(Math.min(intervalMs, remaining), options.signal);
  }
}

// src/helpers/wait-for-frontend-build.ts
var FAILURE = /* @__PURE__ */ new Set(["FAILED", "CANCELLED", "SUPERSEDED"]);
async function waitForFrontendBuild(source, input) {
  const intervalMs = input.intervalMs ?? 5e3;
  const sleep = input.sleep ?? sleepFor;
  const signal = input.signal;
  const now = input.now ?? (() => Date.now());
  const startedAt = now();
  const deadline = startedAt + input.timeoutMs;
  let last = {
    status: "UNKNOWN",
    buildId: input.buildId ?? null,
    ref: null,
    error: null,
    diagnostics: [],
    activated: false,
    activeBuildId: null,
    timedOut: false
  };
  let followId = input.buildId ?? null;
  const unpinnedBaselineIds = /* @__PURE__ */ new Set();
  let baselined = input.buildId != null || input.ref !== void 0;
  for (; ; ) {
    throwIfAborted(signal);
    const payload = await source.frontend.status(
      {
        businessId: input.businessId,
        ...input.environmentId !== void 0 ? { environmentId: input.environmentId } : {},
        ...input.ref !== void 0 ? { ref: input.ref } : {}
      },
      signal ? { signal } : void 0
    );
    const builds = payload.builds.filter(
      (build) => input.ref === void 0 || build.ref === input.ref
    );
    const serving = payload.status;
    const firstUnpinnedPoll = !baselined;
    if (firstUnpinnedPoll) {
      baselined = true;
      for (const build of builds) {
        unpinnedBaselineIds.add(build.id);
      }
    }
    const eligibleBuilds = input.buildId == null && input.ref === void 0 ? builds.filter((build) => !unpinnedBaselineIds.has(build.id)) : builds;
    const row = followId ? builds.find((b) => b.id === followId) : eligibleBuilds[0];
    if (row) {
      const status = row.status;
      const rowId = row.id;
      last = {
        status,
        buildId: rowId,
        ref: row.ref,
        error: row.error,
        diagnostics: row.diagnostics,
        activated: serving.uiMode === "custom-react" && serving.activeBuildId !== null && serving.activeBuildId === rowId,
        activeBuildId: serving.activeBuildId,
        timedOut: false
      };
      if (followId === null) followId = rowId;
      if (FAILURE.has(status)) return last;
      if (status === "SUCCEEDED" && last.activated) return last;
    }
    if (now() >= deadline) return { ...last, timedOut: true };
    await sleep(Math.min(intervalMs, Math.max(0, deadline - now())), signal);
  }
}

// src/envelope.ts
function isRecord2(value) {
  return typeof value === "object" && value !== null;
}
function errorEnvelopeOf(body) {
  if (!isRecord2(body)) return void 0;
  const raw = body.error;
  if (typeof raw === "string") return { message: raw };
  if (!isRecord2(raw)) return void 0;
  const envelope = {};
  if (typeof raw.code === "string") envelope.code = raw.code;
  if (typeof raw.message === "string") envelope.message = raw.message;
  if (raw.details !== void 0 && raw.details !== null)
    envelope.details = raw.details;
  if (typeof raw.param === "string") envelope.param = raw.param;
  if (typeof raw.retryable === "boolean") envelope.retryable = raw.retryable;
  if (raw.retryDisposition === "safe_to_repeat" || raw.retryDisposition === "reconcile_before_repeat")
    envelope.retryDisposition = raw.retryDisposition;
  if (typeof raw.requestId === "string") envelope.requestId = raw.requestId;
  return envelope;
}
function retrySignalOf(envelope) {
  if (envelope?.retryable === void 0) return {};
  return {
    retryable: envelope.retryable,
    retryDisposition: envelope.retryDisposition
  };
}
function isServerSafeToRepeat(signal) {
  return signal?.retryable === true && signal.retryDisposition === "safe_to_repeat";
}
function diagnosticsOf(parsed) {
  if (!parsed || typeof parsed !== "object") return void 0;
  const body = parsed;
  const errors = Array.isArray(body.errors) ? body.errors : void 0;
  const warnings = Array.isArray(body.warnings) ? body.warnings : void 0;
  if (!errors?.length && !warnings?.length) return void 0;
  return {
    ...errors?.length ? { errors } : {},
    ...warnings?.length ? { warnings } : {}
  };
}

// src/version.ts
var SDK_VERSION = "0.18.0";
var SDK_PRODUCT = `@farthershore/sdk/${SDK_VERSION}`;

// src/transport.ts
var SURFACE_HEADER = "x-fs-surface";
var CLIENT_HEADER = "x-fs-client";
var RETRYABLE_STATUS = /* @__PURE__ */ new Set([429, 500, 502, 503, 504]);
var OUTCOME_UNKNOWN_CODE = "OUTCOME_UNKNOWN";
var RESPONSE_UNREADABLE_CODE = "RESPONSE_UNREADABLE";
var DEFAULT_MAX_ATTEMPTS = 3;
var REQUEST_TIMEOUT_MS = 3e4;
var BASE_BACKOFF_MS = 200;
var MAX_BACKOFF_MS = 4e3;
var defaultSleep = (ms, signal) => new Promise((resolve, reject) => {
  if (signal?.aborted) {
    reject(new Error("Request aborted"));
    return;
  }
  const timer = setTimeout(() => {
    signal?.removeEventListener("abort", onAbort);
    resolve();
  }, ms);
  const onAbort = () => {
    clearTimeout(timer);
    reject(new Error("Request aborted"));
  };
  signal?.addEventListener("abort", onAbort, { once: true });
});
function backoffMs(attempt, retryAfter) {
  if (retryAfter) {
    const secs = Number(retryAfter);
    if (Number.isFinite(secs) && secs >= 0)
      return Math.min(secs * 1e3, 1e4);
  }
  const exp = Math.min(BASE_BACKOFF_MS * 2 ** (attempt - 1), MAX_BACKOFF_MS);
  return exp + Math.floor(Math.random() * BASE_BACKOFF_MS);
}
function withoutFragment(path2) {
  const hash = path2.indexOf("#");
  return hash === -1 ? path2 : path2.slice(0, hash);
}
function withDryRun(path2) {
  const sep = path2.includes("?") ? "&" : "?";
  return `${path2}${sep}dry_run=true`;
}
function supportsReadOnlyDryRun(method, path2) {
  const pathname = path2.split("?")[0];
  if (method.toUpperCase() === "PATCH")
    return /^\/(?:businesses|agent\/v1\/businesses)\/[^/]+\/backends\/[^/]+\/?$/.test(
      pathname
    );
  if (method.toUpperCase() !== "POST") return false;
  return /^\/(?:businesses|agent\/v1\/businesses)\/[^/]+\/backends\/?$/.test(
    pathname
  ) || /^\/businesses\/[^/]+\/publish\/?$/.test(pathname) || /^\/businesses\/[^/]+\/release\/?$/.test(pathname) || /^\/businesses\/[^/]+\/frontend\/rollback\/?$/.test(pathname) || /^\/businesses\/[^/]+\/consumers\/[^/]+\/change-sets\/?$/.test(pathname) || /^\/agent\/v1\/(?:replay|rollback-to-config)\/?$/.test(pathname);
}
function retryPolicyFor(method, path2, options) {
  if (options?.retry === "write") return "write";
  const m = method.toUpperCase();
  return options?.retry === "read" || options?.readOnly === true || options?.dryRun === true && supportsReadOnlyDryRun(m, path2) || m === "GET" || m === "HEAD" ? "read" : "write";
}
async function responseRetryability(response, onParsed) {
  if (typeof response.clone !== "function") return {};
  try {
    const parsed = await response.clone().json();
    onParsed?.(parsed);
    return retrySignalOf(errorEnvelopeOf(parsed));
  } catch {
  }
  return {};
}
async function shouldRetryResponse(response, policy, onParsed) {
  if (response.ok) return false;
  const server = await responseRetryability(response, onParsed);
  if (server.retryDisposition === "reconcile_before_repeat") return false;
  if (policy === "write") {
    if (response.status === 429) return server.retryable !== false;
    return isServerSafeToRepeat(server);
  }
  return server.retryable === true || RETRYABLE_STATUS.has(response.status) && server.retryable !== false;
}
function isUnknownWriteOutcome(policy, status, envelope) {
  if (policy !== "write" || status < 500) return false;
  return !isServerSafeToRepeat(envelope);
}
function outcomeUnknownError(status, envelope, fallbackMessage, parsed, headers) {
  return new FartherShoreError(envelope?.message ?? fallbackMessage, status, {
    ...headers ? { headers } : {},
    code: envelope?.code ?? OUTCOME_UNKNOWN_CODE,
    details: envelope?.details ?? diagnosticsOf(parsed),
    param: envelope?.param,
    retryable: false,
    retryDisposition: "reconcile_before_repeat",
    outcomeUnknown: true,
    requestId: envelope?.requestId
  });
}
function requestAbortedError(cause) {
  return new FartherShoreTransportError("Request aborted", cause, {
    code: "REQUEST_ABORTED",
    retryable: false
  });
}
function transportFailure(policy, cause, timedOut) {
  const reason = timedOut ? `no response within ${REQUEST_TIMEOUT_MS / 1e3}s` : cause instanceof Error ? cause.message : "network request failed";
  if (policy === "write") {
    return new FartherShoreTransportError(
      `No complete response was received after sending the request (${reason}); the server may or may not have applied it.`,
      cause,
      { code: OUTCOME_UNKNOWN_CODE, retryable: false, outcomeUnknown: true }
    );
  }
  return new FartherShoreTransportError(
    timedOut ? `Request timed out (${reason}).` : `Network error: ${reason}.`,
    cause,
    {
      code: timedOut ? "TIMEOUT" : "NETWORK_ERROR",
      retryable: policy === "read"
    }
  );
}
async function discardBody(res) {
  try {
    await res.body?.cancel();
  } catch {
  }
}
function untilAborted(promise, signal) {
  if (!signal) return promise;
  const abortError = () => signal.reason instanceof Error ? signal.reason : new Error("Aborted");
  if (signal.aborted) {
    promise.catch(() => {
    });
    return Promise.reject(abortError());
  }
  return new Promise((resolve, reject) => {
    const onAbort = () => reject(abortError());
    signal.addEventListener("abort", onAbort, { once: true });
    promise.then(
      (value) => {
        signal.removeEventListener("abort", onAbort);
        resolve(value);
      },
      (error) => {
        signal.removeEventListener("abort", onAbort);
        reject(
          error instanceof Error ? error : new Error("The response could not be read.", { cause: error })
        );
      }
    );
  });
}
var INVALID_RESPONSE_CODE = "INVALID_RESPONSE";
function isResponseLike(value) {
  return typeof value === "object" && value !== null && typeof value.status === "number";
}
function invalidResponse(policy, value) {
  const message = "The request did not receive a valid HTTP response.";
  if (policy === "write") {
    return new FartherShoreError(
      `${message} The server may or may not have applied it.`,
      0,
      {
        code: INVALID_RESPONSE_CODE,
        retryable: false,
        retryDisposition: "reconcile_before_repeat",
        outcomeUnknown: true,
        cause: value
      }
    );
  }
  return new FartherShoreError(message, 0, {
    code: INVALID_RESPONSE_CODE,
    retryable: true,
    cause: value
  });
}
function isRetryableReadFailure(error, res, policy, ctx) {
  return res.ok && policy === "read" && !ctx.callerAborted() && error instanceof FartherShoreError && [RESPONSE_UNREADABLE_CODE, "TIMEOUT", "NETWORK_ERROR"].includes(
    error.code ?? ""
  );
}
async function readBody(res, policy, ctx, parse) {
  try {
    return await untilAborted(parse(res), ctx.signal);
  } catch (error) {
    if (ctx.signal?.aborted) void discardBody(res);
    if (error instanceof SyntaxError && policy !== "write") throw error;
    if (ctx.callerAborted() && policy !== "write")
      throw requestAbortedError(error);
    throw unreadableResponse(res.status, policy, error, ctx.timedOut());
  }
}
function unreadableResponse(status, policy, cause, timedOut) {
  const reason = timedOut ? `did not finish within ${REQUEST_TIMEOUT_MS / 1e3}s` : "could not be read";
  if (policy === "write") {
    return new FartherShoreError(
      `The server answered HTTP ${status}, but its response ${reason}; the change may have been applied.`,
      status,
      {
        code: status >= 300 ? OUTCOME_UNKNOWN_CODE : RESPONSE_UNREADABLE_CODE,
        retryable: false,
        retryDisposition: "reconcile_before_repeat",
        outcomeUnknown: true,
        cause
      }
    );
  }
  if (timedOut) return transportFailure(policy, cause, true);
  return new FartherShoreError(
    `The server answered HTTP ${status}, but its response ${reason}.`,
    status,
    { code: RESPONSE_UNREADABLE_CODE, retryable: policy === "read", cause }
  );
}
function readErrorBody(res, ctx, policy) {
  return readBody(res, policy, ctx, (r) => r.json()).then((parsed) => parsed ?? null).catch((error) => {
    if (error instanceof SyntaxError || error instanceof Error && error.cause instanceof SyntaxError || // Definitive non-5xx write headers retain their refusal authority even
    // when the error body disconnects, times out, or the caller cancels.
    policy === "write" && res.status < 500)
      return null;
    throw error;
  });
}
function httpError(res, policy, parsed) {
  const envelope = errorEnvelopeOf(parsed);
  if (isUnknownWriteOutcome(policy, res.status, envelope)) {
    return outcomeUnknownError(
      res.status,
      envelope,
      res.statusText,
      parsed,
      res.headers
    );
  }
  const message = envelope?.message ?? res.statusText;
  if (isAnalyticsErrorCode(envelope?.code) && isAnalyticsErrorDetails(envelope?.details)) {
    return new AnalyticsQueryError(message, res.status, {
      code: envelope.code,
      details: envelope.details,
      headers: res.headers,
      param: envelope.param,
      retryable: envelope.retryable,
      retryDisposition: envelope.retryDisposition,
      requestId: envelope.requestId
    });
  }
  return new FartherShoreError(message, res.status, {
    ...res.headers ? { headers: res.headers } : {},
    code: envelope?.code,
    param: envelope?.param,
    // The server folds compiler `errors`/`warnings` into `error.details`;
    // `diagnosticsOf` keeps the TOP-LEVEL sibling arrays readable too.
    details: envelope?.details ?? diagnosticsOf(parsed),
    retryable: envelope?.retryable,
    retryDisposition: envelope?.retryDisposition,
    requestId: envelope?.requestId
  });
}
var REDIRECT_NOT_FOLLOWED = "REDIRECT_NOT_FOLLOWED";
function isRedirect(res) {
  return res.type === "opaqueredirect" || res.status >= 300 && res.status < 400;
}
function redirectError(res, policy) {
  const location = res.headers?.get?.("location") ?? null;
  return new FartherShoreError(
    `The API answered with a redirect${location ? ` to ${location}` : ""}; redirects are not followed.`,
    res.status,
    {
      code: REDIRECT_NOT_FOLLOWED,
      details: { location },
      ...res.headers ? { headers: res.headers } : {},
      retryable: false,
      ...policy === "read" ? {} : {
        outcomeUnknown: true,
        retryDisposition: "reconcile_before_repeat"
      }
    }
  );
}
function readJson(res, policy, ctx) {
  if (res.status === 204) return Promise.resolve(void 0);
  return readBody(res, policy, ctx, (r) => r.json());
}
function callerHeaders(headers) {
  const out = {};
  for (const [name, value] of Object.entries(headers ?? {}))
    if (name.toLowerCase() !== "authorization") out[name] = value;
  return out;
}
function mergeHeaders(...records) {
  const byName = /* @__PURE__ */ new Map();
  for (const record of records)
    for (const [name, value] of Object.entries(record))
      byName.set(name.toLowerCase(), [name, value]);
  return Object.fromEntries(byName.values());
}
function queryString(query) {
  if (!query) return "";
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === void 0) continue;
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      params.append(key, String(value));
    } else {
      for (const entry of value) params.append(key, entry);
    }
  }
  const encoded = params.toString();
  return encoded ? `?${encoded}` : "";
}
function createTransport(options) {
  const configuredAttempts = options.retry?.attempts ?? DEFAULT_MAX_ATTEMPTS;
  if (!Number.isInteger(configuredAttempts)) {
    throw new TypeError(
      `retry.attempts must be a whole number, got ${String(configuredAttempts)}`
    );
  }
  const maxAttempts = Math.max(1, configuredAttempts);
  const sleep = options.retry?.sleep ?? defaultSleep;
  const surface = options.surface;
  const clientHeader = options.clientInfo ? `${SDK_PRODUCT} ${options.clientInfo}` : SDK_PRODUCT;
  const credentials = options.credentials;
  const doFetch = (input, init) => (options.fetch ?? globalThis.fetch)(input, init);
  function baseHeaders() {
    return {
      [SURFACE_HEADER]: surface,
      [CLIENT_HEADER]: clientHeader,
      ...options.cliVersion ? { "x-farthershore-cli-version": options.cliVersion } : {}
    };
  }
  async function fetchWithRetry(url, init, policy, consume, retryEnabled = true) {
    const callerSignal = init.signal ?? void 0;
    const attempts = retryEnabled ? maxAttempts : 1;
    for (let attempt = 1; ; attempt++) {
      const lastAttempt = attempt >= attempts;
      const controller = new AbortController();
      const requestSignal = callerSignal ? AbortSignal.any([controller.signal, callerSignal]) : controller.signal;
      const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
      const ctx = {
        signal: requestSignal,
        timedOut: () => controller.signal.aborted,
        callerAborted: () => callerSignal?.aborted === true
      };
      let failure;
      let retryAfter = null;
      let refusedWrite;
      try {
        const res = await fetchOnce(
          url,
          { ...init, signal: requestSignal },
          policy,
          ctx
        );
        if (res instanceof FartherShoreError) {
          if (policy !== "read" || lastAttempt) throw res;
          failure = res;
        } else {
          const outcome = await settleResponse(
            res,
            policy,
            ctx,
            consume,
            lastAttempt
          );
          if ("value" in outcome) return outcome.value;
          failure = outcome.failure;
          retryAfter = outcome.retryAfter;
          if (outcome.refused && policy === "write") refusedWrite = failure;
        }
      } finally {
        clearTimeout(timer);
      }
      if (lastAttempt) throw failure;
      try {
        await sleep(backoffMs(attempt, retryAfter), callerSignal);
      } catch (sleepError) {
        if (refusedWrite) throw refusedWrite;
        throw requestAbortedError(sleepError);
      }
    }
  }
  async function settleResponse(res, policy, ctx, consume, lastAttempt) {
    let parsedRetryBody = null;
    if (!lastAttempt && await shouldRetryResponse(res, policy, (body) => {
      parsedRetryBody = body;
    })) {
      const failure = httpError(res, policy, parsedRetryBody);
      const retryAfter = res.headers?.get?.("retry-after") ?? null;
      await discardBody(res);
      return { failure, retryAfter, refused: true };
    }
    try {
      return { value: await consume(res, ctx) };
    } catch (error) {
      if (lastAttempt || !isRetryableReadFailure(error, res, policy, ctx))
        throw error;
      await discardBody(res);
      return { failure: error, retryAfter: null, refused: false };
    }
  }
  async function fetchOnce(url, init, policy, ctx) {
    let fetched;
    try {
      fetched = await doFetch(url, init);
    } catch (err) {
      if (ctx.callerAborted()) throw requestAbortedError(err);
      return transportFailure(policy, err, ctx.timedOut());
    }
    if (isResponseLike(fetched)) return fetched;
    if (ctx.callerAborted()) throw requestAbortedError(fetched);
    return invalidResponse(policy, fetched);
  }
  function send2(url, init, policy, parse, retryEnabled = true) {
    return fetchWithRetry(
      url,
      init,
      policy,
      async (res, ctx) => {
        if (init.redirect === "manual" && isRedirect(res)) {
          await discardBody(res);
          throw redirectError(res, policy);
        }
        if (!res.ok)
          throw httpError(res, policy, await readErrorBody(res, ctx, policy));
        return parse(res, ctx);
      },
      retryEnabled
    );
  }
  const credentialContext = {
    organizationId: options.organizationId,
    requiredOrganizationId: options.requiredOrganizationId,
    async sendJson(method, path2, init, policy) {
      return send2(
        `${options.baseUrl}${path2}`,
        {
          method,
          headers: { ...init.headers, ...baseHeaders() },
          body: init.body,
          signal: init.signal
        },
        policy,
        async (res, ctx) => {
          const data = await readJson(res, policy, ctx);
          return { data, headers: res.headers, receivedAt: Date.now() };
        },
        init.retry !== "none"
      );
    }
  };
  async function authorized({ signal, retry }, run) {
    const lookupRetry = retry === "none" ? { retry: "none" } : {};
    const grant = requireOrganization(
      await credentials.getAccessToken({
        signal,
        context: credentialContext,
        ...lookupRetry
      })
    );
    try {
      return await run(authHeaders(grant));
    } catch (error) {
      if (credentials.refreshable !== true || !(error instanceof FartherShoreError) || error.status !== 401) {
        throw error;
      }
      const fresh = requireOrganization(
        await credentials.getAccessToken({
          signal,
          forceRefresh: true,
          rejectedToken: grant.token,
          context: credentialContext,
          ...lookupRetry
        })
      );
      return run(authHeaders(fresh));
    }
  }
  function requireOrganization(grant) {
    const required = options.requiredOrganizationId;
    if (required && grant.organizationId !== void 0 && grant.organizationId !== required) {
      throw new FartherShoreError(
        "The credential organization does not own the business linked to this directory.",
        409,
        { code: "AUTH_ORGANIZATION_LINK_MISMATCH" }
      );
    }
    return grant;
  }
  function authHeaders(grant) {
    return { Authorization: `Bearer ${grant.token}`, ...grant.headers };
  }
  function request(method, target, body, reqOpts) {
    const path2 = withoutFragment(target);
    const finalPath = reqOpts?.dryRun ? withDryRun(path2) : path2;
    const policy = retryPolicyFor(method, path2, reqOpts);
    const signal = reqOpts?.signal;
    return authorized(
      { signal, retry: reqOpts?.retry },
      (auth) => send2(
        `${options.baseUrl}${finalPath}`,
        {
          method,
          headers: mergeHeaders(
            { "Content-Type": "application/json" },
            baseHeaders(),
            callerHeaders(reqOpts?.headers),
            auth
          ),
          // Any defined JSON value is a body — `false`, `0`, `""` and
          // `null` included; only `undefined` means "no body".
          body: body === void 0 ? void 0 : JSON.stringify(body),
          signal
        },
        policy,
        // A successful HEAD has no body to parse.
        (res, ctx) => method.toUpperCase() === "HEAD" ? discardBody(res).then(() => void 0) : readJson(res, policy, ctx),
        reqOpts?.retry !== "none"
      )
    );
  }
  function requestRaw(method, target, body, contentType, reqOpts) {
    const path2 = withoutFragment(target);
    const finalPath = reqOpts?.dryRun ? withDryRun(path2) : path2;
    const policy = retryPolicyFor(method, path2, reqOpts);
    const signal = reqOpts?.signal;
    return authorized(
      { signal, retry: reqOpts?.retry },
      (auth) => send2(
        `${options.baseUrl}${finalPath}`,
        {
          method,
          headers: mergeHeaders(
            { "Content-Type": contentType },
            baseHeaders(),
            callerHeaders(reqOpts?.headers),
            auth
          ),
          body,
          signal
        },
        policy,
        (res, ctx) => readJson(res, policy, ctx),
        reqOpts?.retry !== "none"
      )
    );
  }
  function requestText(method, target, reqOpts) {
    const path2 = withoutFragment(target);
    const finalPath = reqOpts?.dryRun ? withDryRun(path2) : path2;
    const policy = retryPolicyFor(method, path2, reqOpts);
    const signal = reqOpts?.signal;
    return authorized(
      { signal, retry: reqOpts?.retry },
      (auth) => send2(
        `${options.baseUrl}${finalPath}`,
        {
          method,
          headers: mergeHeaders(
            baseHeaders(),
            callerHeaders(reqOpts?.headers),
            auth
          ),
          signal
        },
        policy,
        (res, ctx) => readBody(res, policy, ctx, (r) => r.text()),
        reqOpts?.retry !== "none"
      )
    );
  }
  function raw(method, target, rawOpts) {
    const path2 = withoutFragment(target);
    const query = queryString(rawOpts?.query);
    const withQueryPath = query ? `${path2}${path2.includes("?") ? `&${query.slice(1)}` : query}` : path2;
    const finalPath = rawOpts?.dryRun ? withDryRun(withQueryPath) : withQueryPath;
    const policy = retryPolicyFor(method, withQueryPath, rawOpts);
    const signal = rawOpts?.signal;
    const hasBody = rawOpts?.body !== void 0;
    return authorized(
      { signal, retry: rawOpts?.retry },
      (auth) => send2(
        `${options.baseUrl}${finalPath}`,
        {
          method,
          headers: mergeHeaders(
            hasBody ? { "Content-Type": "application/json" } : {},
            baseHeaders(),
            callerHeaders(rawOpts?.headers),
            auth
          ),
          body: hasBody ? JSON.stringify(rawOpts.body) : void 0,
          signal,
          // Caller headers ride on raw requests: a redirect is answered as
          // an error, never followed to another location with them.
          redirect: "manual"
        },
        policy,
        async (res, ctx) => {
          if (res.status === 204)
            return { status: 204, headers: res.headers, data: void 0 };
          const text = await readBody(res, policy, ctx, (r) => r.text());
          let data = text;
          const type = (res.headers?.get?.("content-type") ?? "").toLowerCase();
          if (type.includes("json") && text.length > 0) {
            try {
              data = JSON.parse(text);
            } catch {
              data = text;
            }
          }
          return { status: res.status, headers: res.headers, data };
        },
        rawOpts?.retry !== "none"
      )
    );
  }
  async function selectedOrganizationId(opts) {
    if (credentials.selectedOrganizationId)
      return credentials.selectedOrganizationId(
        credentialContext,
        opts?.signal,
        opts?.retry === "none" ? { retry: "none" } : void 0
      );
    return options.organizationId ?? options.requiredOrganizationId;
  }
  function listOrganizations(opts) {
    if (!credentials.listOrganizations) {
      return Promise.reject(
        new FartherShoreError(
          "Organization switching requires a sign-in.",
          400,
          { code: "AUTH_ORGANIZATION_UNAVAILABLE" }
        )
      );
    }
    return credentials.listOrganizations(
      credentialContext,
      opts?.signal,
      opts?.retry === "none" ? { retry: "none" } : void 0
    );
  }
  return Object.freeze({
    baseUrl: options.baseUrl,
    credentialKind: credentials.kind,
    request,
    requestRaw,
    requestText,
    raw,
    selectedOrganizationId,
    listOrganizations
  });
}

// src/credentials.ts
var ORGANIZATION_HEADER = "x-farthershore-organization-id";
function bearerCredentials(token) {
  return Object.freeze({
    kind: "bearer",
    refreshable: false,
    getAccessToken: () => Promise.resolve({ token })
  });
}
function consumerCredentials(input) {
  const headers = Object.freeze({
    "x-environment-id": input.environmentId,
    "x-fs-organization-id": input.organizationId
  });
  return Object.freeze({
    kind: "consumer",
    refreshable: false,
    getAccessToken: () => Promise.resolve({
      token: input.token,
      organizationId: input.organizationId,
      headers
    }),
    selectedOrganizationId: () => Promise.resolve(input.organizationId)
  });
}
function requestAborted(cause) {
  return new FartherShoreTransportError("Request aborted", cause, {
    code: "REQUEST_ABORTED",
    retryable: false
  });
}
function once(lookUp) {
  let shared = null;
  return async (signal, options) => {
    try {
      signal?.throwIfAborted();
    } catch (error) {
      throw requestAborted(error);
    }
    if (!shared) {
      const started = lookUp(options);
      shared = started;
      started.catch(() => {
        if (shared === started) shared = null;
      });
    }
    try {
      return await untilAborted(shared, signal);
    } catch (error) {
      if (signal?.aborted) throw requestAborted(error);
      throw error;
    }
  };
}
function linkMismatch() {
  return new FartherShoreError(
    "The credential organization does not own the business linked to this directory.",
    409,
    { code: "AUTH_ORGANIZATION_LINK_MISMATCH" }
  );
}
function oneSelection(preset) {
  let bound;
  return (context) => {
    const selection = JSON.stringify([
      context.organizationId ?? null,
      context.requiredOrganizationId ?? null
    ]);
    bound ??= selection;
    if (bound !== selection || preset !== void 0 && context.organizationId !== void 0 && context.organizationId !== preset)
      throw new FartherShoreError(
        "This credential source is already in use for another organization. Create a separate credential source for each organization you act in.",
        400,
        { code: "CREDENTIAL_SOURCE_ORGANIZATION_CONFLICT" }
      );
  };
}
function readOwnOrganization(context, token, options) {
  return context.sendJson(
    "GET",
    "/agent/v1/whoami",
    {
      headers: { Authorization: `Bearer ${token}` },
      ...options?.retry === "none" ? { retry: "none" } : {}
    },
    "read"
  ).then(({ data }) => data.organizationId || void 0);
}
function accessTokenCredentials(token) {
  const sameSelection = oneSelection(void 0);
  let lookupContext;
  const ownOrganization = once(
    (options) => readOwnOrganization(lookupContext, token, options).catch(
      (error) => {
        if (error instanceof FartherShoreError && error.status === 403)
          return void 0;
        throw error;
      }
    )
  );
  const own = (context, signal, options) => {
    sameSelection(context);
    lookupContext ??= context;
    return ownOrganization(signal, options);
  };
  return Object.freeze({
    kind: "access_token",
    refreshable: false,
    async getAccessToken({
      context,
      signal,
      retry
    }) {
      sameSelection(context);
      const required = context.requiredOrganizationId;
      const organizationId = required ? await own(context, signal, retry === "none" ? { retry } : void 0) : void 0;
      if (organizationId !== void 0 && organizationId !== required)
        throw linkMismatch();
      if (required && organizationId === void 0 && context.organizationId !== void 0 && context.organizationId !== required)
        throw linkMismatch();
      const sent = required && organizationId === void 0 ? required : context.organizationId ?? required;
      return {
        token,
        ...organizationId ? { organizationId } : {},
        ...sent ? { headers: { [ORGANIZATION_HEADER]: sent } } : {}
      };
    },
    async selectedOrganizationId(context, signal, options) {
      return await own(context, signal, options) ?? context.organizationId ?? context.requiredOrganizationId;
    }
  });
}
function signInCredentials(token, options = {}) {
  const renewable = typeof token === "function";
  const currentToken = renewable ? token : () => Promise.resolve(token);
  const preset = options.organizationId;
  const sameSelection = oneSelection(preset);
  async function withToken(signal, run) {
    const sent = await currentToken({ signal });
    try {
      return await run(sent);
    } catch (error) {
      if (!renewable || !(error instanceof FartherShoreError) || error.status !== 401)
        throw error;
      const renewed = await currentToken({ rejected: sent, signal });
      if (renewed === sent) throw error;
      return run(renewed);
    }
  }
  async function listOrganizations(context, signal, lookup) {
    const { data } = await withToken(
      signal,
      (sent) => context.sendJson(
        "GET",
        "/auth/cli/organizations",
        {
          headers: { Authorization: `Bearer ${sent}` },
          signal,
          ...lookup?.retry === "none" ? { retry: "none" } : {}
        },
        "read"
      )
    );
    return data;
  }
  async function decide(context, lookup) {
    const required = context.requiredOrganizationId;
    if (preset !== void 0) {
      if (required && preset !== required) throw linkMismatch();
      return preset;
    }
    const selector = context.organizationId ?? required;
    if (!selector) {
      const own = await withToken(
        void 0,
        (sent) => readOwnOrganization(context, sent, lookup)
      );
      if (!own)
        throw new FartherShoreError(
          "No organization is available for this sign-in.",
          404,
          { code: "AUTH_ORGANIZATION_NOT_FOUND", param: "organization" }
        );
      return own;
    }
    const available = await listOrganizations(context, void 0, lookup);
    const matches = available.organizations.filter(
      (organization2) => organization2.id === selector || organization2.slug === selector
    );
    if (matches.length !== 1) {
      throw new FartherShoreError(
        `Organization '${selector}' is not available.`,
        404,
        { code: "AUTH_ORGANIZATION_NOT_FOUND", param: "organization" }
      );
    }
    const selected = matches[0];
    if (required && selected.id !== required) {
      throw new FartherShoreError(
        "The requested organization does not own the business linked to this directory.",
        409,
        { code: "AUTH_ORGANIZATION_LINK_MISMATCH" }
      );
    }
    return selected.id;
  }
  let decisionContext;
  const decided = once((lookup) => decide(decisionContext, lookup));
  async function organization(context, signal, lookup) {
    sameSelection(context);
    decisionContext ??= context;
    return decided(signal, lookup);
  }
  return Object.freeze({
    kind: "sign_in",
    // Only a sign-in the caller can renew is worth a second try after a 401.
    refreshable: renewable,
    async getAccessToken(request) {
      const { context, signal } = request;
      const organizationId = await organization(
        context,
        signal,
        request.retry === "none" ? { retry: "none" } : void 0
      );
      const renewing = request.forceRefresh === true && request.rejectedToken !== void 0;
      const sent = await currentToken(
        renewing ? { rejected: request.rejectedToken, signal } : { signal }
      );
      if (renewing && sent === request.rejectedToken) {
        throw new FartherShoreError("Unauthorized", 401, {
          code: "UNAUTHORIZED"
        });
      }
      return {
        token: sent,
        organizationId,
        headers: { [ORGANIZATION_HEADER]: organizationId }
      };
    },
    listOrganizations,
    selectedOrganizationId: organization
  });
}

// src/runtime-tunnels.ts
function createRuntimeTunnelClient(opts) {
  const transport = createTransport({
    baseUrl: opts.apiUrl,
    credentials: bearerCredentials(opts.secretKey),
    surface: opts.surface ?? "sdk",
    ...opts.fetch ? { fetch: opts.fetch } : {},
    ...opts.clientInfo ? { clientInfo: opts.clientInfo } : {},
    ...opts.cliVersion ? { cliVersion: opts.cliVersion } : {}
  });
  return {
    async bootstrap(target) {
      const res = await transport.raw("POST", "/v1/runtime/bootstrap", {
        body: { target },
        retry: "none"
      });
      return res.data ?? {};
    },
    async prepareRule(input) {
      const res = await transport.raw("POST", "/v1/runtime/rules/prepare", {
        headers: { "idempotency-key": input.idempotencyKey },
        body: {
          networkId: input.networkId,
          target: input.target,
          localTargetUrl: input.localTargetUrl
        },
        retry: "none"
      });
      return res.data ?? {};
    },
    async removeRule(input) {
      const res = await transport.raw("POST", "/v1/runtime/rules/remove", {
        body: {
          networkId: input.networkId,
          ruleId: input.ruleId,
          identity: input.identity
        },
        retry: "none"
      });
      return res.data ?? {};
    },
    async issueEphemeralRelayGrant(target) {
      const res = await transport.raw(
        "POST",
        "/v1/runtime/ephemeral-relay/connect-grant",
        {
          body: { target },
          retry: "none"
        }
      );
      return res.data ?? {};
    },
    raw: (method, path2, rawOpts) => transport.raw(method, path2, rawOpts)
  };
}

// src/base-url.ts
function withTrailingSlash(baseUrl) {
  let end = baseUrl.length;
  while (end > 0 && baseUrl.charCodeAt(end - 1) === 47) end--;
  return `${baseUrl.slice(0, end)}/`;
}

// src/search-docs.ts
var DOCS_KINDS = Object.freeze([
  "guide",
  "how-to",
  "concept",
  "operation",
  "command",
  "symbol",
  "reference"
]);
var DOCS_SEARCH_TIMEOUT_MS = 2e4;
var PAGE_PATH = /^[a-z0-9][a-z0-9-]*(?:\/[a-z0-9][a-z0-9-]*)*$/;
function resultOf(value) {
  if (!value || typeof value !== "object") return null;
  const hit = value;
  if (typeof hit.page !== "string" || hit.page.length > 120 || !PAGE_PATH.test(hit.page) || typeof hit.title !== "string" || typeof hit.excerpt !== "string")
    return null;
  const kind = DOCS_KINDS.find((candidate) => candidate === hit.kind);
  return {
    page: hit.page,
    title: hit.title,
    ...typeof hit.section === "string" || hit.section === null ? { section: hit.section } : {},
    ...typeof hit.collection === "string" ? { collection: hit.collection } : {},
    ...kind ? { kind } : {},
    excerpt: hit.excerpt,
    methods: Array.isArray(hit.methods) ? hit.methods.filter(
      (m) => typeof m === "string" && m.length <= 200
    ) : []
  };
}
async function searchDocs(options) {
  const fetchImpl = options.fetch ?? globalThis.fetch;
  let url;
  try {
    url = new URL("platform/docs/search", withTrailingSlash(options.baseUrl));
  } catch {
    return { ok: false, reason: "unavailable" };
  }
  url.searchParams.set("q", options.query);
  if (options.limit !== void 0)
    url.searchParams.set("limit", String(options.limit));
  if (options.collection !== void 0)
    url.searchParams.set("collection", options.collection);
  if (options.kind !== void 0) url.searchParams.set("kind", options.kind);
  const timeout = AbortSignal.timeout(DOCS_SEARCH_TIMEOUT_MS);
  let response;
  try {
    response = await fetchImpl(url.toString(), {
      method: "GET",
      headers: { accept: "application/json" },
      credentials: "omit",
      redirect: "error",
      signal: options.signal ? AbortSignal.any([options.signal, timeout]) : timeout
    });
  } catch {
    return { ok: false, reason: "unavailable" };
  }
  if (response.status === 400) {
    await response.body?.cancel();
    return { ok: false, reason: "invalid" };
  }
  if (response.status === 429) {
    await response.body?.cancel();
    const header = response.headers.get("retry-after")?.trim();
    const seconds = header && /^\d+$/.test(header) ? Number(header) : NaN;
    return Number.isFinite(seconds) ? { ok: false, reason: "limited", retryAfterSeconds: seconds } : { ok: false, reason: "limited" };
  }
  if (response.status !== 200) {
    await response.body?.cancel();
    return { ok: false, reason: "unavailable" };
  }
  let body;
  try {
    body = await response.json();
  } catch {
    return { ok: false, reason: "unavailable" };
  }
  const listed = body && typeof body === "object" ? body.results : void 0;
  if (!Array.isArray(listed)) return { ok: false, reason: "unavailable" };
  const results = [];
  for (const value of listed) {
    const result = resultOf(value);
    if (!result) return { ok: false, reason: "unavailable" };
    results.push(result);
  }
  return { ok: true, results };
}

// src/outdated/highlights.ts
var TRACKED_PACKAGES = [
  {
    id: "business_sdk",
    name: "Business SDK",
    packageName: "@farthershore/business",
    since: "4.0.0",
    highlights: {
      "4.0.0": {
        summary: "plans are built from offerings, pricing, included amounts and top-ups",
        breaking: [
          "plan kinds (free, prepaid, exhaustion, display, rail) are removed: describe each plan with offerings, pricing, included amounts and top-ups",
          "spend caps, volume tiers and backend-quoted rates are removed"
        ]
      },
      "5.0.0": {
        summary: "removes promos, referrals, billOn4xx and minimum monthly spend",
        breaking: [
          "fs.promo and fs.referral are removed: use fs.included for included amounts",
          "billOn4xx is removed: by default only successful responses are billed",
          "minimum monthly spend (minMonthlySpendCents) is removed"
        ]
      },
      "5.1.0": {
        summary: "names for credit units (display on usageUnit.credits), and the one free plan no longer needs floor: true",
        breaking: [
          "the credit unit name is no longer a platform setting (business update --usage-unit-label and usageUnitLabel are removed): declare it with usageUnit.credits(key, { display })",
          "the diagnostic INVALID_USAGE_UNIT_LABEL is renamed INVALID_USAGE_UNIT_DISPLAY"
        ]
      },
      "5.1.1": {
        summary: "build problems say what is wrong and carry a suggested fix",
        breaking: []
      },
      "5.2.0": {
        summary: "a trial can be capped at the plan's included usage (the default) or give unlimited usage (lifecycle.trialUsage)",
        breaking: []
      },
      "5.3.0": {
        summary: "prefix rules (fs.routes) and exclusions (fs.unserved) cover your API from its spec, and a spec operation no rule covers fails the build",
        breaking: [
          "a TypeScript helper that forwards a generic path to fs.route no longer type-checks: forward it widened, fs.route(path as string, options)"
        ]
      },
      "5.3.1": {
        summary: "every builder's reference comment has a complete example, and fs.routes and fs.unserved are documented",
        breaking: []
      },
      "5.3.3": {
        summary: "refreshes bundled validation without changing business declarations",
        breaking: []
      },
      "5.4.0": {
        summary: "rejects non-canonical route paths and any case of the reserved /_fs prefix",
        breaking: [
          "Route paths and selectors with empty, `.` or `..` segments, or a first segment of `_fs` in any case, now fail the build; write canonical paths outside the platform prefix."
        ]
      },
      "5.5.1": {
        summary: "clarifies money units and plan capacity limits in the reference comments",
        breaking: []
      },
      "5.6.0": {
        summary: "declares background usage with fs.backgroundUsage: usage your backend reports with no request behind it",
        breaking: [
          "Rename route actions that start with `background.` before building."
        ]
      },
      "5.5.0": {
        summary: "adds analytics privacy classes for dimensions, subject IDs and measure context",
        breaking: [
          "Rename identifiers that look like credentials or email addresses before building."
        ]
      },
      "5.3.2": {
        summary: "a permission group gates only the operations you put in it, even when another method shares the same path",
        breaking: []
      }
    }
  },
  {
    id: "frontend_sdk",
    name: "Frontend SDK",
    packageName: "@farthershore/farthershore-js",
    since: "0.41.0",
    highlights: {
      "0.41.0": {
        summary: "shows usage-unit balances and prices in any currency",
        breaking: [
          "a plan describes its parts instead of a kind: Plan.kind, the spend cap control and the minimum spend helpers are removed",
          "per-request pricing display is removed"
        ]
      },
      "0.42.0": {
        summary: "standard legal pages, an analytics consent banner, customer data export and deletion, and purchase terms on plan cards",
        breaking: []
      },
      "0.43.0": {
        summary: "bill previews show retained allowances",
        breaking: ["the FROZEN allowance state is removed from BucketState"]
      },
      "0.44.0": {
        summary: "the page check also asks for the controls your business needs (the key list, a way to cancel, a usage view), and plans, keys, team, usage and billing come as parts you can arrange",
        breaking: [
          "PlansTable's renderRow is removed: compose Plans.Root with Plans.Grid",
          "BillingSummary's slots are removed: compose the Billing parts"
        ]
      },
      "0.45.0": {
        summary: "the page check also asks for a way to create an API key, and an access-request form needs the inbox that decides requests",
        breaking: []
      },
      "0.45.1": {
        summary: "a smaller install (no source maps), and a test user stays in the same workspace after a reload",
        breaking: []
      },
      "0.45.2": {
        summary: "Upgrade on the billing page follows the checkout link instead of staying on the page",
        breaking: []
      },
      "0.46.0": {
        summary: "the usage table shows each request's operation and status code, and currency balances round to cents",
        breaking: []
      },
      "0.47.0": {
        summary: "profile, organization switcher, subscriber status, trial, rate limit and access notice come as parts you can arrange; plan cards read one fact per line and say how a trial treats usage; legal and docs pages no longer flash raw text",
        breaking: [
          "the organization switcher's class hooks are renamed from app-orgswitch* to fs-org-switch*"
        ]
      },
      "0.47.1": {
        summary: "usage limits offer quantities by name, API keys never name a creator by an id, and the bill preview reads Charges by period",
        breaking: []
      },
      "0.47.2": {
        summary: "usage limits name every quantity, including measures the plan does not name",
        breaking: []
      },
      "0.47.3": {
        summary: "the package ships its own docs for coding agents, and the docs sidebar lists sections only under the open page",
        breaking: []
      },
      "0.48.0": {
        summary: "a plan change that waits for the end of the billing period reads as scheduled, with the date it takes effect, and the plan buttons gain onScheduled",
        breaking: [
          `the plans flow's outcome kind gains "scheduled": a switch over every outcome needs a case for it`
        ]
      },
      "0.49.0": {
        summary: "refusal codes name what happened rather than a part of the platform, and a write is resent once after either cold-start code",
        breaking: [
          "renamed refusal codes: code that branches on error.code or FS_DENY_CODES needs the new names, which the changelog lists",
          "FsDenyEnvelope.blockingConstraintId is removed"
        ]
      },
      "0.49.1": {
        summary: "a free plan's cancel reads as ending now instead of promising access until a period end",
        breaking: []
      },
      "0.50.0": {
        summary: "resource calls use /_fs/resources, so your own /resources routes reach your backend",
        breaking: [
          "earlier versions stop reaching resources (client.resources, the resource hooks, ResourcesPanel): update to this version and rebuild your frontend"
        ]
      },
      "0.50.1": {
        summary: "the persona sign-in hint names the CLI's current command, farthershore personas login",
        breaking: []
      },
      "0.51.0": {
        summary: "docs navigation groups start expanded; a group the reader collapses stays collapsed until they open one of its pages",
        breaking: [
          "useOpenGroups() returns { isGroupOpen, toggleGroup } instead of { openGroups, toggleGroup }"
        ]
      },
      "0.51.1": {
        summary: "the package is MIT licensed and ships its license file",
        breaking: []
      },
      "0.52.0": {
        summary: "code in your docs is highlighted in any language, and a code tab in a language you did not declare finds the closest one you did",
        breaking: []
      },
      "0.53.0": {
        summary: "keyboard focus survives every confirm step and dialog, and actions, failures and copies are announced to screen readers",
        breaking: [
          'the organization switcher is a disclosure: update selectors on [role="listbox"] or [role="option"] to its group and plain buttons'
        ]
      },
      "0.54.0": {
        summary: "loading text is announced, a late answer never moves focus from where your customer is, and role and permission controls explain themselves",
        breaking: []
      },
      "0.54.1": {
        summary: "a malformed permission (an empty action, a starred subject or an empty string) grants and requires nothing, the same rule as every other SDK",
        breaking: []
      },
      "0.55.0": {
        summary: "identifies recent usage events that count toward metered usage",
        breaking: []
      },
      "0.55.1": {
        summary: "1-day, 7-day and 30-day usage ranges cover exact elapsed time across daylight saving changes",
        breaking: []
      },
      "0.55.2": {
        summary: "clarifies the reference comments for sign-in, data fetching and limit prompts",
        breaking: []
      },
      "0.56.0": {
        summary: "components share matching reads and refresh only what a write changed",
        breaking: [
          "aborting one caller's signal no longer cancels a read that other components share",
          "when a different account signs in behind one token provider, call invalidate({ accountChanged: true })"
        ]
      },
      "0.57.0": {
        summary: "usage limits accept a spend limit on the whole organization",
        breaking: []
      }
    }
  },
  {
    id: "backend_sdk",
    name: "Backend SDK",
    packageName: "@farthershore/backend",
    since: "0.24.0",
    highlights: {
      "0.24.0": {
        summary: "every request is verified, with no way to turn it off",
        breaking: [
          "the request-verification opt-outs are removed (initFromEnv verification, middleware always: false)"
        ]
      },
      "0.25.0": {
        summary: "each request carries its environment, one key verifies webhooks, and balance.low / balance.exhausted webhook events",
        breaking: [
          "the backend's credential is FS_SECRET_KEY: FS_RUNTIME_TOKEN is no longer read, and runtimeToken options and APIs are named secretKey (issued keys stay valid)",
          "ctx.report() takes unitsConsumed instead of creditUnitsConsumed",
          "backend-quoted pricing is removed: give the offering a per-call cost and report unitsConsumed",
          "webhook handlers no longer deduplicate and receive a second delivery argument",
          "request signing fixtures must be regenerated with this version"
        ]
      },
      "0.26.0": {
        summary: "webhooks are checked against the current environment exactly",
        breaking: []
      },
      "0.27.0": {
        summary: "caller context is verified by the request signature alone, with no context secret",
        breaking: [
          "verifyContext and the contextSecrets option are removed; FS_CONTEXT_SECRETS is no longer read",
          "testing: signContextToken and the context secret fixtures are replaced by encodeContextToken"
        ]
      },
      "0.28.0": {
        summary: "a limit refusal no longer names the platform rule behind it",
        breaking: [
          "FsDenyEnvelope.blockingConstraintId is removed: read limitClass, metric and decisionId instead"
        ]
      },
      "0.29.0": {
        summary: "createWebhookHandler accepts every delivery the platform sends: usage thresholds, plan changes without a pinned plan, and plans without a lineage",
        breaking: [
          'usage.threshold_reached threshold is a string ("0.8"), and subscription compiledPlanId and entitlement lineageId may be null: update code that reads them'
        ]
      },
      "0.30.0": {
        summary: "limit a runtime to production, one preview or every preview with initFromEnv({ environments }); requests for any other environment are refused",
        breaking: []
      },
      "0.31.0": {
        summary: "one vocabulary shared with the Go, Python and Rust SDKs, requirePrincipal, ctx.meterStream() for streamed responses, a logger option, and a new backend is served after one refresh",
        breaking: [
          "every error is a FartherShoreError: options the SDK cannot honour throw it with code invalid_configuration instead of TypeError",
          "FS_DEV_MODE is no longer read: build the dev runtime with createLocalDevRuntime() from /testing (createDevRuntimeFromEnv and devModeFromEnv are removed)",
          "renamed: SECRET_KEY_ENV, Transport, ReplayMode, ErrorCode, WebhookEventType, isWebhookEventType; SDK_LOCAL_ERROR_CODES, RESPONSE_METERING_ERROR_CODES, WEBHOOK_TEST_EVENT and WebhookVerifyFailure are removed",
          "a rejected secret key answers 401 invalid_token, and a parsed webhook body answers 400 raw_body_unavailable"
        ]
      },
      "0.31.2": {
        summary: "refreshes validation in testing helpers; runtime verification is unchanged",
        breaking: []
      },
      "0.32.0": {
        summary: "verifies platform signatures v2 for requests and webhooks: a certificate under a pinned platform root, naming this secret key",
        breaking: [
          "required with the platform release that sends v2 only: older SDKs refuse every request and webhook from it",
          "verifyRequest() takes keyId instead of jwks; JwksClient and the v1 signing helpers are removed",
          "createWebhookHandler() and verifyWebhook() take secretKey instead of fswh_ secrets; verifyWebhook() is async",
          "testing: memoryJwks and unreachableJwks are removed; signWebhookForTesting() is async and takes secretKey"
        ]
      },
      "0.33.0": {
        summary: "narrows public SDK error codes with isFartherShoreError()",
        breaking: []
      },
      "0.33.1": {
        summary: "fixes TypeScript declarations for @farthershore/backend/internal",
        breaking: []
      },
      "0.34.0": {
        summary: "fs.reportBackgroundUsage() reports usage that no request caused and says when the customer's work should stop",
        breaking: []
      },
      "0.31.1": {
        summary: "a malformed permission (an empty action, a starred subject or an empty string) grants and requires nothing, the same rule as every other SDK",
        breaking: []
      }
    }
  },
  {
    id: "cli",
    name: "CLI",
    packageName: "@farthershore/cli",
    since: "0.42.0",
    highlights: {
      "0.58.0": {
        summary: "structured analytics query commands replace legacy analytics verbs",
        breaking: [
          "analytics timeseries, latency, top and log are removed; use analytics query, catalog and activity"
        ]
      },
      "0.42.0": {
        summary: "works with the current sign-in checks",
        breaking: []
      },
      "0.43.0": {
        summary: "updates itself, and adds farthershore update",
        breaking: ["business rollback is removed"]
      },
      "0.44.0": {
        summary: "seller details, personal data export and legal status commands",
        breaking: []
      },
      "0.45.0": {
        summary: "connect a backend with one key, and redeliver webhooks",
        breaking: [
          "webhook endpoint output has pausedAt instead of disabledAt"
        ]
      },
      "0.46.0": {
        summary: "farthershore business release cuts the next release for you; skills bundle 4.0.4",
        breaking: []
      },
      "0.47.0": {
        summary: "farthershore validate checks your frontend against what your business sells",
        breaking: [
          "business update --usage-unit-label is removed: set display on the credit unit in business/"
        ]
      },
      "0.48.0": {
        summary: "farthershore outdated, sign-in through the browser kept in the system keychain, one kind of organization access token, and more analytics filters",
        breaking: [
          "sign in again with farthershore login: earlier sign-ins no longer work",
          "update every CLI on the machine: an earlier version cannot read a sign-in kept in the keychain",
          "farthershore code is removed",
          "token create needs --permissions, and token rotate and revoke need --yes",
          "analytics log returns 50 rows by default: pass --limit to change it"
        ]
      },
      "0.49.0": {
        summary: "browser sign-in that shows only the farthershore.com address, with no sign-in host or local IP on screen",
        breaking: []
      },
      "0.50.0": {
        summary: "validate says whether the business is valid, and validate --transition whether production can move to it, with the commands that fix each problem",
        breaking: [
          "validate no longer fails on problems moving production to the new definition: run validate --transition for those"
        ]
      },
      "0.51.0": {
        summary: "--secrets-file writes one-time secrets to a file instead of the output, and build and validate print how to fix a problem",
        breaking: []
      },
      "0.52.0": {
        summary: "command names follow Stripe's CLI: plural resource groups (businesses, webhooks) and snake_case compounds (promo_codes, access_tokens), with no hyphens",
        breaking: [
          "rename commands in scripts: business becomes businesses, env becomes environments, token becomes access_tokens, apply-timeline becomes timeline (see the CLI changelog for every rename); the old names have no aliases",
          "create, change and rotate access tokens, and administer the team, in the dashboard: those commands are removed"
        ]
      },
      "0.53.0": {
        summary: "backends scaffold --go scaffolds the Go API template, and outside a git repository the scaffold starts api/ as its own one-commit repository",
        breaking: []
      },
      "0.54.0": {
        summary: "skills install installs the latest skills release this CLI supports, so new skills no longer need a CLI release; --pinned installs the release the CLI was built with",
        breaking: []
      },
      "0.54.1": {
        summary: "farthershore outdated describes the frontend SDK release that highlights code in your docs in any language",
        breaking: []
      },
      "0.55.0": {
        summary: "backends scaffold keeps one root .gitignore in your repository: it adds the language's api/ entries there instead of copying the template's .gitignore into api/",
        breaking: []
      },
      "0.56.1": {
        summary: "refreshes bundled validation and package upgrade summaries",
        breaking: []
      },
      "0.57.0": {
        summary: "scaffolds named services in Node, Go, Python or Rust and routes chosen webhook events to one backend",
        breaking: []
      },
      "0.60.1": {
        summary: "agents and bulletins help says the Operator is retired",
        breaking: []
      },
      "0.61.0": {
        summary: "limits set --quantity spend --scope ORG sets a spending limit on the whole account",
        breaking: []
      },
      "0.60.0": {
        summary: "webhooks retry refuses ambiguous or impossible times instead of guessing a time zone",
        breaking: [
          "webhooks retry needs an ISO time with a time zone (2026-11-05T09:00:00Z) or a span (24h); bare dates and local times are refused."
        ]
      },
      "0.59.0": {
        summary: "webhook receivers verify deliveries with a secret key covering the environment; endpoints no longer have their own secret",
        breaking: [
          "webhooks rotate and webhooks listen --print-secret are removed, and webhooks create prints no secret"
        ]
      },
      "0.56.0": {
        summary: "login shows your setup and offers to connect GitHub (the one connection the CLI needs) and Stripe; new connect commands for each open the browser and wait",
        breaking: []
      }
    }
  }
];

// src/outdated/semver.ts
var VERSION = /^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/;
function parseVersion(value) {
  const match = VERSION.exec(value.trim());
  if (!match) return null;
  const [major, minor, patch] = [match[1], match[2], match[3]].map(Number);
  if (![major, minor, patch].every(Number.isSafeInteger)) return null;
  return {
    major,
    minor,
    patch,
    prerelease: match[4] ?? null
  };
}
function compareVersions(a, b) {
  const x = parseVersion(a);
  const y = parseVersion(b);
  if (!x || !y) return (x ? 1 : 0) - (y ? 1 : 0);
  for (const key of ["major", "minor", "patch"])
    if (x[key] !== y[key]) return x[key] - y[key];
  if (x.prerelease === y.prerelease) return 0;
  if (x.prerelease === null) return 1;
  if (y.prerelease === null) return -1;
  return comparePrerelease(x.prerelease, y.prerelease);
}
function comparePrerelease(a, b) {
  const x = a.split(".");
  const y = b.split(".");
  for (let i = 0; i < Math.min(x.length, y.length); i++) {
    const [p, q] = [x[i], y[i]];
    if (p === q) continue;
    const [pn, qn] = [/^\d+$/.test(p), /^\d+$/.test(q)];
    if (pn && qn)
      return p.length !== q.length ? p.length - q.length : p < q ? -1 : 1;
    if (pn) return -1;
    if (qn) return 1;
    return p < q ? -1 : 1;
  }
  return x.length - y.length;
}

// src/outdated/check.ts
var LOCATIONS = {
  business_sdk: ["business", ""],
  frontend_sdk: ["frontend", ""],
  backend_sdk: ["api", ""]
};
var DEPENDENCY_FIELDS = [
  "dependencies",
  "devDependencies",
  "optionalDependencies",
  "peerDependencies"
];
var UPDATE_FOLLOW_UP = {
  business_sdk: " && farthershore validate",
  frontend_sdk: " && farthershore validate",
  backend_sdk: "",
  cli: ""
};
function trackedPackage(id) {
  return TRACKED_PACKAGES.find((p) => p.id === id);
}
function file(location, name) {
  return location ? `${location}/${name}` : name;
}
function parseJsonObject(text) {
  try {
    const value = JSON.parse(text);
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}
function declaredRange(pkg, name) {
  for (const field of DEPENDENCY_FIELDS) {
    const deps = pkg[field];
    if (deps && typeof deps === "object" && !Array.isArray(deps)) {
      const range = deps[name];
      if (typeof range === "string") return range;
    }
  }
  return null;
}
function lockedVersion(lock, name) {
  const packages = lock.packages;
  if (packages && typeof packages === "object" && !Array.isArray(packages)) {
    const entry = packages[`node_modules/${name}`];
    const version = entry && typeof entry === "object" ? entry.version : void 0;
    if (typeof version === "string") return version;
  }
  const dependencies = lock.dependencies;
  if (dependencies && typeof dependencies === "object" && !Array.isArray(dependencies)) {
    const entry = dependencies[name];
    const version = entry && typeof entry === "object" ? entry.version : void 0;
    if (typeof version === "string") return version;
  }
  return null;
}
function rangeFloor(range) {
  const match = /^\s*(?:\^|~|>=|=|v)?\s*(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)\s*$/.exec(
    range
  );
  return match && parseVersion(match[1]) ? match[1] : null;
}
function isMajorJump(from, to) {
  if (to.major !== from.major) return true;
  return from.major === 0 && to.minor !== from.minor;
}
function describeUpdate(pkg, installed, latest) {
  const from = parseVersion(installed);
  const to = parseVersion(latest);
  const changes = Object.entries(pkg.highlights).filter(
    ([version]) => compareVersions(version, installed) > 0 && compareVersions(version, latest) <= 0
  ).sort(([a], [b]) => compareVersions(a, b)).map(([version, h]) => ({
    version,
    summary: h.summary,
    breaking: [...h.breaking]
  }));
  const known = Object.keys(pkg.highlights);
  const newestKnown = known.sort(compareVersions).at(-1);
  const seeChangelog = !newestKnown || compareVersions(latest, newestKnown) > 0 || compareVersions(installed, pkg.since) < 0;
  const anyBreaking = changes.some((c) => c.breaking.length > 0);
  let breaking;
  if (to.major !== from.major && from.major > 0) breaking = true;
  else if (isMajorJump(from, to)) breaking = anyBreaking || seeChangelog;
  else breaking = anyBreaking;
  return { update: breaking ? "breaking" : "safe", changes, seeChangelog };
}
function updateCommand(pkg, location, latest) {
  if (pkg.id === "cli") return "farthershore update";
  const prefix = location ? ` --prefix ${location}` : "";
  return `npm install${prefix} ${pkg.packageName}@${latest}${UPDATE_FOLLOW_UP[pkg.id]}`;
}
async function readInstalled(ports, pkg, location) {
  const manifestPath = file(location, "package.json");
  const lockPath = file(location, "package-lock.json");
  const manifestText = await ports.readRepoFile(manifestPath);
  if (manifestText === null) return null;
  const manifest = parseJsonObject(manifestText);
  if (!manifest)
    return {
      name: pkg.name,
      location,
      reason: `${manifestPath} is not valid JSON`
    };
  const range = declaredRange(manifest, pkg.packageName);
  if (range === null) return null;
  const lockText = await ports.readRepoFile(lockPath);
  if (lockText !== null) {
    const lock = parseJsonObject(lockText);
    const locked = lock ? lockedVersion(lock, pkg.packageName) : null;
    if (locked && parseVersion(locked))
      return { version: locked, from: "package-lock.json", notes: [] };
  }
  const floor = rangeFloor(range);
  if (!floor)
    return {
      name: pkg.name,
      location,
      reason: `${manifestPath} asks for "${range}", which names no version to compare, and ${lockPath} has none`
    };
  return {
    version: floor,
    from: "package.json",
    notes: [
      lockText === null ? `No ${lockPath}: compared the version in package.json ("${range}"). Run npm install there to record the exact version.` : `${lockPath} does not list ${pkg.packageName}: compared the version in package.json ("${range}").`
    ]
  };
}
function isSkipped(value) {
  return "reason" in value;
}
async function checkOutdated(ports) {
  const checks = [];
  const skipped = [];
  const latestCache = /* @__PURE__ */ new Map();
  const latest = (name) => {
    let lookup = latestCache.get(name);
    if (!lookup) {
      lookup = ports.latestVersion(name).catch(() => ({
        ok: false,
        reason: "the registry lookup failed"
      }));
      latestCache.set(name, lookup);
    }
    return lookup;
  };
  for (const id of Object.keys(LOCATIONS)) {
    const pkg = trackedPackage(id);
    for (const location of LOCATIONS[id]) {
      const installed = await readInstalled(ports, pkg, location);
      if (installed === null) continue;
      if (isSkipped(installed)) {
        skipped.push(installed);
        continue;
      }
      const found = await latest(pkg.packageName);
      if (!found.ok) {
        skipped.push({
          name: pkg.name,
          location,
          reason: `could not read the latest ${pkg.packageName} version: ${found.reason}`
        });
        continue;
      }
      checks.push(compare(pkg, location, installed, found.version));
    }
  }
  if (ports.cliVersion !== void 0)
    await checkCli(ports, ports.cliVersion, latest, checks, skipped);
  const status = checks.some((c) => c.state === "below_minimum") ? "below_minimum" : checks.some((c) => c.state === "behind") ? "behind" : "current";
  return { status, checks, skipped };
}
function compare(pkg, location, installed, latestVersion) {
  const behind = compareVersions(latestVersion, installed.version) > 0;
  return {
    id: pkg.id,
    name: pkg.name,
    packageName: pkg.packageName,
    location,
    installed: installed.version,
    installedFrom: installed.from,
    latest: latestVersion,
    state: behind ? "behind" : "current",
    ...behind ? describeUpdate(pkg, installed.version, latestVersion) : { update: null, changes: [], seeChangelog: false },
    run: behind ? updateCommand(pkg, location, latestVersion) : null,
    notes: installed.notes
  };
}
async function checkCli(ports, cliVersion, latest, checks, skipped) {
  const pkg = trackedPackage("cli");
  if (!parseVersion(cliVersion)) {
    skipped.push({
      name: pkg.name,
      reason: `this CLI's version "${cliVersion}" is not a release version`
    });
    return;
  }
  const [found, minimum] = await Promise.all([
    latest(pkg.packageName),
    ports.cliMinimum ? ports.cliMinimum(cliVersion).catch(() => ({
      ok: false,
      reason: "the lookup failed"
    })) : Promise.resolve({
      ok: false,
      reason: "no minimum lookup on this surface"
    })
  ]);
  if (!minimum.ok)
    skipped.push({
      name: "CLI minimum",
      reason: `could not ask Farther Shore for the oldest CLI it accepts: ${minimum.reason}`
    });
  const below = minimum.ok && !minimum.supported;
  if (!found.ok && !below) {
    skipped.push({
      name: pkg.name,
      reason: `could not read the latest ${pkg.packageName} version: ${found.reason}`
    });
    return;
  }
  const latestVersion = found.ok ? found.version : cliVersion;
  const check = compare(
    pkg,
    "",
    { version: cliVersion, from: "running CLI", notes: [] },
    latestVersion
  );
  if (below) {
    check.state = "below_minimum";
    check.update ??= "breaking";
    check.run = "farthershore update";
    if (minimum.minimum) check.minimum = minimum.minimum;
    check.notes.push(
      `Farther Shore no longer accepts this CLI${minimum.minimum ? `; ${minimum.minimum} or newer is required` : ""}. Commands that reach your account fail until you update.`
    );
    if (!found.ok)
      check.notes.push(
        `Could not read the latest version (${found.reason}); farthershore update installs it.`
      );
  }
  checks.push(check);
}

// src/outdated/lookups.ts
var OUTDATED_LOOKUP_TIMEOUT_MS = 5e3;
var NPM_REGISTRY = "https://registry.npmjs.org";
function failureReason(err) {
  if (err instanceof Error && err.name === "TimeoutError")
    return `no answer within ${OUTDATED_LOOKUP_TIMEOUT_MS / 1e3} seconds`;
  return "the network request failed";
}
function npmLatestVersion(fetchImpl = globalThis.fetch) {
  return async (packageName) => {
    const url = `${NPM_REGISTRY}/-/package/${encodeURIComponent(packageName)}/dist-tags`;
    let response;
    try {
      response = await fetchImpl(url, {
        method: "GET",
        headers: { accept: "application/json" },
        redirect: "error",
        signal: AbortSignal.timeout(OUTDATED_LOOKUP_TIMEOUT_MS)
      });
    } catch (err) {
      return { ok: false, reason: failureReason(err) };
    }
    if (response.status !== 200)
      return { ok: false, reason: `the registry answered ${response.status}` };
    let body;
    try {
      body = await response.json();
    } catch {
      return { ok: false, reason: "the registry answer was not readable" };
    }
    const version = body && typeof body === "object" ? body.latest : void 0;
    if (typeof version !== "string" || !parseVersion(version))
      return { ok: false, reason: "the registry named no latest version" };
    return { ok: true, version };
  };
}
var SUPPORTED_ANSWERS = /* @__PURE__ */ new Set([200, 401, 403]);
function cliMinimumProbe(options) {
  const fetchImpl = options.fetch ?? globalThis.fetch;
  return async (cliVersion) => {
    let url;
    try {
      url = new URL(
        "agent/v1/whoami",
        withTrailingSlash(options.baseUrl)
      ).toString();
    } catch {
      return { ok: false, reason: "the API URL is not valid" };
    }
    let response;
    try {
      response = await fetchImpl(url, {
        method: "GET",
        headers: {
          accept: "application/json",
          [CLIENT_HEADER]: `farthershore-cli/${cliVersion}`
        },
        redirect: "error",
        signal: AbortSignal.timeout(OUTDATED_LOOKUP_TIMEOUT_MS)
      });
    } catch (err) {
      return { ok: false, reason: failureReason(err) };
    }
    if (response.status !== 426) {
      if (SUPPORTED_ANSWERS.has(response.status))
        return { ok: true, supported: true };
      return {
        ok: false,
        reason: `Farther Shore answered ${response.status}`
      };
    }
    let minimum;
    try {
      const body = await response.json();
      if (body.error?.code !== "CLI_UPGRADE_REQUIRED")
        return { ok: false, reason: "Farther Shore answered 426" };
      const value = body.error.details?.minimumVersion;
      if (typeof value === "string" && parseVersion(value)) minimum = value;
    } catch {
      return { ok: false, reason: "Farther Shore answered 426" };
    }
    return minimum ? { ok: true, supported: false, minimum } : { ok: true, supported: false };
  };
}
export {
  ACCOUNT_ROLES,
  AnalyticsQueryError,
  CLIENT_HEADER,
  DOCS_KINDS,
  DOCS_SEARCH_TIMEOUT_MS,
  DRY_RUN_NOT_SUPPORTED,
  FartherShoreError,
  FartherShoreTransportError,
  INVALID_PAGE_PARAMETER,
  NOT_PAGINATED,
  OUTDATED_LOOKUP_TIMEOUT_MS,
  PAGINATION_NOT_ADVANCING,
  REDIRECT_NOT_FOLLOWED,
  REQUEST_TIMEOUT_MS,
  SDK_VERSION,
  SURFACE_HEADER,
  TRACKED_PACKAGES,
  UNKNOWN_OPERATION,
  accessTokenCredentials,
  bearerCredentials,
  checkOutdated,
  cliMinimumProbe,
  collect,
  compareVersions,
  consumerCredentials,
  createFartherShore,
  createRuntimeTunnelClient,
  createTransport,
  diagnosticsOf,
  errorEnvelopeOf,
  findBusinessByRef,
  findBusinessPaged,
  listAllBusinesses,
  listAllEnvironments,
  npmLatestVersion,
  paginate,
  poll,
  resolveBusiness,
  resolveEnvironment,
  searchDocs,
  signInCredentials,
  waitForFrontendBuild
};
