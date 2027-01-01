# Changelog — @farthershore/sdk

## [Unreleased]

## [0.22.0] - 2027-01-01

- Breaking: a network belongs to one business. `networks.create` takes `businessId` and an optional `name`; The call always asks for a business's network (`scope: "business"`), so a platform that has not been upgraded cannot create an organization-wide one. Each business has one network, on every plan. Requires the matching platform release.
- Breaking: `prepareRule` returns the rule itself, typed: `id`, `networkId`, `identity`, `localTargetUrl`, `created` and `serving`. The type described a `rule` wrapper that the platform never sent. `serving` is `false` while the network is still being set up. Requires the matching platform release.
- Added `businesses.automatedReleases.set` and `allowAutomatedGithubReleases` on a business: whether automation can publish its releases on GitHub. Off by default. Requires the matching platform release.
- `checkOutdated` describes frontend SDK 0.60.2, Business SDK 5.7.1 and CLI 0.67.0.

## [0.21.0] - 2026-12-29

- Added typed live contract reads, previews and comparisons under `businesses.contract`. `apply` publishes a reviewed preview without writing to your repository, and `discard` previews going back to the prices in it. `liveRead` returns `editBlocker`, which says what stops live edits. Use `waitForContractPreview` to start or resume a preview with progress and a timeout.
- Breaking: `businesses.rbac.enable`, `disable` and `read` and the `BusinessRbacUpdateResult` type are removed. Role-based access is no longer a switch: production turns on with the first release that declares a permission on a route, and stays on. A preview follows its own contract. Read the state from `businesses.read` (`rbacEnabled`).
- Breaking: `consumers.rbac.disable` is removed. A builder can turn a customer's roles on, not off; only that customer's owner can turn them off, signed in to their portal.
- `checkOutdated` describes frontend SDK 0.60.0, backend SDK 0.36.0 and CLI 0.65.0.

## [0.20.0] - 2026-12-27

- `analytics.fields` lists the measures a business declares, and the properties, events and event properties its backend sent in the last 30 days, each with a query that charts it. Requires the matching platform release.
- `checkOutdated` describes CLI 0.64.0.

## [0.19.1] - 2026-12-27

- `checkOutdated` describes backend SDK 0.35.0 and CLI 0.63.0.

## [0.19.0] - 2026-12-23

- Breaking: governed change sets are removed. `changeSets.propose`, `preview`, `proposalList` and `proposalRead` and the `ChangeSet`, `ChangeSetList` and `ChangeSetProposePreview` types are gone. Requires the matching platform release.
- Breaking: the Apply Timeline moved from `changeSets.timeline.list` / `read` to `applyTimeline.list` / `read`.
- Role types include the new `customer_notice:send` permission.
- `checkOutdated` describes frontend SDK 0.59.0 and CLI 0.62.1.

## [0.18.0] - 2026-12-18

- Types for usage limits on a `LATEST` meter carry `aggregation: "LATEST"`.
- `checkOutdated` describes business SDK 5.6.0, frontend SDK 0.57.0, backend SDK 0.34.0 and CLI 0.61.0.

## [0.17.2] - 2026-12-16

- The reference for `agents` and `bulletin` says the Operator is retired: enabling it saves a setting and starts nothing. Behavior is unchanged.
- `checkOutdated` describes frontend SDK 0.56.0 and CLI 0.60.1.

## [0.17.1] - 2026-12-14

- `checkOutdated` describes Business SDK 5.5.1, backend SDK 0.33.1 and CLI 0.60.0.

## [0.17.0] - 2026-12-11

- Breaking: The timeseries, latency, top and log operations were removed. Use structured analytics queries and activity lookups instead.
- Use `analytics.requests()` to retrieve individual request rows.

## [0.16.0] - 2026-12-09

- Breaking: `webhooks.rotateSecret()` and `WebhookEndpointRotateSecretResult` are removed, and `webhooks.create()` no longer returns a `secret`. Receivers verify deliveries with a secret key that covers the endpoint's environment. Requires the matching platform release.
- `checkOutdated` describes CLI 0.59.0.

## [0.15.0] - 2026-12-07

