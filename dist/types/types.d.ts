import type { components } from "./generated/schemas.js";
type Schemas = components["schemas"];
/**
 * A business as the business reads and writes return it (`GET /businesses`,
 * `PATCH /businesses/:id`, the management reads). Closed: only these fields.
 */
export type BusinessSummary = Schemas["Business"];
/** `GET /businesses/:id`: the business plus its active environments. */
export type BusinessDetail = Schemas["BusinessDetail"];
/** `POST /businesses`: the draft business, its repository, and next steps. */
export type BusinessCreateResult = Schemas["BusinessCreateResponse"];
/** `POST /businesses/:id/publish`: the business plus the computed release. */
export type PublishBusinessResult = Schemas["PublishBusinessResponse"];
/**
 * `POST /businesses/:id/publish` with `{ dryRun: true }`: the server's
 * `{ dryRun, wouldHave }` envelope. The surface types a preview call as
 * `DryRunPreview<PublishBusinessResult>`; this is the same shape, generated.
 */
export type PublishBusinessPreview = Schemas["PublishBusinessPreview"];
/**
 * A preview environment, as `GET /businesses/:id/environments` lists it and
 * `GET /businesses/:id` nests it. Closed: only these fields.
 */
export type EnvironmentSummary = Schemas["BusinessEnvironment"];
/**
 * `POST /businesses/:id/environments`: the environment, plus whether this call
 * created it (`created`) and its git branch (`branchCreated`).
 */
export type EnvironmentCreateResult = Schemas["BusinessEnvironmentCreateResponse"];
/** One Apply Timeline entry: a repository-triggered apply and its phases. */
export type ApplyTimelineEntry = Schemas["ApplyTimelineEntry"];
/** `GET /businesses/:id/apply-timeline`: newest first, plus the env filtered on. */
export type ApplyTimelineEntryList = Schemas["ApplyTimelineList"];
/** A governed ChangeSet (proposal) against one subscriber. Closed. */
export type ChangeSet = Schemas["ChangeSet"];
/** One page of ChangeSets, newest first; `nextCursor` is null on the last. */
export type ChangeSetList = Schemas["ChangeSetList"];
/**
 * What a propose would record: the `wouldHave` of a
 * `changeSets.propose(…, { dryRun: true })` preview. Nothing is written.
 */
export type ChangeSetProposePreview = Schemas["ChangeSetProposePreview"];
/** `analytics.timeseries`: one bucket per interval. */
export type AnalyticsTimeseriesResult = Schemas["AnalyticsTimeseriesResponse"];
/** `analytics.top`: ranked keys with their counts. */
export type AnalyticsTopKResult = Schemas["AnalyticsTopKResponse"];
/** `analytics.latency`: one row per requested percentile. */
export type AnalyticsPercentilesResult = Schemas["AnalyticsPercentilesResponse"];
/** `analytics.log`: archived events newest first, with their request detail. */
export type AnalyticsEventFeedResult = Schemas["AnalyticsEventFeedResponse"];
/** `analytics.query`: any verb's answer; the verb sent decides which. */
export type AnalyticsQueryResult = Schemas["AnalyticsQueryResponse"];
/** `GET /agent/v1/businesses/:id/usage`: the trailing-30-day summary. */
export type UsageSummary = Schemas["UsageSummary"];
/** `GET /agent/v1/businesses/:id/usage-limits`: subscriber limits, paged. */
export type ManagementUsageLimitList = Schemas["ManagementUsageLimitListResponse"];
/** `GET /agent/v1/businesses/:id/plans`: plans in one scope, paged. */
export type PlanList = Schemas["PlanList"];
/** `GET /businesses/:id/stripe/status`. No account ids. */
export type StripeConnectionStatus = Schemas["StripeConnectionStatus"];
/** `GET /agent/v1/organization/github/status`. No installation detail. */
export type OrganizationGitHubStatus = Schemas["OrganizationGitHubStatus"];
/** `GET /agent/v1/organization/stripe/status`. No account ids. */
export type OrganizationStripeStatus = Schemas["OrganizationStripeStatus"];
/** `GET`/`POST /agent/v1/businesses/:id/tax-settings`. */
export type TaxSettings = Schemas["TaxSettings"];
/** Offset pagination block. */
export type OffsetPagination = {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
};
/** `GET /businesses/:id/environments` response. */
export type EnvironmentListResult = Schemas["BusinessEnvironmentList"];
/** WS-C semver bump kinds. */
export type SemverBump = "major" | "minor" | "patch";
/** Release overrides a publish MAY carry (all optional). */
export type PublishBusinessBody = {
    bump?: SemverBump;
    version?: string;
    acceptBreaking?: boolean;
};
/** Overrides a release MAY carry; `version` is the numbers only (X.Y.Z). */
export type ReleaseBusinessBody = {
    bump?: SemverBump;
    version?: string;
    acceptBreaking?: boolean;
    /** Refuse unless the default branch is still at this commit. */
    expectedCommit?: string;
};
/** The `_release` block the publish route returns. */
export type PublishRelease = Schemas["PublishRelease"];
/** `GET /agent/v1/businesses/subdomain-availability` response. */
export type ManagedSubdomainAvailability = Schemas["ManagedSubdomainAvailability"];
/** `businesses.routes.read`: the routes the current contract serves. */
export type BusinessRouteList = Schemas["BusinessRouteList"];
/**
 * `businesses.contract.read`: plans with their limits and meters, and the
 * metered / unmetered route partitions.
 */
