import type { Method } from "./surface-types.js";
/** The namespaced Farther Shore API (`createFartherShore`). */
export interface FartherShoreApi {
    readonly account: {
        readonly erasure: {
            /**
             * Read your account deletion status
             *
             * Read progress or refusal for your own account deletion request.
             *
             * Operation `account_erasure.read` · read · requires `account_erasure:read`.
             */
            readonly read: Method<"account.erasure.read">;
        };
    };
    readonly activity: {
        /**
         * List activity
         *
         * Read business activity and its freshness.
         *
         * Operation `activity.list` · read · requires `analytics:read`.
         */
        readonly list: Method<"activity.list">;
        /**
         * Retrieve activity
         *
         * Read business activity and its freshness.
         *
         * Operation `activity.retrieve` · read · requires `analytics:read`.
         */
        readonly retrieve: Method<"activity.retrieve">;
        /**
         * Trace activity
         *
         * Read business activity and its freshness.
         *
         * Operation `activity.trace` · read · requires `analytics:read`.
         */
        readonly trace: Method<"activity.trace">;
    };
    readonly agents: {
        /**
         * Turn the Operator off (stops runs + billing)
         *
         * Turn the Operator off: the dispatcher stops scheduling runs and agent-work billing stops accruing. Re-enable at any time.
         *
         * Operation `agents.disable` · write · requires `agent:configure` · reconcile an unknown outcome with `agents.status`.
         */
        readonly disable: Method<"agents.disable">;
        /**
         * Turn the Operator on (creates it on first enable)
         *
         * Turn the business's Operator agent on (created on first enable). It runs autonomously on its cadence; agent-work billing accrues while enabled.
         *
         * Operation `agents.enable` · write · requires `agent:configure` · reconcile an unknown outcome with `agents.status`.
         */
        readonly enable: Method<"agents.enable">;
        /**
         * List a business's operating agents + enableable roles
         *
         * The agent roster for a business: the enabled/disabled Operator plus any roles that can still be enabled. Read-only.
         *
         * Operation `agents.list` · read · requires `agent:read`.
         */
        readonly list: Method<"agents.list">;
        readonly runs: {
            /**
             * One run's full paper trail: trace, launches, action receipts
             *
             * One run's full audit view: the orchestrator's trace summary (composed launches, verify flags, catalog changes), the per-launch performance ledger, and every platform-action receipt. Read-only.
             *
             * Operation `agents.runs.show` · read · requires `agent:read`.
             */
            readonly show: Method<"agents.runs.show">;
        };
        /**
         * The Operator's activation state, recent runs, and usage totals
         *
         * The Operator's activation state, recent run history (newest-first), and lifetime usage totals (LLM tokens + actions). Read-only.
         *
         * Operation `agents.status` · read · requires `agent:read`.
         */
        readonly status: Method<"agents.status">;
    };
    readonly analytics: {
        /**
         * Discover analytics metrics, dimensions, tables, activity and events
         *
         * Read the analytics catalog and release-aware dimension values for one business.
         *
         * Operation `analytics.catalog` · read · requires `analytics:read`.
         */
        readonly catalog: Method<"analytics.catalog">;
        /**
         * Describe one analytics catalog entry
         *
         * Operation `analytics.catalog` · read · requires `analytics:read`.
         */
        readonly catalogEntry: Method<"analytics.catalogEntry">;
        /**
         * Run an analytics cohort retention analysis
         *
         * Group customers by the period of a start step and report the share returning with a return step in each later period. Analytics data is not region-pinned.
         *
         * Operation `analytics.cohorts` · read · requires `analytics:read`.
         */
        readonly cohorts: Method<"analytics.cohorts">;
        /**
         * Run an analytics funnel
         *
         * Count customers through ordered steps (activity or requests) within a window. Analytics data is not region-pinned.
         *
         * Operation `analytics.funnel` · read · requires `analytics:read`.
         */
        readonly funnel: Method<"analytics.funnel">;
        /**
         * Query analytics
         *
         * Query metrics with comparison and change detection. Analytics data is not region-pinned.
         *
         * Operation `analytics.query` · read · requires `analytics:read`.
         */
        readonly query: Method<"analytics.query">;
        /**
         * Read request rows
         *
         * Read individual production requests with selected columns, filters and a cursor. Analytics data is not region-pinned.
         *
         * Operation `analytics.requests` · read · requires `analytics:read`.
         */
        readonly requests: Method<"analytics.requests">;
        readonly retention: {
            /**
             * List analytics retention windows
             *
             * Read the default, chosen and effective retention windows for one business.
             *
             * Operation `analytics.retention.read` · read · requires `analytics:read`.
             */
            readonly read: Method<"analytics.retention.read">;
            /**
             * Change analytics retention
             *
             * Operation `analytics.retention.update` · write · requires `analytics_retention:update` · destructive · reconcile an unknown outcome with `analytics.retention.read`.
             */
            readonly reset: Method<"analytics.retention.reset">;
            /**
             * Change analytics retention
             *
             * Choose a shorter finite analytics retention window or restore its default. Read the current setting after an uncertain result before repeating.
             *
             * Operation `analytics.retention.update` · write · requires `analytics_retention:update` · destructive · reconcile an unknown outcome with `analytics.retention.read`.
             */
            readonly update: Method<"analytics.retention.update">;
        };
    };
    readonly auditLogs: {
        readonly business: {
            /**
             * Export one business's audit logs as CSV
             *
             * Operation `audit_log.business.export` · read · requires `audit_log:export`.
             */
            readonly export: Method<"auditLogs.business.export">;
            /**
             * List one business's audit-log rows
             *
             * Operation `audit_log.business.read` · read · requires `audit_log:read` · cursor pagination.
             */
            readonly read: Method<"auditLogs.business.read">;
        };
        /**
         * Export organization or business-scoped audit logs as CSV
         *
         * Operation `audit_log.export` · read · requires `audit_log:export`.
         */
        readonly export: Method<"auditLogs.export">;
        /**
         * List organization or business-scoped audit-log rows
         *
         * Operation `audit_log.read` · read · requires `audit_log:read` · cursor pagination.
         */
        readonly read: Method<"auditLogs.read">;
    };
    readonly auth: {
        readonly context: {
            /**
             * Issue a short-lived gateway context token for a subscriber member
             *
             * Operation `auth.context.issue` · write · requires `auth_context:issue` · returns a one-time secret.
             */
            readonly issue: Method<"auth.context.issue">;
            /**
             * Read the authenticated caller's identity and runtime context
             *
             * Returns metadata about the authenticated credential and the caller's resolved runtime context (never secrets).
             *
             * Operation `auth.context.read` · read · requires `auth_context:read`.
             */
            readonly read: Method<"auth.context.read">;
        };
        /**
         * List the organizations a user login can act in
         *
         * No opKey · read.
         */
        readonly listOrganizations: Method<"auth.listOrganizations">;
        /**
         * The organization this credential acts in
         *
         * No opKey · read.
         */
        readonly selectedOrganization: Method<"auth.selectedOrganization">;
    };
    readonly automationRules: {
        /**
         * Create an automation rule
         *
         * Operation `automation_rule.create` · write · requires `automation_rule:create` · reconcile an unknown outcome with `automation_rule.read`.
         */
        readonly create: Method<"automationRules.create">;
        /**
         * Delete an automation rule
         *
         * Operation `automation_rule.delete` · write · requires `automation_rule:delete` · destructive · reconcile an unknown outcome with `automation_rule.read`.
         */
        readonly delete: Method<"automationRules.delete">;
        /**
         * Show one automation rule
         *
         * Operation `automation_rule.read` · read · requires `automation_rule:read`.
         */
        readonly get: Method<"automationRules.get">;
        /**
         * List automation rules
         *
         * Operation `automation_rule.read` · read · requires `automation_rule:read` · cursor pagination.
         */
        readonly read: Method<"automationRules.read">;
        /**
         * Update an automation rule
         *
         * Operation `automation_rule.update` · write · requires `automation_rule:update` · reconcile an unknown outcome with `automation_rule.read`.
         */
        readonly update: Method<"automationRules.update">;
    };
    readonly backends: {
        /**
         * Set a backend's origin (every environment unless overridden)
         *
         * Set the origin of a backend declared in business/. Without a scope it sets the `all` deployment, which serves every environment; with scope env:<environment> (or non-production / kind:<kind>, or an origin template with {env}) it creates or updates that override. Farther Shore keeps the default backend's webhook receiver at <origin>/_fs/webhooks, and a business without a default key gets one, returned ONCE as defaultKey.
         *
         * Operation `backend.bind` · write · requires `backend:bind` · returns a one-time secret · supports `dryRun` · reconcile an unknown outcome with `backend.read`.
         */
        readonly bind: Method<"backends.bind">;
        /**
         * Create a backend (default transport: direct)
         *
         * Create a backend deployment for a business. Pick a transport mode: direct (public HTTPS URL, secured by request signing) or tunnel (private outbound-only connection). Mark it default to route traffic to it. With an origin, the default backend gets its webhook receiver at <origin>/_fs/webhooks automatically, and a business without a default key gets one, returned ONCE as defaultKey.
         *
         * Operation `backend.create` · write · requires `backend:create` · returns a one-time secret · supports `dryRun` · reconcile an unknown outcome with `backend.read`.
         */
        readonly create: Method<"backends.create">;
        /**
         * Delete a backend (revokes its secret keys)
         *
         * Delete a backend (origin). Traffic routed to it stops; re-create to restore.
         *
         * Operation `backend.delete` · write · requires `backend:delete` · destructive · reconcile an unknown outcome with `backend.read`.
         */
        readonly delete: Method<"backends.delete">;
        /**
         * List backends for a business (id, scope, name, transport, status)
         *
         * List a business's backend deployments — id, scope (all | production | non-production | kind:<kind> | env:<environment>), name, slug, transport (direct|tunnel), default flag, and derived status. A backend has one deployment per scope; each environment is served by the most specific one. Read-only.
         *
         * Operation `backend.read` · read · requires `backend:read` · offset pagination.
         */
        readonly read: Method<"backends.read">;
    };
    readonly billing: {
        readonly stripe: {
            /**
             * Show the organization Stripe connection a business bills through
             *
             * Read whether a business bills through its organization connected Stripe account and whether that account can take charges and card payments. Read-only. Connecting Stripe is browser-only and has no tool.
             *
             * Operation `stripe_connection.read` · read · requires `stripe_connection:read`.
             */
            readonly read: Method<"billing.stripe.read">;
            /**
             * Show the organization Stripe connection a business bills through
             *
             * Operation `stripe_connection.read` · read · requires `stripe_connection:read`.
             */
            readonly readOrganization: Method<"billing.stripe.readOrganization">;
        };
        readonly taxSettings: {
            /**
             * Show a business's Stripe Tax settings
             *
             * Operation `tax_settings.read` · read · requires `tax_settings:read`.
             */
            readonly read: Method<"billing.taxSettings.read">;
            /**
             * Update a business's Stripe Tax settings
             *
             * Operation `tax_settings.update` · write · requires `tax_settings:update` · reconcile an unknown outcome with `tax_settings.read`.
             */
            readonly update: Method<"billing.taxSettings.update">;
        };
    };
    readonly bulletin: {
        /**
         * Acknowledge a post (the coding agent picked it up)
         *
         * Mark a bulletin post acknowledged — the hand-off signal that the coding agent (or builder) has picked the item up. Forward-only; acknowledging an already-acknowledged post changes nothing.
         *
         * Operation `bulletin.ack` · write · requires `bulletin:ack` · reconcile an unknown outcome with `bulletin.read`.
         */
        readonly ack: Method<"bulletin.ack">;
        /**
         * List the agents' bulletin feed (trends + change requests)
         *
         * The agents' bulletin feed for a business: trend/insight posts (aggregated data + deltas) and change_request posts (the coding agent's backlog — filter --kind change_request --status open). Read-only.
         *
         * Operation `bulletin.list` · read · requires `bulletin:read` · cursor pagination.
         */
        readonly list: Method<"bulletin.list">;
        /**
         * Show one bulletin post (full body + data payload)
         *
         * One bulletin post in full: markdown body, the dataJson payload backing the claim, and for change requests the referenced ChangeSet id + proposal. Read-only.
         *
         * Operation `bulletin.read` · read · requires `bulletin:read`.
         */
        readonly read: Method<"bulletin.read">;
        /**
         * Resolve a post (the work landed)
         *
         * Mark a bulletin post resolved — the referenced work landed (or the trend was addressed). Terminal state.
         *
         * Operation `bulletin.resolve` · write · requires `bulletin:resolve` · reconcile an unknown outcome with `bulletin.read`.
         */
        readonly resolve: Method<"bulletin.resolve">;
    };
    readonly businesses: {
        readonly brand: {
            /**
             * Remove a business icon or logo image
             *
             * Operation `brand.update` · write · requires `brand:update` · reconcile an unknown outcome with `business.read`.
             */
            readonly deleteAsset: Method<"businesses.brand.deleteAsset">;
            /**
             * Update business presentation metadata
             *
             * Update a business's brand and presentation — display name, description, icon, logo (wordmark), key prefix, and organization-page visibility. Plans, pricing, routes, and backend origins are managed through their dedicated surfaces. Only the fields you pass are changed.
             *
             * Operation `brand.update` · write · requires `brand:update` · reconcile an unknown outcome with `business.read`.
             */
            readonly update: Method<"businesses.brand.update">;
            /**
             * Upload a business icon or logo image
             *
             * Operation `brand.update` · write · requires `brand:update` · reconcile an unknown outcome with `business.read`.
             */
            readonly uploadAsset: Method<"businesses.brand.uploadAsset">;
        };
        /**
         * Validate a business-as-code Manifest IR envelope (dry-run compile)
         *
         * Operation `business.compile` · read · requires `business:compile`.
         */
        readonly compile: Method<"businesses.compile">;
        readonly config: {
            /**
             * Show a business's accepted configuration as JSON
             *
             * Operation `rbac.read` · read · requires `business:read`.
             */
            readonly read: Method<"businesses.config.read">;
        };
        readonly configAttempts: {
            /**
             * List rejected configuration attempts for a business
             *
             * Operation `business.config_attempts.read` · read · requires `business:read`.
             */
            readonly read: Method<"businesses.configAttempts.read">;
        };
        readonly contract: {
            /**
             * Show a business's accepted contract synopsis
             *
             * Operation `business.contract.read` · read · requires `business:read`.
             */
            readonly read: Method<"businesses.contract.read">;
        };
        readonly cors: {
            /**
             * Update a business's CORS settings
             *
             * Updates the business's platform-owned CORS settings through the business PATCH surface.
             *
             * Operation `business.cors.update` · write · requires `business:cors_update` · reconcile an unknown outcome with `business.read`.
             */
            readonly update: Method<"businesses.cors.update">;
        };
        /**
         * Create a new business and provision its managed GitHub repo
         *
         * Create a new business and provision its managed GitHub repo. Also issues the business's default key (every environment, every runtime operation) and returns it ONCE as defaultKey — set it as FS_SECRET_KEY in your backend.
         *
         * Operation `business.create` · write · requires `business:create` · returns a one-time secret · reconcile an unknown outcome with `business.list`.
         */
        readonly create: Method<"businesses.create">;
        readonly docs: {
            /**
             * Disable docs for a business (stop publishing/serving docs; scaffold kept in the repo)
             *
             * Disable docs for a business — docs are no longer shown in the portal. The docs scaffold stays in the repo, so enabling them again restores them. Safe to repeat: disabling them when already disabled changes nothing.
             *
             * Operation `business.docs.disable` · write · requires `business:docs_update` · reconcile an unknown outcome with `business.read`.
             */
            readonly disable: Method<"businesses.docs.disable">;
            /**
             * Enable docs for a business (publish/serve docs scaffold)
             *
             * Enable docs for a business — published docs become available in the portal. Safe to repeat: enabling them when already enabled changes nothing.
             *
             * Operation `business.docs.enable` · write · requires `business:docs_update` · reconcile an unknown outcome with `business.read`.
             */
            readonly enable: Method<"businesses.docs.enable">;
            /**
             * Check docs files the way a pull request's docs check does
             *
             * Runs the same docs check a pull request gets on the docs/ files sent, and returns the issues its Docs comment would show. Nothing is saved or published; a repeat returns a fresh result.
             *
             * Operation `business.docs.validate` · read · requires `business:compile`.
             */
            readonly validate: Method<"businesses.docs.validate">;
        };
        /**
         * List businesses in the current org
         *
         * List every business in the authenticated FartherShore workspace (id, name, status). Read-only; use this to discover business ids for the other tools.
         *
         * Operation `business.list` · read · requires `business:read` · offset pagination.
         */
        readonly list: Method<"businesses.list">;
        readonly previewEnv: {
            /**
             * Configure automatic preview-environment creation for a business
             *
             * Configure automatic preview environment creation for a business. Modes: BRANCH_PREFIX creates previews from matching env branches, PULL_REQUEST creates previews for PRs against the default branch, and DISABLED stops automatic creation while explicit `farthershore environments create` continues to work. Pass envBranchPrefix to customize the branch-prefix mode, or null to reset to env/.
             *
             * Operation `business.preview_env.set` · write · requires `business:preview_env_update` · reconcile an unknown outcome with `environment.read`.
             */
            readonly set: Method<"businesses.previewEnv.set">;
        };
        /**
         * Publish a draft business (make it live) and cut a versioned release with an auto-computed semver. Requires at least one plan, a bound backend, and a verified Stripe connection
         *
         * Publish a business — validate its current spec and queue a versioned release with an auto-computed semver. Use business status to prove it is live.
         *
         * Operation `business.publish` · write · requires `business:publish` · supports `dryRun` · reconcile an unknown outcome with `business.status`.
         */
        readonly publish: Method<"businesses.publish">;
        readonly rbac: {
            /**
             * Disable Managed RBAC for a business
             *
             * Disable Managed RBAC for a business. Subscriber roles and assignments are kept, so enabling it again restores them. Safe to repeat: disabling it when already disabled changes nothing.
             *
             * Operation `rbac.disable` · write · requires `business:rbac_update` · destructive · reconcile an unknown outcome with `rbac.read`.
             */
            readonly disable: Method<"businesses.rbac.disable">;
            /**
             * Enable Managed RBAC for a business
             *
             * Enable Managed RBAC for a business. Subscriber organizations can then manage roles in their portal. Safe to repeat: enabling it when already enabled changes nothing.
             *
             * Operation `rbac.enable` · write · requires `business:rbac_update` · reconcile an unknown outcome with `rbac.read`.
             */
            readonly enable: Method<"businesses.rbac.enable">;
            /**
             * Show a business's Managed-RBAC state: the platform `rbacEnabled` flag
             *
             * Show a business's Managed-RBAC state: the platform `rbacEnabled` flag.
             *
             * Operation `rbac.read` · read · requires `business:read`.
             */
            readonly read: Method<"businesses.rbac.read">;
            readonly subjects: {
                /**
                 * List the raw permission subjects subscriber organizations can assemble into their own roles (repo-owned: authored via fs.group permission config in business/)
                 *
                 * List a business's raw permission vocabulary (subject, verbs, escalatory verbs, description). The SDK/compiler do not create roles: each subscribing organization assembles this catalog into its own CUSTOM roles, default, and assignments. Subjects are declared via permission-carrying `fs.group(id, routes, { permission })` in the business/ repo; run `farthershore validate` and push to change them. Read-only.
                 *
                 * Operation `rbac.subjects.read` · read · requires `rbac:read`.
                 */
                readonly read: Method<"businesses.rbac.subjects.read">;
            };
        };
        /**
         * Show a business
         *
         * Operation `business.read` · read · requires `business:read`.
         */
        readonly read: Method<"businesses.read">;
        /**
         * Release what is on the default branch of a live business, with the version picked from what changed
         *
         * Cut the next release of a live business from its default branch. Compares that commit with the last release, picks a major, minor or patch version from what changed (removals and tightened access are major, additions and price changes minor, everything else patch), runs the go-live checks and creates the release, which then deploys. Use a dry run first to see the plan, and business status to prove it is live. A draft business goes live with business publish instead.
         *
         * Operation `business.release` · write · requires `business:publish` · supports `dryRun` · reconcile an unknown outcome with `business.status`.
         */
        readonly release: Method<"businesses.release">;
        readonly releaseTag: {
            /**
             * Choose the prefix of a business's release tags
             *
             * Choose the prefix of a business's release tags. Releases are tagged `<prefix>X.Y.Z`: `v` by default, or for example `release-`, `prod/` or an empty prefix for bare numbers. Changing the prefix continues the version numbers and never renames existing tags.
             *
             * Operation `business.release_tag.set` · write · requires `business:publish` · reconcile an unknown outcome with `business.read`.
             */
            readonly set: Method<"businesses.releaseTag.set">;
        };
        readonly routes: {
            /**
             * List a business's compiled routes
             *
             * Operation `business.routes.read` · read · requires `business:read`.
             */
            readonly read: Method<"businesses.routes.read">;
        };
        /**
         * Show whether one environment is fully live: its lifecycle, release, and whether every part serves that release
         *
         * Check one environment of a business, by id or slug: its lifecycle state, the release it should serve, and whether every part of the environment is serving exactly that release yet. Use it to prove a publish is fully live. Read-only.
         *
         * Operation `business.status` · read · requires `business:read`.
         */
        readonly status: Method<"businesses.status">;
        readonly subdomainAvailability: {
            /**
             * Check whether a slug is free to use as a business subdomain before creating it
             *
             * Check whether a candidate slug is free to use as a business subdomain (normalized, blocked-word and collision checked). Read-only; run before fs_business_create.
             *
             * Operation `business.subdomain_availability.read` · read · requires `business:read`.
             */
            readonly read: Method<"businesses.subdomainAvailability.read">;
        };
    };
    readonly changeSets: {
        /**
         * Simulate + store a preview on a proposed ChangeSet (rides the propose authority)
         *
         * Simulate the impact of a proposed ChangeSet and store the preview (Agent Proposal Flow). Enforced by the same authority as propose — there is no separate preview permission. Read-shaped but writes the stored simulation; does not apply the change.
         *
         * Operation `change_set.preview` · write · requires `change_set:propose` · reconcile an unknown outcome with `change_set.proposal_read`.
         */
        readonly preview: Method<"changeSets.preview">;
        /**
         * List governed ChangeSets proposed against a subscriber
         *
         * List governed ChangeSets proposed against a subscriber (Agent Proposal Flow). Read-only; use it to discover proposal ids + their status before previewing.
         *
         * Operation `change_set.proposal_list` · read · requires `change_set:read` · cursor pagination.
         */
        readonly proposalList: Method<"changeSets.proposalList">;
        /**
         * Read one governed ChangeSet proposed against a subscriber
         *
         * Read one governed ChangeSet proposed against a subscriber (Agent Proposal Flow) — its operations, risk, simulation, approvals, and status. Read-only.
         *
         * Operation `change_set.proposal_read` · read · requires `change_set:read`.
         */
        readonly proposalRead: Method<"changeSets.proposalRead">;
        /**
         * Propose a governed ChangeSet against a subscriber (agent/builder proposer; a human approves + applies in the portal)
         *
         * Propose a governed ChangeSet against a subscriber's live RBAC state (Agent Proposal Flow). Creates a DRAFT proposal that a HUMAN in the subscriber org must preview, approve, and apply in the portal — an agent can propose but never self-approve or apply. Operate-class live-state action; does not edit repo-authored business behavior.
         *
         * Operation `change_set.propose` · write · requires `change_set:propose` · supports `dryRun` · reconcile an unknown outcome with `change_set.proposal_list`.
         */
        readonly propose: Method<"changeSets.propose">;
        readonly timeline: {
            /**
             * List a business's Apply Timeline: repo-triggered manifest applies (PRs, pushes, releases), checks, semantic diffs, and apply phases
             *
             * List a business's Apply Timeline: repo-triggered manifest applies (PRs, pushes, releases), checks, semantic diffs, and apply phases.
             *
             * Operation `apply_timeline.list` · read · requires `apply_timeline:read`.
             */
            readonly list: Method<"changeSets.timeline.list">;
            /**
             * Inspect one Apply Timeline entry by id, release tag, PR number, branch, or commit SHA
             *
             * Inspect one Apply Timeline entry by id, release tag, PR number, branch, or commit SHA.
             *
             * Operation `apply_timeline.read` · read · requires `apply_timeline:read`.
             */
            readonly read: Method<"changeSets.timeline.read">;
        };
    };
    readonly consumers: {
        readonly apiKeys: {
            /**
             * List one subscriber's API keys (metadata only)
             *
             * Operation `consumer.read` · read · requires `consumer:read`.
             */
            readonly list: Method<"consumers.apiKeys.list">;
            /**
             * Revoke one subscriber API key
             *
             * Operation `consumer.block` · write · requires `consumer:block` · destructive · reconcile an unknown outcome with `consumer.read`.
             */
            readonly revoke: Method<"consumers.apiKeys.revoke">;
        };
        readonly balance: {
            /**
             * Read one subscriber's usage-unit balances
             *
             * Operation `consumer.read` · read · requires `consumer:read`.
             */
            readonly read: Method<"consumers.balance.read">;
        };
        /**
         * Block a consumer (revoking every API key) or revoke one of its API keys
         *
         * Blocks a consumer and revokes every active API key, or surgically revokes ONE of the consumer's API keys. Revoked keys stop authenticating.
         *
         * Operation `consumer.block` · write · requires `consumer:block` · destructive · reconcile an unknown outcome with `consumer.read`.
         */
        readonly block: Method<"consumers.block">;
        readonly data: {
            readonly erasure: {
                /**
                 * Read customer erasure status
                 *
                 * Read the progress or refusal of customer data erasure for one business.
                 *
                 * Operation `consumer.data.erasure.read` · read · requires `consumer:read`.
                 */
                readonly read: Method<"consumers.data.erasure.read">;
            };
            /**
             * Export a customer's data
             *
             * Export one customer's data for one business as JSON.
             *
             * Operation `consumer.data.export` · read · requires `consumer:read`.
             */
            readonly export: Method<"consumers.data.export">;
        };
        /**
         * Move one consumer to the active head of their plan lineage
         *
         * Move one consumer onto the current head of their plan lineage immediately. Operates on live subscription state.
         *
         * Operation `consumer.migrate_latest` · write · requires `consumer:migrate_latest` · destructive · reconcile an unknown outcome with `consumer.read`.
         */
        readonly migrateLatest: Method<"consumers.migrateLatest">;
        readonly rbac: {
            /**
             * Turn Managed-RBAC enforcement off for one subscriber
             *
             * Turn Managed-RBAC enforcement OFF for ONE subscriber. This is an ACCESS EXPANSION — with enforcement off, credential permission resolution can return ['*']. Role definitions are preserved for re-enable. Live-state operation; it does not edit repo-authored business behavior.
             *
             * Operation `consumer.rbac.disable` · write · requires `consumer:roles_assign` · destructive · reconcile an unknown outcome with `consumer.read`.
             */
            readonly disable: Method<"consumers.rbac.disable">;
            /**
             * Turn Managed-RBAC enforcement on for one subscriber
             *
             * Turn Managed-RBAC enforcement ON for ONE subscriber, and optionally set the org's default role. Enforcement requires BOTH this flag and the product flag (rbac.enable). Safe to repeat. Live-state operation; it does not edit repo-authored business behavior.
             *
             * Operation `consumer.rbac.enable` · write · requires `consumer:roles_assign` · reconcile an unknown outcome with `consumer.read`.
             */
            readonly enable: Method<"consumers.rbac.enable">;
        };
        /**
         * List a business's consumers, or read one consumer's API keys, balances or Managed-RBAC roles
         *
         * Reads a business's consumers (subscribers). The same capability lists one consumer's API keys (metadata only; key material is never returned), reads its usage-unit balances (exact amounts, with whether each read is live or an estimate), and lists one subscriber's Managed-RBAC roles.
         *
         * Operation `consumer.read` · read · requires `consumer:read`.
         */
        readonly read: Method<"consumers.read">;
        /**
         * Remove a user from live business access
         *
         * Remove a user/consumer from live business access: cancel subscriptions, revoke credentials, purge related live state, and archive the subscriber while retaining billing/audit history. Destructive and convergent on retry; it does not edit repo-authored business behavior.
         *
         * Operation `consumer.remove` · write · requires `consumer:remove` · destructive · reconcile an unknown outcome with `consumer.read`.
         */
        readonly remove: Method<"consumers.remove">;
        readonly role: {
            /**
             * Create a CUSTOM Managed-RBAC role for one subscriber
             *
             * Create a CUSTOM Managed-RBAC role for ONE subscriber from the business's derived permission catalog. A duplicate role key is refused. Live-state operation; it does not edit repo-authored business behavior.
             *
             * Operation `consumer.role.create` · write · requires `consumer:roles_assign` · reconcile an unknown outcome with `consumer.read`.
             */
            readonly create: Method<"consumers.role.create">;
            /**
             * Delete one subscriber Managed-RBAC role
             *
             * Delete ONE subscriber Managed-RBAC role. The key is stripped from every member and credential that holds it and cleared as the org default. Live-state operation; it does not edit repo-authored business behavior.
             *
             * Operation `consumer.role.delete` · write · requires `consumer:roles_assign` · destructive · reconcile an unknown outcome with `consumer.read`.
             */
            readonly delete: Method<"consumers.role.delete">;
            /**
             * List one subscriber's own roles
             *
             * Operation `consumer.read` · read · requires `consumer:read`.
             */
            readonly list: Method<"consumers.role.list">;
            /**
             * Rename or re-permission one subscriber Managed-RBAC role
             *
             * Rename and/or re-permission ONE subscriber Managed-RBAC role. `permissions` is set-replace — the given list becomes the role's full grant. Live-state operation; it does not edit repo-authored business behavior.
             *
             * Operation `consumer.role.update` · write · requires `consumer:roles_assign` · reconcile an unknown outcome with `consumer.read`.
             */
            readonly update: Method<"consumers.role.update">;
        };
        readonly roles: {
            /**
             * Replace a client-org member's Managed-RBAC business roles (builder support override)
             *
             * Support override: replace a client-org member's Managed-RBAC business-role assignment on a business (set-replace — the given list becomes the member's full assignment; an empty list clears it). Role keys must exist in the org's role set. Live-state operation; it does not edit repo-authored business behavior.
             *
             * Operation `consumer.roles.assign` · write · requires `consumer:roles_assign` · reconcile an unknown outcome with `consumer.read`.
             */
            readonly assign: Method<"consumers.roles.assign">;
        };
    };
    readonly environments: {
        /**
         * Create a preview environment bound to a git branch
         *
         * Create a preview environment from its env/NAME branch. The environment name is derived from the branch; names are lowercase slugs of at most 63 characters.
         *
         * Operation `environment.create` · write · requires `environment:create` · reconcile an unknown outcome with `environment.read`.
         */
        readonly create: Method<"environments.create">;
        /**
         * Delete an environment by name
         *
         * Delete an environment by name. Requires --yes.
         *
         * Operation `environment.delete` · write · requires `environment:delete` · destructive · reconcile an unknown outcome with `environment.read`.
         */
        readonly delete: Method<"environments.delete">;
        /**
         * List environments for a business
         *
         * List a business's preview environments (name, branch, hostnames). Production is not an environment row: it is the live business, addressed with `--env production` (or by omitting the environment) on every verb that takes one. The API returns only preview environment rows; the CLI listing prepends a synthetic `production` row with `id: null` and no branch. Read-only.
         *
         * Operation `environment.read` · read · requires `environment:read` · offset pagination.
         */
        readonly read: Method<"environments.read">;
    };
    readonly frontend: {
        /**
         * Roll the business frontend back to a prior release (re-activate its releaseId)
         *
         * Roll a business's frontend back to a prior release by its releaseId (from fs_frontend_status). Flips the live pointer back and pins it. The releaseId must belong to this target's build history.
         *
         * Operation `frontend.rollback` · write · requires `frontend:rollback` · destructive · supports `dryRun` · reconcile an unknown outcome with `frontend.status`.
         */
        readonly rollback: Method<"frontend.rollback">;
        /**
         * Show the current frontend release, recent releases, and recent builds (incl. failure reasons)
         *
         * Read a business's current frontend serve state (uiMode, active release id + producing build, pin flag), the recent SUCCEEDED releases (rollback targets), and the recent builds — a FAILED build's `error` explains why a deploy didn't go live. Read-only.
         *
         * Operation `frontend.status` · read · requires `frontend:read`.
         */
        readonly status: Method<"frontend.status">;
    };
    readonly gitConnections: {
        /**
         * Show whether the organization has connected GitHub
         *
         * Read whether the organization has a GitHub connection, which hosts its business repositories. Read-only. Connecting GitHub happens in the browser; `farthershore github connect` opens it and waits.
         *
         * Operation `git_connection.read` · read · requires `git_connection:read`.
         */
        readonly read: Method<"gitConnections.read">;
    };
    readonly knowledge: {
        readonly business: {
            /**
             * List one business's knowledge resources
             *
             * Operation `knowledge.business.read` · read · requires `knowledge:read` · cursor pagination.
             */
            readonly read: Method<"knowledge.business.read">;
        };
        readonly guide: {
            /**
             * List platform guide resources
             *
             * Operation `knowledge.guide.read` · read · requires `knowledge:read` · cursor pagination.
             */
            readonly read: Method<"knowledge.guide.read">;
        };
    };
    readonly makerTokens: {
        /**
         * List organization-owned access tokens
         *
         * Operation `org_maker_token.list` · read · requires `maker_token:read` · offset pagination.
         */
        readonly list: Method<"makerTokens.list">;
        readonly permissionCatalog: {
            /**
             * List the exact permissions a human may delegate to an org access token
             *
             * Operation `org_maker_token.permission_catalog.read` · read · requires `maker_token:read`.
             */
            readonly read: Method<"makerTokens.permissionCatalog.read">;
        };
        /**
         * Permanently revoke an org access token
         *
         * Operation `org_maker_token.revoke` · write · requires `maker_token:revoke_org` · destructive · reconcile an unknown outcome with `org_maker_token.list`.
         */
        readonly revoke: Method<"makerTokens.revoke">;
    };
    readonly networks: {
        readonly connector: {
            /**
             * Revoke a network connector
             *
             * Stop network rules and revoke connector authority.
             *
             * Operation `network.connector.revoke` · write · requires `organization:manage_networks` · destructive.
             */
            readonly revoke: Method<"networks.connector.revoke">;
        };
        /**
         * Create a tunnel network
         *
         * Create a named organization-scoped or Scale business-scoped tunnel network.
         *
         * Operation `network.create` · write · requires `organization:manage_networks` · reconcile an unknown outcome with `network.list`.
         */
        readonly create: Method<"networks.create">;
        /**
         * Delete a tunnel network
         *
         * Soft-delete a tunnel network, withdraw its ingress rules, and retire its connector generation.
         *
         * Operation `network.delete` · write · requires `organization:manage_networks` · destructive · reconcile an unknown outcome with `network.list`.
         */
        readonly delete: Method<"networks.delete">;
        readonly enrollment: {
            /**
             * Issue a network enrollment
             *
             * Issue one machine-bound network enrollment.
             *
             * Operation `network.enrollment.issue` · write · requires `organization:manage_networks` · returns a one-time secret.
             */
            readonly issue: Method<"networks.enrollment.issue">;
        };
        /**
         * List organization tunnel networks
         *
         * List private tunnel networks, active rules, connectors, and plan capacity for this organization.
         *
         * Operation `network.list` · read · requires `organization:manage_networks`.
         */
        readonly list: Method<"networks.list">;
        readonly rules: {
            /**
             * List ingress rules on a tunnel network
             *
             * List exact (business, backend, environment, epoch) ingress rules attached to a tunnel network.
             *
             * Operation `network.rules.list` · read · requires `organization:manage_networks`.
             */
            readonly list: Method<"networks.rules.list">;
        };
    };
    readonly notifications: {
        readonly preferences: {
            /**
             * Get notification (email) opt-out preferences
             *
             * Operation `notification.preferences.read` · read · requires `notification:preferences_read`.
             */
            readonly read: Method<"notifications.preferences.read">;
            /**
             * Patch notification (email) opt-out preferences
             *
             * Operation `notification.preferences.update` · write · requires `notification:preferences_update` · reconcile an unknown outcome with `notification.preferences.read`.
             */
            readonly update: Method<"notifications.preferences.update">;
        };
    };
    readonly organizations: {
        readonly bulletin: {
            /**
             * List the consolidated bulletin across the organization
             *
             * Operation `organization.bulletin.read` · read · requires `organization_bulletin:read` · cursor pagination.
             */
            readonly read: Method<"organizations.bulletin.read">;
        };
        /**
         * Create a team or company organization
         *
         * Operation `organization.create` · write · requires `organization:create` · reconcile an unknown outcome with `organization.list`.
         */
        readonly create: Method<"organizations.create">;
        readonly invitation: {
            /**
             * Accept an organization invitation
             *
             * Operation `organization.invitation.accept` · write · requires `organization_invitation:accept` · reconcile an unknown outcome with `organization.list`.
             */
            readonly accept: Method<"organizations.invitation.accept">;
            /**
             * List the caller's pending organization invitations
             *
             * Operation `organization.invitation.list` · read · requires `organization_invitation:list`.
             */
            readonly list: Method<"organizations.invitation.list">;
            /**
             * List an organization's outstanding sent invitations
             *
             * Operation `organization.invitation.list_sent` · read · requires `organization_invitation:list`.
             */
            readonly listSent: Method<"organizations.invitation.listSent">;
        };
        /**
         * List builder organizations available to the caller
         *
         * Operation `organization.list` · read · requires `organization:read`.
         */
        readonly list: Method<"organizations.list">;
        readonly member: {
            /**
             * List organization members
             *
             * Operation `organization.member.list` · read · requires `organization_member:list` · offset pagination.
             */
            readonly list: Method<"organizations.member.list">;
        };
        readonly overview: {
            /**
             * Read the organization overview shown on the dashboard
             *
             * Operation `organization.overview.read` · read · requires `organization:read`.
             */
            readonly read: Method<"organizations.overview.read">;
        };
        readonly role: {
            /**
             * List the roles available in an organization
             *
             * Operation `organization.role.list` · read · requires `organization_role:read`.
             */
            readonly list: Method<"organizations.role.list">;
            /**
             * Show one organization role and its exact permissions
             *
             * Operation `organization.role.show` · read · requires `organization_role:read`.
             */
            readonly show: Method<"organizations.role.show">;
        };
        readonly sellerDetails: {
            /**
             * Read the organization's seller details
             *
             * Read the public seller details every business in the organization shows customers on its site, at checkout, on receipts and in emails. They come from the organization's payment account (legal name, support email, postal address, support URL); a business cannot go live until the account has them.
             *
             * Operation `organization.seller_details.read` · read · requires `organization:read`.
             */
            readonly read: Method<"organizations.sellerDetails.read">;
        };
    };
    readonly personalData: {
        /**
         * Export your personal data
         *
         * Download your own account data as JSON. Organization credentials cannot export personal data.
         *
         * Operation `personal_data.export` · read · requires `personal_data:export`.
         */
        readonly export: Method<"personalData.export">;
    };
    readonly personas: {
        /**
         * Issue a fresh fsk_test_ API key in a test environment
         *
         * Issue a one-time test bootstrap key for a business environment — use it to provision a test persona. Returns the key ONCE; store it now.
         *
         * Operation `persona.bootstrap` · write · requires `persona:issue` · returns a one-time secret · reconcile an unknown outcome with `persona.read`.
         */
        readonly bootstrap: Method<"personas.bootstrap">;
        /**
         * Delete a temporary persona and its test-owned identity state
         *
         * Delete a temporary test persona, including its credential, browser access, and test-owned identity state.
         *
         * Operation `persona.delete` · write · requires `persona:revoke` · destructive · reconcile an unknown outcome with `persona.read`.
         */
        readonly delete: Method<"personas.delete">;
        readonly localPreview: {
            /**
             * Create a local-preview persona handoff and proxy lease
             *
             * Operation `persona.local_preview.issue` · write · requires `persona:issue` · returns a one-time secret.
             */
            readonly issue: Method<"personas.localPreview.issue">;
            /**
             * Renew a CLI local-preview proxy lease
             *
             * Operation `persona.local_preview.renew` · write · requires `persona:issue` · destructive · returns a one-time secret.
             */
            readonly renew: Method<"personas.localPreview.renew">;
            /**
             * Revoke a CLI local-preview proxy lease
             *
             * Operation `persona.local_preview.revoke` · write · requires `persona:issue` · destructive.
             */
            readonly revoke: Method<"personas.localPreview.revoke">;
        };
        /**
         * Open a browser signed in as a test persona
         *
         * Operation `persona.login` · write · requires `persona:issue` · returns a one-time secret.
         */
        readonly login: Method<"personas.login">;
        /**
         * List personas for a test environment
         *
         * List a business environment's test personas (id, label, status). Read-only.
         *
         * Operation `persona.read` · read · requires `persona:read`.
         */
        readonly read: Method<"personas.read">;
        /**
         * Rotate a persona's test API key and return the new key once
         *
         * Rotate a test persona's API key. Returns the replacement key once.
         *
         * Operation `persona.rotate` · write · requires `persona:rotate` · destructive · returns a one-time secret · reconcile an unknown outcome with `persona.read`.
         */
        readonly rotate: Method<"personas.rotate">;
    };
    readonly plans: {
        /**
         * List plans for a business
         *
         * List a business's pricing plans (read-only). Plans are managed as code in the business's GitHub repo — to add/change/remove a plan, edit business/ and push; this tool only reads the current state. Without environmentId the PRODUCTION plans are returned; pass environmentId to see what a preview environment serves. Pass the business id from fs_business_list.
         *
         * Operation `plan.read` · read · requires `plan:read` · offset pagination.
         */
        readonly read: Method<"plans.read">;
    };
    readonly platform: {
        readonly denials: {
            /**
             * Explain a denied request
             *
             * Operation `denial.read` · read · requires `denial:read`.
             */
            readonly read: Method<"platform.denials.read">;
        };
        readonly dependents: {
            /**
             * List active dependents for a business route
             *
             * Operation `business_dependents.read` · read · requires `business_dependents:read`.
             */
            readonly read: Method<"platform.dependents.read">;
        };
        readonly legal: {
            /**
             * Read required legal document acceptance
             *
             * Read which current platform legal documents the signed-in person has accepted and the dashboard link for outstanding documents. Acceptance is a human decision in the dashboard.
             *
             * Operation `platform_legal.read` · read · requires `platform_legal:read`.
             */
            readonly read: Method<"platform.legal.read">;
        };
        readonly resourceCounts: {
            /**
             * Report a subscription resource count
             *
             * Operation `resource_count.report` · write · requires `resource_count:report` · reconcile an unknown outcome with `usage.read`.
             */
            readonly report: Method<"platform.resourceCounts.report">;
        };
        readonly workflowControl: {
            /**
             * Preview a historical billing replay
             *
             * Operation `workflow.replay` · read · requires `workflow:replay`.
             */
            readonly replay: Method<"platform.workflowControl.replay">;
            /**
             * Preview restoring a business config commit
             *
             * Operation `workflow.rollback` · read · requires `workflow:rollback`.
             */
            readonly rollback: Method<"platform.workflowControl.rollback">;
        };
    };
    readonly portal: {
        readonly balance: {
            /**
             * Read the signed-in subscriber's usage-unit balances
             *
             * No opKey · read.
             */
            readonly read: Method<"portal.balance.read">;
        };
        readonly serviceAccounts: {
            /**
             * List pending service-account approvals
             *
             * No opKey · read · offset pagination.
             */
            readonly approvals: Method<"portal.serviceAccounts.approvals">;
            /**
             * Approve a pending service-account change (an approved creation returns its one-time secret)
             *
             * No opKey · write · returns a one-time secret.
             */
            readonly approve: Method<"portal.serviceAccounts.approve">;
            /**
             * Create a service account (may return its one-time secret)
             *
             * No opKey · write · returns a one-time secret.
             */
            readonly create: Method<"portal.serviceAccounts.create">;
            /**
             * Deny a pending service-account change
             *
             * No opKey · write.
             */
            readonly deny: Method<"portal.serviceAccounts.deny">;
            /**
             * List the subscribing organization's service accounts
             *
             * No opKey · read · offset pagination.
             */
            readonly list: Method<"portal.serviceAccounts.list">;
            /**
             * Revoke a service account
             *
             * No opKey · write · destructive.
             */
            readonly revoke: Method<"portal.serviceAccounts.revoke">;
            /**
             * Rotate a service account's key (returns the new one-time secret)
             *
             * No opKey · write · destructive · returns a one-time secret.
             */
            readonly rotate: Method<"portal.serviceAccounts.rotate">;
            /**
             * Update a service account (may open a pending approval)
             *
             * No opKey · write.
             */
            readonly update: Method<"portal.serviceAccounts.update">;
        };
        readonly usageLimits: {
            /**
             * List the subscribing organization's usage limits
             *
             * No opKey · read · offset pagination.
             */
            readonly list: Method<"portal.usageLimits.list">;
            /**
             * Remove a usage limit
             *
             * No opKey · write · destructive.
             */
            readonly remove: Method<"portal.usageLimits.remove">;
            /**
             * Create a usage limit, or update one by id
             *
             * No opKey · write.
             */
            readonly set: Method<"portal.usageLimits.set">;
        };
    };
    readonly promoCodes: {
        /**
         * Archive a checkout promo code
         *
         * Archive an API-managed checkout promo code.
         *
         * Operation `promo_code.archive` · write · requires `promo_code:archive` · reconcile an unknown outcome with `promo_code.read`.
         */
        readonly archive: Method<"promoCodes.archive">;
        /**
         * Create an API-managed checkout promo code
         *
         * Create an API-managed checkout promo code. Use percent for percent_off, amountCents for amount_off, and no amount for free_months.
         *
         * Operation `promo_code.create` · write · requires `promo_code:create` · reconcile an unknown outcome with `promo_code.read`.
         */
        readonly create: Method<"promoCodes.create">;
        /**
         * Reactivate an archived checkout promo code
         *
         * Reactivate an archived API-managed checkout promo code.
         *
         * Operation `promo_code.reactivate` · write · requires `promo_code:reactivate` · reconcile an unknown outcome with `promo_code.read`.
         */
        readonly reactivate: Method<"promoCodes.reactivate">;
        /**
         * List API-managed promo codes for checkout
         *
         * List API-managed promo codes for a business. Promo codes are checkout operational state, not repo-authored Business SDK state.
         *
         * Operation `promo_code.read` · read · requires `promo_code:read`.
         */
        readonly read: Method<"promoCodes.read">;
        /**
         * Update an API-managed checkout promo code
         *
         * Update an API-managed checkout promo code. Spec changes rotate the Stripe coupon/promotion code behind the scenes.
         *
         * Operation `promo_code.update` · write · requires `promo_code:update` · reconcile an unknown outcome with `promo_code.read`.
         */
        readonly update: Method<"promoCodes.update">;
    };
    readonly secretKeys: {
        /**
         * Create a secret key (returns it once)
         *
         * Mint an additional secret key (fsrt_), e.g. a dedicated key for one environment (scope env:<environment>) that can act for no other. The business's default key already covers every environment. Returns the plaintext ONCE. Operations default to gateway_verification, metering and health.
         *
         * Operation `secret_key.mint` · write · requires `secret_key:mint` · returns a one-time secret · reconcile an unknown outcome with `secret_key.read`.
         */
        readonly mint: Method<"secretKeys.mint">;
        /**
         * List secret keys for a business
         *
         * List a business's secret keys (fsrt_) — id, last-four, operations, status, and env scope. Read-only; secrets are never shown.
         *
         * Operation `secret_key.read` · read · requires `secret_key:read` · offset pagination.
         */
        readonly read: Method<"secretKeys.read">;
        /**
         * Revoke a secret key
         *
         * Revoke a secret key. The backend using it stops verifying.
         *
         * Operation `secret_key.revoke` · write · requires `secret_key:revoke` · destructive · reconcile an unknown outcome with `secret_key.read`.
         */
        readonly revoke: Method<"secretKeys.revoke">;
        /**
         * Rotate a secret key (returns a fresh FS_SECRET_KEY once)
         *
         * Rotate a secret key: mint a fresh secret carrying the same scope and revoke the old one. Returns the new plaintext token ONCE.
         *
         * Operation `secret_key.rotate` · write · requires `secret_key:rotate` · destructive · returns a one-time secret · reconcile an unknown outcome with `secret_key.read`.
         */
        readonly rotate: Method<"secretKeys.rotate">;
    };
    readonly usage: {
        /**
         * List subscriber-owned usage limits with their current aggregate utilization
         *
         * Operation `usage.read` · read · requires `usage:read` · offset pagination.
         */
        readonly limits: Method<"usage.limits">;
        /**
         * Show usage summary for the last 30 days
         *
         * Read a business's usage summary — request counts (all time and the last 30 days), active API keys, a per-member breakdown, and served requests that can never be rated. Without environmentId this rolls up EVERY environment. Read-only.
         *
         * Operation `usage.read` · read · requires `usage:read`.
         */
        readonly read: Method<"usage.read">;
    };
    readonly variables: {
        /**
         * Create a variable from stdin (secret unless named FS_PUBLIC_*)
         *
         * Creates an immutable variable generation. An FS_PUBLIC_-prefixed name is public (inlined into the frontend bundle); any other name is a write-only secret whose plaintext is accepted once and never returned.
         *
         * Operation `business_variable.create` · write · requires `business_variable:create` · reconcile an unknown outcome with `business_variable.read`.
         */
        readonly create: Method<"variables.create">;
        /**
         * Destroy a revoked secret in Main or preview
         *
         * Permanently destroys ciphertext after acknowledged revocation. Main and preview use the same contract.
         *
         * Operation `business_variable.delete` · write · requires `business_variable:delete` · destructive · reconcile an unknown outcome with `business_variable.read`.
         */
        readonly delete: Method<"variables.delete">;
        readonly operation: {
            /**
             * Read a durable secret mutation operation
             *
             * Reads publication status and frozen impact metadata.
             *
             * Operation `business_variable.operation.read` · read · requires `business_variable:operation_read`.
             */
            readonly read: Method<"variables.operation.read">;
        };
        /**
         * List variables: FS_PUBLIC_* values, secret metadata only
         *
         * Lists variables. Returns readable FS_PUBLIC_* values; every other variable is a write-only secret and only its lifecycle metadata is returned. Each entry includes its business or environment scope and source environmentId.
         *
         * Operation `business_variable.read` · read · requires `business_variable:read`.
         */
        readonly read: Method<"variables.read">;
        /**
         * Revoke runtime access to a secret
         *
         * Revokes runtime access after explicit confirmation and returns a durable operation.
         *
         * Operation `business_variable.revoke` · write · requires `business_variable:revoke` · destructive · reconcile an unknown outcome with `business_variable.read`.
         */
        readonly revoke: Method<"variables.revoke">;
        /**
         * Rotate a variable from stdin (the name, and so the class, is unchanged)
         *
         * Creates an immutable variable generation. An FS_PUBLIC_-prefixed name is public (inlined into the frontend bundle); any other name is a write-only secret whose plaintext is accepted once and never returned.
         *
         * Operation `business_variable.rotate` · write · requires `business_variable:rotate` · reconcile an unknown outcome with `business_variable.read`.
         */
        readonly rotate: Method<"variables.rotate">;
    };
    readonly webhooks: {
        /**
         * Create an API-managed webhook endpoint
         *
         * Create an outbound webhook endpoint for a business. Deliveries are signed by the platform; the receiver verifies them with its secret key.
         *
         * Operation `webhook.create` · write · requires `webhook:create` · reconcile an unknown outcome with `webhook.read`.
         */
        readonly create: Method<"webhooks.create">;
        /**
         * Delete an API-managed webhook endpoint
         *
         * Delete an outbound webhook endpoint.
         *
         * Operation `webhook.delete` · write · requires `webhook:delete` · destructive · reconcile an unknown outcome with `webhook.read`.
         */
        readonly delete: Method<"webhooks.delete">;
        readonly delivery: {
            /**
             * Show one delivery attempt for a webhook endpoint
             *
             * Operation `webhook.delivery.read` · read · requires `webhook:delivery_read`.
             */
            readonly get: Method<"webhooks.delivery.get">;
            readonly payload: {
                /**
                 * Read a webhook delivery payload and response
                 *
                 * Read the exact webhook event envelope and the last response diagnostic. Requires webhook:delivery_payload_read, available to owner and admin user sessions only. Response diagnostics are capped at 4096 characters; unreachable endpoints get a plain-language reason that never names a host or IP.
                 *
                 * Operation `webhook.delivery.payload.read` · read · requires `webhook:delivery_payload_read`.
                 */
                readonly read: Method<"webhooks.delivery.payload.read">;
            };
            /**
             * List recent delivery attempts for a webhook endpoint
             *
             * List recent delivery attempts for a webhook endpoint. Lists omit payloads and response bodies. Single-delivery reads include them only with webhook:delivery_payload_read.
             *
             * Operation `webhook.delivery.read` · read · requires `webhook:delivery_read` · offset pagination.
             */
            readonly read: Method<"webhooks.delivery.read">;
            /**
             * Send one webhook delivery again
             *
             * Queue one delivery to be sent again right away, with the same webhook-id and payload. Works for a delivered, failed or dead delivery; one still being sent is refused. It gets a fresh 72-hour retry window.
             *
             * Operation `webhook.delivery.redeliver` · write · requires `webhook:update` · reconcile an unknown outcome with `webhook.delivery.read`.
             */
            readonly redeliver: Method<"webhooks.delivery.redeliver">;
        };
        readonly eventType: {
            /**
             * List the event names a webhook endpoint can subscribe to
             *
             * List the event names a webhook endpoint can subscribe to, with descriptions.
             *
             * Operation `webhook.event_type.read` · read · requires `webhook:read`.
             */
            readonly read: Method<"webhooks.eventType.read">;
        };
        /**
         * List API-managed webhook endpoints
         *
         * List API-managed outbound webhook endpoints for a business. Read-only.
         *
         * Operation `webhook.read` · read · requires `webhook:read` · offset pagination.
         */
        readonly read: Method<"webhooks.read">;
        /**
         * Send every failed or dead delivery of a webhook endpoint in a time range again
         *
         * Queue every failed or dead delivery of one webhook endpoint created in [since, until) to be sent again right away, each with its own webhook-id and a fresh 72-hour retry window. Returns how many were queued.
         *
         * Operation `webhook.redeliver` · write · requires `webhook:update` · reconcile an unknown outcome with `webhook.delivery.read`.
         */
        readonly redeliver: Method<"webhooks.redeliver">;
        /**
         * Send a signed test event to a webhook endpoint
         *
         * Send a signed test event to an API-managed webhook endpoint and persist the delivery result.
         *
         * Operation `webhook.test` · write · requires `webhook:test` · reconcile an unknown outcome with `webhook.delivery.read`.
         */
        readonly test: Method<"webhooks.test">;
        /**
         * Send a signed sample of a specific event (e.g. payment.failed) to a webhook endpoint
         *
         * Operation `webhook.trigger` · write · requires `webhook:test` · reconcile an unknown outcome with `webhook.delivery.read`.
         */
        readonly trigger: Method<"webhooks.trigger">;
        /**
         * Update a webhook endpoint's URL, events, environment or enabled state
         *
         * Update an API-managed webhook endpoint's URL, event list, environment scope and/or enabled state.
         *
         * Operation `webhook.update` · write · requires `webhook:update` · reconcile an unknown outcome with `webhook.read`.
         */
        readonly update: Method<"webhooks.update">;
    };
}