- Webhook endpoints accept `backend` in place of `url`: the endpoint becomes that backend's managed receiver and takes its deployment's scope.
- `checkOutdated` describes Business SDK 5.4.0 and CLI 0.57.0.

## [0.14.1] - 2026-12-06

- `checkOutdated` describes Business SDK 5.3.3, backend SDK 0.31.2 and CLI 0.56.1 validation updates.

## [0.14.0] - 2026-12-05

- `gitConnections.read()` reads whether your organization has connected GitHub (`{ connected, accountLogin }`), and `billing.stripe.readOrganization()` reads whether it has a Stripe account on file (`{ connected }`). Both take a person's sign-in; access tokens cannot read them. Requires the matching platform release.
- `checkOutdated` knows CLI 0.56.0 (setup after sign-in, `github connect`, `stripe connect`).

## [0.13.3] - 2026-12-01

- `checkOutdated` knows `@farthershore/backend` 0.31.0 and `@farthershore/farthershore-js` 0.54.0 (loading text announced, focus never pulled from a customer who moved on).

## [0.13.2] - 2026-12-01

- `checkOutdated` knows CLI 0.54.0 (`skills install` takes the latest skills release the CLI supports) and 0.54.1, and `@farthershore/farthershore-js` 0.52.0 (code in docs highlighted in any language; a tab in an undeclared language finds the closest declared one).

## [0.13.1] - 2026-11-30

- `checkOutdated` knows `@farthershore/farthershore-js` 0.51.0 and 0.51.1, `@farthershore/backend` 0.30.0 (limit a runtime to chosen environments), `@farthershore/business` 5.3.1 and CLI 0.53.0 (`backends scaffold --go`).

## [0.13.0] - 2026-11-28

- `checkOutdated` knows CLI 0.52.0 (Stripe-style command names) `@farthershore/backend` 0.29.0 (webhook deliveries Core sends now verify) and `@farthershore/farthershore-js` 0.50.1.
- **Breaking:** creating, changing and rotating access tokens, and administering the team (custom roles, invitations, member role changes and removals), are dashboard-only. `makerTokens.create`, `.update` and `.rotate`, `organizations.role.create`, `.update` and `.delete`, `organizations.invitation.create` and `.revoke`, and `organizations.member.update` and `.remove` are removed. `makerTokens.list`, `.revoke` and `.permissionCatalog.read`, and the role, member and invitation reads and `organizations.invitation.accept` remain. Requires the matching platform release.
- `searchDocs` accepts `collection` and `kind` filters and a `limit` of 1 to 20 results. Matches can include a section anchor, collection and page kind.
- Import `DOCS_KINDS` for the supported page kinds and `DocsKind` for their TypeScript type.

## [0.12.0] - 2026-11-24

- The validate response types carry each problem's `stage` (`definition` or `transition`) and the `changes` report (risk level, semantic changes and the rendered report).
- `checkOutdated` knows CLI 0.50.0 (validate answers two questions).

## [0.11.0] - 2026-11-23

- `checkOutdated` knows CLI 0.49.0 (browser sign-in that shows only the farthershore.com address).
- `checkOutdated` highlights cover `@farthershore/backend` 0.27.0.
- Add `searchDocs({ baseUrl, query })`: full-text search over the published platform docs through the platform API's public `GET /platform/docs/search`. It needs no credential, runs in browsers, never throws, and answers `{ ok: true, results }` (page, title, excerpt, methods) or `{ ok: false, reason: "invalid" | "limited" | "unavailable" }`. The CLI's `docs search` and the docs site's search box both call it.
- **Breaking:** `listOperations()` and `fs.listOperations()` are removed; every method still carries its metadata as `method.meta`. `createRefs` and the `Refs` type are removed; call `resolveBusiness(fs, ref)` and `resolveEnvironment(fs, businessId, ref)` directly.

- Add `checkOutdated(ports)`: which Farther Shore packages a business repository uses are behind, what each newer version brings and the command that updates it. All I/O is passed in (a repository file reader, a latest-version lookup, the CLI version and a minimum lookup); `npmLatestVersion(fetch)` and `cliMinimumProbe({ baseUrl, fetch })` are the default lookups, each bounded by `OUTDATED_LOOKUP_TIMEOUT_MS`. `TRACKED_PACKAGES` holds the per-version highlights.