export type BusinessContract = Schemas["BusinessContract"];
/**
 * The accepted business contract (the authored `BusinessSpec`). An upstream
 * credential's token is never returned.
 */
export type AcceptedBusinessContract = Schemas["AcceptedBusinessContract"];
/** `businesses.config.read`: the accepted contract for one scope. */
export type BusinessConfig = Schemas["BusinessConfig"];
/** `businesses.configAttempts.read`: rejected configuration attempts. */
export type BusinessConfigAttemptList = Schemas["BusinessConfigAttemptList"];
/** One deployment run from `businesses.status`. */
export type DeploymentRunSummary = Schemas["DeploymentRun"];
/** One recent apply from `businesses.status`. */
export type DeploymentApply = Schemas["DeploymentApply"];
/**
 * `businesses.status`: recent runs and applies, the business's lifecycle and
 * release, whether the scope is live, and whether the gateway serves it.
 */
export type BusinessStatusResult = Schemas["BusinessStatus"];
/** A diagnostic from a validate: what was wrong, and where. */
export type BusinessDiagnostic = Schemas["BusinessDiagnostic"];
/** `businesses.compile`: the dry-run validate verdict. Nothing is applied. */
export type BusinessValidateResult = Schemas["BusinessValidateResponse"];
/** `businesses.rbac.subjects.read`: builder-defined permission subjects. */
export type CustomPermissionSubjectList = Schemas["CustomPermissionSubjectListResponse"];
/** `businesses.rbac.enable` / `disable`: the resulting flag. */
export type BusinessRbacUpdateResult = Schemas["BusinessRbacUpdateResponse"];
/** `businesses.brand.uploadAsset`: the uploaded icon's or logo's URL. */
export type BrandAssetUploadResult = Schemas["BusinessIconUploadResponse"] | Schemas["BusinessLogoUploadResponse"];
/** A webhook endpoint as list and update return it: never the signing secret. */
export type WebhookEndpoint = Schemas["WebhookEndpoint"];
/** `GET /agent/v1/businesses/:id/webhooks`: one page of endpoints. */
export type WebhookEndpointList = Schemas["WebhookEndpointList"];
/**
 * `POST /agent/v1/businesses/:id/webhooks`: the endpoint plus its signing
 * `secret`, returned exactly once. Store it in the receiver's secret store.
 */
export type WebhookEndpointCreateResult = Schemas["WebhookEndpointCreateResponse"];
/** `PATCH /agent/v1/businesses/:id/webhooks/:webhookId`. */
export type WebhookEndpointUpdateResult = Schemas["WebhookEndpointUpdateResponse"];
/**
 * `POST /agent/v1/businesses/:id/webhooks/:webhookId/rotate-secret`: the
 * endpoint plus its NEW signing `secret`, returned exactly once; the previous
 * secret keeps signing until `previousSecretExpiresAt`.
 */
export type WebhookEndpointRotateSecretResult = Schemas["WebhookEndpointRotateSecretResponse"];
/** `DELETE /agent/v1/businesses/:id/webhooks/:webhookId`. */
export type WebhookEndpointDeleteResult = Schemas["WebhookEndpointDeleteResponse"];
/** `POST /agent/v1/businesses/:id/webhooks/:webhookId/test` (`data.success` is the headline). */
export type WebhookTestResult = Schemas["WebhookTestResponse"];
/** One delivery of an event to an endpoint. */
export type WebhookDelivery = Schemas["WebhookDelivery"];
/** `GET /agent/v1/businesses/:id/webhooks/:webhookId/deliveries`: one page, newest first. */
export type WebhookDeliveryList = Schemas["WebhookDeliveryList"];
/**
 * `GET /agent/v1/businesses/:id/webhooks/:webhookId/deliveries/:deliveryId`:
 * one delivery's metadata. Not its payload nor the endpoint's response body
 * (both can carry subscriber PII; no permission gates them yet).
 */