- **Breaking:** credentials are sent directly; nothing is traded for a session token any more. `cliExchangeCredentials`, `oauthExchangeCredentials`, `isExchangeCredential` and the `OAuthAccessTokenProvider` type are removed. Use `accessTokenCredentials(token)` for an access token and `signInCredentials(token, { organizationId? })` for a sign-in token (the token itself, or a `SignInTokenProvider` asked for the current token before every request). `transport.credentialKind` is `"access_token"` or `"sign_in"`. Requires the matching platform release.
- A sign-in source acts in one organization, decided once: the given id, else the transport's selection (looked up once), else the person's default (read once). Every request carries that id; using the source with a different selection fails with `CREDENTIAL_SOURCE_ORGANIZATION_CONFLICT`.
- **Breaking:** `auth.context.read` no longer returns `kind: "cli_user"`, and the `CliSessionContext` type is removed.
- There is one kind of access token (until now called a maker token), owned by the organization: `makerTokens.list`, `.create`, `.update`, `.rotate` and `.revoke`. `makerTokens.rotate` and `.revoke` act on any token of the organization. The unreleased `makerTokens.personal.*` operations are removed. Requires the matching platform release.
- `makerTokens.list` accepts `query` (filters, a sort and a search), like the other list operations.
- `auth.context.read` reports a browser sign-in as `kind: "oauth_user"` with its role, scopes and effective permissions. It was reported as `kind: "maker"`.
- **Breaking:** the package is renamed from `@farthershore/client` to `@farthershore/sdk`. Change the import; nothing else moves. Releases are tagged `sdk-v*`.
- **Breaking:** the exported `CLIENT_VERSION` constant is renamed `SDK_VERSION`. The `x-fs-client` request header and its value are unchanged.
- **Breaking:** the analytics methods (`analytics.timeseries`, `analytics.latency`, `analytics.top`, `analytics.log`, `analytics.query`) take a typed `query`, and every field of it is optional. An omitted environment now means production; pass `filters: { environmentId: "all" }` to combine production with every preview environment, which is what an omitted filter used to mean. The window defaults to the last 24 hours and can be relative (`range: { last: "7d" }`) or absolute (`range: { from, to }`, with `to` defaulting to now).
- Add `ANALYTICS_QUERY_DEFAULTS`: what each omitted field of an analytics query means.

## [0.10.0] - 2026-11-21

- **Breaking:** `usageUnitLabel` is removed from business updates and `usageUnitLabels` from business reads. A credit usage unit's customer-facing name is declared in the business program (`display` on the unit) and released with it.
- Frontend build diagnostics can carry the code `FRONTEND_DEPENDENCY_MISSING`: the frontend lacks a page or control its business requires.

## [0.9.0] - 2026-11-21

- `businesses.release` (cut the next release of a live business) and `businesses.releaseTag.set` (choose the release tag prefix). `Business.releaseTagPrefix` on reads. `businesses.release` takes `expectedCommit` to refuse a release on any other commit, and its dry run is retried like a read.

## [0.8.0] - 2026-11-21

- **Breaking:** runtime tokens are now secret keys. `runtimeTokens.read`, `.mint`, `.rotate` and `.revoke` are replaced by the same operations under `secretKeys`, on the `/secret-keys` routes, with no old-name aliases.
- Backend, key and webhook operations accept and return an explicit scope (all, production, non-production or one environment).

## [0.7.0] - 2026-11-20

- Add `organizations.sellerDetails.read`: the seller details (legal name, support email, postal address and optional support URL) every business in the organization shows its customers, read from the organization's Stripe account, and where they stand (`not_connected`, `incomplete` or `complete`).
- Add `personalData.export` to download your own personal data as JSON, and `account.erasure.read` to follow your account deletion through to completion. Deleting the account itself stays a dashboard action.
- Add `consumers.data.export` to export one customer's data for a business as JSON, and `consumers.data.erasure.read` to read the status of that customer's data erasure.
- Add `platform.legal.read` to read whether the platform's current legal documents have been accepted.