export type WebhookDeliveryResult = Schemas["WebhookDeliveryResponse"];
/** One delivery, queued again (same id). */
export type WebhookDeliveryRedeliverResult = Schemas["WebhookDeliveryRedeliverResponse"];
/** How many deliveries a time-range redelivery queued again. */
export type WebhookRedeliverResult = Schemas["WebhookRedeliverResponse"];
/** `GET /agent/v1/businesses/:id/webhook-event-types`: the subscribable events. */
export type WebhookEventTypeList = Schemas["WebhookEventTypeList"];
/** An operating agent of a business. Closed: only these fields. */
export type AgentSummary = Schemas["Agent"];
/** The closed config surface of an agent. */
export type AgentConfig = Schemas["AgentConfig"];
/** `agents.list`: the roster plus the roles that can still be enabled. */
export type AgentList = Schemas["AgentList"];
/** One run as an agent's status lists it. Failures carry a fixed message. */
export type AgentRunSummary = Schemas["AgentRun"];
/** `agents.status`: the agent, its recent runs, usage totals and catalog. */
export type AgentStatus = Schemas["AgentStatus"];
/** `agents.runs.show`: one run's trace, launch ledger and action receipts. */
export type AgentRunDetail = Schemas["AgentRunDetail"];
/** A post on a business's agent bulletin. */
export type BulletinPost = Schemas["BulletinPost"];
/** `bulletin.list`: one page, newest first; `nextCursor` is null on the last. */
export type BulletinPostList = Schemas["BulletinPostList"];
/** An automation rule: trigger, conditions and actions, as data. */
export type AutomationRule = Schemas["AutomationRule"];
/** `automationRules.read`: one page, newest first. */
export type AutomationRuleList = Schemas["AutomationRuleList"];
/** `business.docs.validate`: the issues a pull request's Docs comment
 *  would show for the files sent (errors first, then notes). */
export type DocsValidateResponse = Schemas["DocsValidateResponse"];
/** `knowledge.*.read`: one page of the Knowledge Registry index. */
export type KnowledgeIndex = Schemas["KnowledgeIndex"];
/** `platform.resourceCounts.report`: the recorded count. */
export type ResourceCountReport = Schemas["ResourceCountReport"];
/** `platform.denials.read`: why a gateway request was denied. */
export type DenialExplanation = Schemas["DenialExplanation"];
/** `platform.dependents.read`: subscribers active on a route. */
export type BusinessDependents = Schemas["BusinessDependents"];
/**
 * `platform.workflowControl.replay`: a period scope preview
 * (`status: "preview_only"`) or an invoice recompute (`status: "computed"`).
 */
export type ReplayResult = Schemas["ReplayResult"];
/** `platform.workflowControl.rollback`: what a config rollback would target. */
export type ConfigRollbackPreview = Schemas["ConfigRollbackPreview"];
export type PromoCodeKind = NonNullable<Schemas["PromoCode"]["kind"]>;
export type PromoCodeStatus = Schemas["PromoCode"]["status"];
/**
 * A promo code as every promo-code route returns it. Closed: only these
 * fields. `id` is an opaque handle for update, archive and reactivate.
 */
export type PromoCode = Schemas["PromoCode"];
/** `GET /businesses/:id/promo-codes`: every promo code of the business. */
export type PromoCodeList = Schemas["PromoCodeList"];
export type CreatePromoCodeInput = {
    code: string;
    kind: PromoCodeKind;
    amount?: number | null;
    durationMonths: number;
    applicablePlanIds?: string[];
    maxRedemptions?: number | null;
    activeFrom?: string | null;
    activeUntil?: string | null;
};
export type UpdatePromoCodeInput = Partial<CreatePromoCodeInput> & {
    status?: PromoCodeStatus;
};
/** The lowercase account-tier vocabulary every agent surface speaks. */
export declare const ACCOUNT_ROLES: readonly ["owner", "admin", "member"];
export type AccountRole = (typeof ACCOUNT_ROLES)[number];
/** One member of a consumer organization, as the consumers list returns it. */
export type BusinessConsumerMember = Schemas["ConsumerMember"];
/**
 * A consumer (a subscribing organization) as `GET /businesses/:id/consumers`
 * lists it. Closed: only these fields.
 */