## [0.6.0] - 2026-11-18

- Use `/agent/v1/whoami` for credential validation; the retired `/management/whoami` endpoint is no longer supported.

- **Breaking:** Removed `businesses.rollback`; the retired publish workflow cannot produce a valid rollback target. Recover a Business contract through a reviewed repository fix and a new release.

- Stop frontend build waits on supersession and keep the awaited build identity fixed, including when it is missing from a status response.

## [0.6.0] - 2026-11-10

- **Breaking:** Rename `runtimeTokens` to `secretKeys`, operation keys and permissions to `secret_key`, REST routes to `/secret-keys`, and exported `RuntimeToken*` types to `SecretKey*`. No old-name aliases or old-server fallback remain.

### Added — scoped backend connections

- Backend deployment and runtime key requests accept explicit environment
  scopes. Bind responses include the managed receiver and one-time default key;
  bootstrap contracts describe the key's accepted environments.
- Webhook operations accept event subscription patterns and expose delivery
  diagnostics through the updated typed responses.

### Added

- `webhooks.delivery.redeliver({ businessId, webhookId, deliveryId })` sends
  one delivery again with the same `webhook-id`.
- `webhooks.redeliver({ businessId, webhookId, since, until? })` sends every
  failed or dead delivery created in `[since, until)` again and returns
  `{ data: { redelivered } }`.

### Changed

- `WebhookEndpoint.disabledAt` is replaced by **`pausedAt`**: endpoints are no
  longer disabled after repeated failures; they pause after a day of failed
  deliveries and resume on their own. Requires the matching platform release.

## [0.5.0] - 2026-11-09

- **Breaking:** `businesses.rollback` takes `publishId` and returns
  `rollbackPublishId`; `businesses.publish` returns `publishId`. Requires the
  matching platform release.

- **Breaking:** Removed business deletion, organization deletion, ownership transfer and Stripe disconnection methods. These actions require a person in the dashboard after fresh sign-in and typed-name confirmation. Owner-target membership changes are also dashboard-only; non-owner membership operations remain available.

All notable changes to the API client are documented here. This package
versions independently from the CLI and the other SDKs. Pre-1.0: minor versions
may include breaking changes.

## [0.4.0] - 2026-10-28

### Changed

- **Breaking:** `organizations.overview.read` → `OrganizationOverview.organization.stripeConnected`
  is renamed **`billingConnected`** (generated `Schemas["OrganizationOverview"]`
  too). Requires the matching platform release.

## [0.3.0] - 2026-10-14

### Added

- `businesses.docs.validate({ businessId, env?, files })` checks docs files
  (`docs/_index.yaml` and MDX pages) the way the pull request check does,
  without publishing anything. It retries like a read and returns
  `DocsValidateResponse` (`issues`, errors first, then notes with a
  `severity`). New exported type: `DocsValidateResponse`.

## [0.2.0] - 2026-10-14

### Changed

- **Breaking:** the last untyped `businesses.*` methods are typed from the zod
  schemas in `@farthershore/contracts/business-contract-response`; no method
  output is `unknown`, a loose record or an index signature any more.
  `routes.read` → `BusinessRouteList` (one row per route, no compiled row
  `id`), `contract.read` → `BusinessContract` (limits and meters typed),
  `config.read` → `BusinessConfig` (`state: accepted | none | unreadable`,
  the contract as `AcceptedBusinessContract` without an upstream credential's
  token; no `ok`, contract hash or raw sync error; `githubSha` → `commitSha`,
  `githubSyncStatus` → `repositorySyncStatus`), `configAttempts.read` →
  `BusinessConfigAttemptList` (no raw proposal or payload), `status` →
  `BusinessStatusResult` (runs report `publishStatus` / `billingStatus`;
  applies' phases are `publish` / `billing`; `edgeCoherence` is replaced by
  `serving: { status, coherent, message }`), `compile` →
  `BusinessValidateResult` (was `ManifestCompileResult`; no record id, IR or
  spec hash), `rbac.subjects.read` → `CustomPermissionSubjectList`,
  `rbac.enable`/`disable` → `BusinessRbacUpdateResult`, `brand.uploadAsset` →
  `BrandAssetUploadResult`, `subdomainAvailability.read` →
  `ManagedSubdomainAvailability`. `PaginatedResult` and
  `ManifestCompileDiagnostic` are removed (`BusinessDiagnostic`).