export type BusinessConsumer = Schemas["Consumer"];
/** `GET /businesses/:id/consumers` (newest first, at most 500). */
export type BusinessConsumerList = Schemas["ConsumerList"];
/** The per-subscriber Managed-RBAC enablement flag and default role. */
export type ConsumerRbacSettingsResult = Schemas["ConsumerRbacSettings"];
/** One subscriber-owned role row (ACCOUNT or CUSTOM). */
export type ConsumerRbacRole = Schemas["ConsumerRbacRole"];
/** `GET …/consumers/:subscriberId/rbac/roles`. */
export type ConsumerRbacRoleList = Schemas["ConsumerRbacRoleList"];
/**
 * One consumer API key as the builder plane sees it: metadata only. No hash,
 * no lookup prefix, no raw key; `displayPrefix` is already redacted.
 */
export type ConsumerApiKey = Schemas["ConsumerApiKey"];
/** `GET …/consumers/:subscriberId/api-keys`. */
export type ConsumerApiKeyList = Schemas["ConsumerApiKeyList"];
/**
 * `GET …/consumers/:subscriberId/balance`: one subscriber's usage-unit
 * balances, exact amounts, one per (environment, unit).
 */
export type ConsumerBalanceList = Schemas["ConsumerBalanceList"];
/** `POST …/consumers/:subscriberId/block`. */
export type BlockConsumerResult = Schemas["ConsumerBlockResponse"];
/** `POST …/consumers/:subscriberId/remove`. */
export type RemoveConsumerResult = Schemas["ConsumerRemoveResponse"];
/**
 * `POST …/consumers/:subscriberId/migrate-latest`: moved, or not and why
 * (`reason`).
 */
export type ConsumerMigrateLatestResult = Schemas["ConsumerMigrateLatestResponse"];
/** A member's business-role assignment after a builder override. */
export type ConsumerMemberRolesResult = Schemas["ConsumerMemberRoles"];
/**
 * A variable as `GET /businesses/:id/variables` lists it. `value` is set ONLY
 * for an active public (`FS_PUBLIC_*`) variable; a secret's value is never
 * returned by any call. Closed: only these fields.
 */
export type BusinessVariableRow = Schemas["BusinessVariable"];
/** `GET /businesses/:id/variables`. */
export type BusinessVariableList = Schemas["BusinessVariableList"];
/**
 * A durable variable create / rotate / revoke / delete and its progress.
 * `lastError.message` is fixed copy per code; `impact` names who the change
 * affects. Never carries a value.
 */
export type SecretMutationOperation = Schemas["SecretMutationOperation"];
/**
 * `error.details` of the 409 a revoke / delete answers while plans with live
 * subscribers still use the secret: re-send with `acknowledgeImpact`.
 */
export type SecretReferencedByActiveCohortsDetails = Schemas["SecretReferencedByActiveCohortsDetails"];
/**
 * `GET /businesses/:id/frontend/status`: what the scope serves, its recent
 * releases (rollback targets) and its recent builds.
 */
export type FrontendStatusResult = Schemas["FrontendStatus"];
/** A recent frontend build, any status. */
export type FrontendBuildRow = Schemas["FrontendBuild"];
/** A prior frontend release; `releaseId` is what a rollback takes. */
export type FrontendReleaseRow = Schemas["FrontendRelease"];
/** `POST /businesses/:id/frontend/rollback`: the release now serving, pinned. */
export type FrontendRollbackResult = Schemas["FrontendRollbackResponse"];
/** What a rollback would re-activate (a dry run's `wouldHave`). */
export type FrontendRollbackPreview = Schemas["FrontendRollbackPreview"];
/** One page of builder audit-log entries; payloads arrive redacted. */
export type AuditLogPage = Schemas["AuditLogList"];
/** One builder audit-log entry. */
export type AuditLogEntry = Schemas["AuditLogEntry"];
/** The caller's email opt-outs for a business (`true` = opted out). */
export type NotificationPreferences = Schemas["NotificationPreferences"];
/** A secret key as list and revoke return it: never the secret. */
export type SecretKeySummary = Schemas["SecretKey"];
/**
 * A secret key plus its plaintext `token`, returned by mint and rotate
 * exactly once. Never log or persist it anywhere but the backend's secret store.
 */