- **Breaking:** portal service-account / usage-limit and caller-identity
  responses are typed from the zod schemas in
  `@farthershore/contracts/{portal,auth}-response`. Every `portal.*` method
  returns a real type instead of `unknown` (`PortalServiceAccountList`,
  `PortalServiceAccountCreateResult`, …, `PortalUsageLimit(List)`,
  `PortalUsageLimitDeleteResult`); `auth.context.issue` returns
  `ContextTokenIssuance`. `MakerTokenContext` no longer carries `authVersion`;
  `BuilderBootstrapContext` is the closed bootstrap (no `user.clerkUserId`,
  organizations named by `{ id, type, name, slug }`).
- **Breaking:** operating-agent, bulletin, automation-rule, Knowledge Registry
  and platform-operation responses are typed from the zod schemas in
  `@farthershore/contracts/{agent,automation-rule,knowledge,platform-ops}-response`.
  `AgentSummary`, `AgentStatus`, `AgentRunSummary` and `BulletinPost` are
  closed (agent `config` is the closed `AgentConfig`); `agents.runs.show`
  returns `AgentRunDetail` (was `Record<string, unknown>`); `automationRules.*`,
  `knowledge.*.read`, `platform.resourceCounts.report`, `platform.denials.read`,
  `platform.dependents.read` and `platform.workflowControl.{replay,rollback}`
  return `AutomationRule(List)`, `KnowledgeIndex`, `ResourceCountReport`,
  `DenialExplanation`, `BusinessDependents`, `ReplayResult` and
  `ConfigRollbackPreview` instead of `unknown`. A run's `errorMessage` is a
  fixed description of its `errorCode`; a run detail drops `traceRef` and
  renames `resultJson` / `traceJson` to `result` / `trace`; an action receipt
  carries `summary` / `reason` instead of its stored result. A config rollback
  preview reports `currentCommitSha` (was `currentGithubSha`).
- **Breaking:** analytics, usage, plan-list and billing-connection responses
  are typed from `@farthershore/contracts/{analytics,usage,billing}-response`.
  `analytics.timeseries` / `latency` / `top` / `log` return their verb's
  `{ result }` (`AnalyticsTimeseriesResult`, `AnalyticsPercentilesResult`,
  `AnalyticsTopKResult`, `AnalyticsEventFeedResult`; `analytics.query` returns
  `AnalyticsQueryResult`); `plans.read` returns `PlanList`, `usage.read`
  `UsageSummary`, `usage.limits` `ManagementUsageLimitList`,
  `billing.stripe.read` `StripeConnectionStatus`, `billing.stripe.delete`
  `StripeDisconnectResult`, and `billing.taxSettings.read` / `update`
  `TaxSettings` (all were `unknown`). Event-feed rows carry `request` instead
  of the archived `payload`; the usage summary's `activeRuntimeKeys` is
  `activeApiKeys`; usage limits name `plan: { key, version }` instead of
  subscription and plan-version ids; the Stripe status has no account id.
- **Breaking:** variables, frontend, audit-log and notification-preference
  responses are typed from the zod schemas in
  `@farthershore/contracts/variable-response`, `frontend-response`,
  `audit-log-response` and `communication`. `frontend.status` returns
  `FrontendStatusResult`, `frontend.rollback` `FrontendRollbackResult` (a
  preview `FrontendRollbackPreview`), `auditLogs.read` /
  `auditLogs.business.read` `AuditLogPage`, and
  `notifications.preferences.*` `NotificationPreferences`, instead of
  `unknown`. `BusinessVariableRow` and `SecretMutationOperation` are generated
  and closed: an operation drops `mutationId`, `state` and `result`, and its
  `impact` is `{ integrations, subscriberCount }`; `generation` is `version`
  on both. Frontend status renames
  `activeReleaseHash` to `activeReleaseId` and a build's `manifestHash` to
  `releaseId`.