export type SecretKeyIssuance = Schemas["SecretKeyIssuance"];
/** `GET /businesses/:id/secret-keys`: one page, plus the scope it describes. */
export type SecretKeyList = Schemas["SecretKeyList"];
/** A backend as every backend route returns it. */
export type BackendSummary = Schemas["Backend"];
/** A bind result: the deployment, its webhook receiver, and the default key once. */
export type BackendBindResult = Schemas["BackendBindResponse"];
/**
 * `POST /businesses/:id/backends`: the backend. Create is an upsert keyed by
 * (environment, slug); `updated: true` marks an existing backend updated in place.
 */
export type BackendCreateResult = Schemas["BackendCreateResponse"];
/**
 * What a backend create would do: the `wouldHave` of a
 * `backends.create(…, { dryRun: true })` preview. Nothing is written.
 */
export type BackendCreatePreview = Schemas["BackendCreatePreview"];
/** `GET /businesses/:id/backends`: one page, plus the scope it describes. */
export type BackendList = Schemas["BackendList"];
/** `DELETE /businesses/:id/backends/:backendId`. */
export type BackendDeleteResult = Schemas["BackendDeleteResponse"];
/** The delegable-permission vocabulary, grouped by subject. */
export type MakerTokenPermissionCatalog = Schemas["MakerTokenPermissionCatalog"];
/**
 * An access token as a listing returns it: metadata only. No plaintext, no hash;
 * `lastFour` is the only secret-derived field.
 */
export type MakerTokenSummary = Schemas["MakerTokenSummary"];
/** `GET /maker-tokens/org` (one page). */
export type MakerTokenList = Schemas["MakerTokenListResponse"];
/** A rotate (dashboard only): the replacement plaintext, returned once. */
export type MakerTokenRotation = Schemas["MakerTokenRotationResponse"];
/**
 * Creating a token (dashboard only): the token, minted at once; `token` is the plaintext,
 * returned once. Asking for more than you hold is refused (403).
 */
export type OrgMakerTokenCreateResult = Schemas["OrgMakerTokenCreateResponse"];
/** Changing a token (dashboard only): the new permissions, live; the secret is unchanged. */
export type OrgMakerTokenUpdateResult = Schemas["OrgMakerTokenUpdateResponse"];
/** `organizations.list`: the organizations the caller can act in. */
export type OrganizationList = Schemas["OrganizationList"];
/** `organizations.create`: the new organization; the creator is its owner. */
export type OrganizationCreateResult = Schemas["OrganizationCreateResponse"];
/** An organization role and its exact permission grants. */
export type OrganizationRole = Schemas["OrganizationRole"];
/** `organizations.role.list`: roles plus what the viewer may grant. */
export type OrganizationRoleList = Schemas["OrganizationRoleList"];
/** `organizations.member.list`: one page of members plus viewer capabilities. */
export type OrganizationMembers = Schemas["OrganizationMembers"];
/** Changing a member's role (dashboard only). */
export type OrganizationMemberUpdateResult = Schemas["OrganizationMemberUpdateResponse"];
/** `organizations.ownership.transfer`. */
export type OrganizationOwnershipTransferResult = Schemas["OrganizationOwnershipTransferResponse"];
/** Inviting a member (dashboard only). The accept token goes by email only. */
export type OrganizationInvitationCreateResult = Schemas["OrganizationInvitationCreateResponse"];
/** `organizations.invitation.listSent`: the organization's pending invitations. */
export type OrganizationSentInvitationList = Schemas["OrganizationSentInvitationList"];
/** `organizations.invitation.list`: pending invitations addressed to the caller. */
export type OrganizationReceivedInvitationList = Schemas["OrganizationReceivedInvitationList"];
/** `organizations.invitation.accept`. */
export type OrganizationInvitationAcceptResult = Schemas["OrganizationInvitationAcceptResponse"];
/** `organizations.overview.read`. Null means unknown, never zero. */
export type OrganizationOverview = Schemas["OrganizationOverview"];
/** `organizations.bulletin.read`: one page of the consolidated bulletin. */
export type OrganizationBulletin = Schemas["OrganizationBulletin"];
/**
 * `organizations.sellerDetails.read` / `.update`: the seller details every
 * business in the organization shows customers, and whether checkout shows
 * them yet.
 */