- **Breaking:** `waitForFrontendBuild` reads the typed status (no `data`
  envelope fallback); `BuildWaitResult.status` is the build status union (or
  `UNKNOWN`). `readBuildDiagnostics` is removed: a build's `diagnostics` are
  already typed.

- **Breaking:** agreement, promo-code and test-persona responses are typed from
  the zod schemas in `@farthershore/contracts/{agreement,promo-code,persona}-response`.
  `EconomicAgreement`, `SubjectPins` and `PromoCode` are closed; `AgreementPreview`
  splits into `AgreementCreatePreview` / `AgreementAmendPreview` (typed effects);
  `agreements.read` returns `EconomicAgreementList`; `personas.bootstrap`,
  `personas.read`, `personas.rotate` and `personas.delete` return
  `TestPersonaBootstrapResult`, `TestPersonaList`, `TestPersonaRotateResult` and
  `TestPersonaDeleteResult` instead of `unknown`. `personas.bootstrap` no longer
  takes `compiledPlanId` (pass `planKey`).
- **Breaking:** change set and Apply Timeline responses are typed from the zod
  schemas in `@farthershore/contracts/change-set-response`.
  `changeSets.propose` / `preview` / `proposalRead` return `ChangeSet`,
  `proposalList` returns `ChangeSetList` (all were `unknown`), and a
  `propose(…, { dryRun: true })` preview is typed `ChangeSetProposePreview`.
  `ApplyTimelineEntry` / `ApplyTimelineEntryList` are closed and generated (the
  list carries `environmentId`; apply phases are `publish` and `billing`).
- **Breaking:** organization and maker-token responses are typed from the zod
  schemas in `@farthershore/contracts/organization-response` and
  `maker-token-response`. Every `organizations.*` and `makerTokens.*` method
  returns a real type instead of `unknown` (`OrganizationList`,
  `OrganizationMembers`, `OrganizationRoleList`, `OrganizationOverview`,
  `OrganizationBulletin`, `MakerTokenList`, `OrgMakerTokenCreateResult`,
  `MakerTokenRotation`, …). `organizations.invitation.create` no longer
  returns the accept token (it goes to the invitee by email only), so its
  `meta.oneTimeSecret` is now `false` (code mode no longer gates or redacts it);
  `makerTokens.create` takes a typed `businessScope`.
- **Breaking:** environment responses are typed from the zod schemas in
  `@farthershore/contracts/environment-response`. `EnvironmentSummary` and
  `EnvironmentListResult` are closed (no index signature; `branch` is always a
  string), and `environments.create` returns the new `EnvironmentCreateResult`
  (the environment plus `created` and `branchCreated`) instead of `unknown`.
- **Breaking:** business responses are typed from the zod schema in
  `@farthershore/contracts` (generated into `src/generated/schemas.ts`).
  `BusinessSummary` is closed (no index signature) and lists exactly what the
  server sends; `businesses.read` / `businesses.rbac.read` return the new
  `BusinessDetail` (with `environments`), `businesses.create` returns
  `BusinessCreateResult` instead of `unknown`, and `businesses.publish` returns
  `PublishBusinessResult` (a `{ dryRun: true }` call resolves to
  `DryRunPreview<PublishBusinessResult>`, also exported as
  `PublishBusinessPreview`). `PublishRelease` is derived from the same schema.
  Each business plan carries `featured`.
- **Breaking:** backend and runtime-token responses are typed from the zod
  schemas in `@farthershore/contracts/backend-response`. `backends.read` returns
  `BackendList`, `backends.create` returns `BackendCreateResult` (a preview
  resolves to `DryRunPreview<BackendCreatePreview>`), `backends.bind` returns
  `BackendSummary`, `backends.delete` returns
  `BackendDeleteResult`, `runtimeTokens.read` returns `RuntimeTokenList`, and
  `runtimeTokens.mint` / `runtimeTokens.rotate` return `RuntimeTokenIssuance`
  (the one-time plaintext `token`). `RuntimeTokenSummary` is generated from the
  same schema. A backend's lifecycle is one `status` field; `agentStatus`,
  `provisionStatus`, `readinessState` and `originHostname` are gone.
- **Breaking:** webhook responses are typed from the zod schemas in
  `@farthershore/contracts/webhook-response`. `webhooks.read` returns
  `WebhookEndpointList`, `webhooks.create` returns
  `WebhookEndpointCreateResult` (the one-time signing `secret`),
  `webhooks.update` returns `WebhookEndpointUpdateResult`,
  `webhooks.rotateSecret` returns `WebhookEndpointRotateSecretResult` (the new
  one-time `secret` plus `previousSecretExpiresAt`), `webhooks.delete` returns
  `WebhookEndpointDeleteResult`, `webhooks.delivery.read` returns
  `WebhookDeliveryList`, and `webhooks.eventType.read` returns
  `WebhookEventTypeList`. `WebhookEndpoint`, `WebhookDelivery` and
  `WebhookTestResult` are closed and generated from the same schemas; a
  listed or updated endpoint has no `secret` field. A delivery's `status` is
  `pending`, `success`, `failed` or `dead`; a test result always carries
  `status`, `deliveryId`, `responseBody` and `error` (null when absent).
- New `webhooks.delivery.get({ businessId, webhookId, deliveryId })` returns
  `WebhookDeliveryResult`: one delivery's metadata, the same fields as the
  list. Neither the event payload nor the endpoint's response body is
  returned (both can carry subscriber PII; no permission gates them yet).
- **Breaking:** consumer responses are typed from the zod schemas in
  `@farthershore/contracts/consumer-response`. `consumers.read` returns
  `BusinessConsumerList`, `consumers.migrateLatest` returns
  `ConsumerMigrateLatestResult` (was `unknown`), `consumers.role.list` returns
  `ConsumerRbacRoleList` and `consumers.apiKeys.list` returns
  `ConsumerApiKeyList`; the other consumer types are generated from the same
  schemas and closed. A member carries `accountRole` only (the stored `role`
  enum is gone, also from `consumers.roles.assign`, which drops the membership
  `id`). Migrate-latest answers `{ migrated, subscriberId, reason? }` with no
  plan-version or subscription ids. `ConsumerRbacSettingsResult.defaultRoleKey`
  is always present (null when unset).
- `operation<I, O, W>` takes an optional third type, the preview's `wouldHave`
  when it differs from the output; `DryRunPreview<W>` uses it.

## [0.1.0] - 2026-10-12

### Added

- `createFartherShore({ transport })`: the namespaced operation surface
  (`fs.<namespace>.<method>(input, { signal, dryRun, retry })`), one method
  per operation key at its derived namespace path, each with static `meta`
  (summary, description, side effect, destructive, one-time secret, preview,
  reconcile read, pagination, permission). `fs.call(opKey, …)` and
  `listOperations()` for discovery. `dryRun` is refused locally on operations
  without a preview; an `OUTCOME_UNKNOWN` error carries
  `details.reconcile = { op }`.
- Helpers: `paginate` / `collect` (offset and cursor), `createRefs` (business
  and environment references), `poll`, `waitForFrontendBuild`.
- `createTransport`: the authenticated transport extracted from the
  `farthershore` CLI, with its retry rules (reads retry on transient failures;
  writes only on a server-proven refusal), `OUTCOME_UNKNOWN` reporting,
  per-attempt deadlines that cover the body read, single-flight token exchange,
  one re-exchange after a 401, `dryRun`, and an `AbortSignal` on every request.
- `x-fs-client: @farthershore/client/<version>` on every request, followed by
  the caller's `clientInfo`.
- Credential sources: `cliExchangeCredentials`, `bearerCredentials`,
  `consumerCredentials`.
- `FartherShoreError` / `FartherShoreTransportError` with `toJSON()`, and a
  single error-envelope reader (`errorEnvelopeOf`, `diagnosticsOf`).
- `transport.raw()` for untyped requests to any path. It never follows a
  redirect: any 3xx is `REDIRECT_NOT_FOLLOWED` with `details.location`,
  never retried, and reported as an unknown outcome for a write.