export type OrganizationSellerDetails = Schemas["OrganizationSellerDetails"];
/** Public seller details: legal name, support contact and postal address. */
export type SellerIdentity = NonNullable<OrganizationSellerDetails["sellerIdentity"]>;
/** An access token's view of itself, including its granted permissions. */
export type MakerTokenContext = {
    kind: "maker";
} & Schemas["ManagementWhoamiMakerToken"];
/**
 * A browser sign-in's view of itself (the CLI's `login`, or an app the person
 * connected): the role it acts with, the access it was granted and what the
 * two allow together.
 */
export type OAuthSessionContext = {
    kind: "oauth_user";
} & Schemas["ManagementWhoamiOAuth"];
/** A builder (dashboard) session's view of itself. Closed: no provider ids. */
export type BuilderBootstrapContext = Schemas["BuilderContext"];
/** `auth.context.issue`: a short-lived member context token. Never log it. */
export type ContextTokenIssuance = Schemas["ContextTokenResponse"]["data"];
/** A subscriber-plane service account. Never key material. */
export type PortalServiceAccount = Schemas["PortalServiceAccountListResponse"]["data"][number];
/** `portal.serviceAccounts.list`: one offset page. */
export type PortalServiceAccountList = Schemas["PortalServiceAccountListResponse"];
/**
 * `portal.serviceAccounts.create`: ACTIVE (minted; `plaintext` shown once) or
 * PENDING approval (no credential exists yet).
 */
export type PortalServiceAccountCreateResult = Schemas["PortalServiceAccountCreateResponse"];
/** `portal.serviceAccounts.update`: ACTIVE (applied) or PENDING approval. */
export type PortalServiceAccountUpdateResult = Schemas["PortalServiceAccountUpdateResponse"];
/** `portal.serviceAccounts.approve`: an approved CREATE returns `plaintext` once. */
export type PortalServiceAccountApprovalResult = Schemas["PortalServiceAccountApprovalResponse"];
/** `portal.serviceAccounts.rotate`: the new `plaintext`, shown once. */
export type PortalServiceAccountRotateResult = Schemas["PortalServiceAccountRotateResponse"];
/** `portal.serviceAccounts.deny`. */
export type PortalServiceAccountDenyResult = Schemas["PortalServiceAccountDenyResponse"];
/** `portal.serviceAccounts.approvals`: pending changes, oldest first. */
export type PortalServiceAccountApprovalList = Schemas["PortalServiceAccountPendingApprovalListResponse"];
/** A subscriber usage limit: one subject and one value lane. */
export type PortalUsageLimit = Schemas["PortalUsageLimitDto"];
/**
 * `portal.balance.read`: the signed-in subscriber's usage-unit balances.
 * Amounts on a transparent plan; only shares used and left on an opaque one.
 */
export type PortalBalance = Schemas["PortalBalance"];
/** `portal.usageLimits.list`: one offset page. */
export type PortalUsageLimitList = Schemas["PortalUsageLimitListResponse"];
/** `portal.usageLimits.remove`. */
export type PortalUsageLimitDeleteResult = Schemas["PortalUsageLimitDeleteResponse"];
/** Who the credential is (`fs.auth.context.read()`). */
export type CallerContext = OAuthSessionContext | MakerTokenContext | ({
    kind: "builder";
} & BuilderBootstrapContext);
/** A persona browser handoff: a single-use, 60-second `handoffToken`. */
export type PersonaHandoff = Schemas["TestPersonaLoginResponse"];
/** A test persona as the persona list returns it: never key material. */
export type TestPersona = Schemas["TestPersona"];
/** `GET …/test/personas`. */
export type TestPersonaList = Schemas["TestPersonaList"];
/**
 * `POST …/test/bootstrap-key`: a new persona with its plaintext `apiKey` and
 * `sessionToken`, shown exactly once. Never log them.
 */
export type TestPersonaBootstrapResult = Schemas["TestPersonaBootstrapResponse"];
/** `POST …/test/personas/:id/rotate`: the new plaintext `apiKey`, shown once. */
export type TestPersonaRotateResult = Schemas["TestPersonaRotateResponse"];
/** `DELETE …/test/personas/:id`: the deletion receipt. */
export type TestPersonaDeleteResult = Schemas["TestPersonaDeleteResponse"];
/** A persona handoff plus the CLI-only credential for a local signed-in preview. */
export type PersonaLocalPreviewLease = {
    data: PersonaHandoff["data"] & {
        localProxyLease: string;
        localProxyLeaseExpiresAt: string;
    };
};
/** Platform-owned business metadata update. */
export type BusinessUpdateInput = components["schemas"]["BusinessUpdateRequest"];
export {};
