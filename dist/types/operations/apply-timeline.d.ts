import type { ApplyTimelineEntry } from "../types.js";
type EnvScoped = {
    businessId: string;
    env?: string;
};
/**
 * The entry a selector names. Core serves only the listing, so the read
 * selects from it, precision-first: id, then release tag (re-releases share
 * one commit, so the tag must win over a SHA match), PR number, branch, and
 * finally a commit-SHA prefix.
 */
export declare function selectTimelineEntry(entries: readonly ApplyTimelineEntry[], selector: string): ApplyTimelineEntry | undefined;
export declare const applyTimelineOperations: {
    "applyTimeline.list": import("./define.js").OperationEntry<EnvScoped, {
        data: import("../generated/schemas.js").components["schemas"]["ApplyTimelineEntry"][];
        environmentId: string | null;
    }, {
        data: import("../generated/schemas.js").components["schemas"]["ApplyTimelineEntry"][];
        environmentId: string | null;
    }, false>;
    "applyTimeline.read": import("./define.js").OperationEntry<EnvScoped & {
        /** An entry id, release tag, PR number, branch, or commit-SHA prefix. */
        selector: string;
    }, {
        id: string;
        source: "github_pr" | "github_push" | "github_release";
        status: "pending" | "running" | "passed" | "failed" | "applied" | "deferred" | "stale";
        branch: string;
        baseBranch: string | null;
        defaultBranch: string | null;
        commitSha: string;
        repoFullName: string;
        prNumber: number | null;
        releaseTag: string | null;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
        semanticDiff: {
            diffSummary: {
                hasChanges: boolean;
                productFieldChanges: number;
                gatewayFieldChanges: number;
                billingFieldChanges: number;
                plansAdded: number;
                plansRemoved: number;
                plansModified: number;
                pricingPoliciesChanged: number;
                economicChange: boolean;
            } | null;
            semanticChanges: {
                domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                kind: string;
                path: string;
                from: unknown;
                to: unknown;
                additive: boolean;
                rationale?: string;
            }[] | null;
            riskSummary: {
                level: "safe" | "non_blocking" | "economic_risk" | "blocking";
                byDomain: {
                    economic_contract: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    entitlement_surface: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    operational_policy: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    compatibility_lifecycle: "safe" | "non_blocking" | "economic_risk" | "blocking";
                };
                blockingReasons: string[];
            } | null;
            lifecyclePlan: {
                requiresSubscriptionMigration: boolean;
                actions: {
                    domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                    action: "no_op" | "migrate_at_renewal" | "migrate_immediately" | "replay" | "block";
                    rationale: string;
                }[];
            } | null;
        };
        checks: {
            name: string;
            status: "pending" | "running" | "passed" | "failed" | "skipped";
            summary: string | null;
        }[];
        apply: {
            id: string;
            overallStatus: "pending" | "running" | "succeeded" | "failed" | "skipped";
            phases: {
                build: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                compile: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                accept: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                publish: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                billing: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                } | null;
            };
        } | null;
        existingSubscribers?: {
            planKey: string;
            fromCompiledPlanId: string;
            toCompiledPlanId: string;
            timing: "aliased" | "immediate" | "period_end";
            cohorts: number;
            reasons: string[];
        }[];
    }, {
        id: string;
        source: "github_pr" | "github_push" | "github_release";
        status: "pending" | "running" | "passed" | "failed" | "applied" | "deferred" | "stale";
        branch: string;
        baseBranch: string | null;
        defaultBranch: string | null;
        commitSha: string;
        repoFullName: string;
        prNumber: number | null;
        releaseTag: string | null;
        environmentId: string | null;
        createdAt: string;
        updatedAt: string;
        semanticDiff: {
            diffSummary: {
                hasChanges: boolean;
                productFieldChanges: number;
                gatewayFieldChanges: number;
                billingFieldChanges: number;
                plansAdded: number;
                plansRemoved: number;
                plansModified: number;
                pricingPoliciesChanged: number;
                economicChange: boolean;
            } | null;
            semanticChanges: {
                domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                kind: string;
                path: string;
                from: unknown;
                to: unknown;
                additive: boolean;
                rationale?: string;
            }[] | null;
            riskSummary: {
                level: "safe" | "non_blocking" | "economic_risk" | "blocking";
                byDomain: {
                    economic_contract: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    entitlement_surface: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    operational_policy: "safe" | "non_blocking" | "economic_risk" | "blocking";
                    compatibility_lifecycle: "safe" | "non_blocking" | "economic_risk" | "blocking";
                };
                blockingReasons: string[];
            } | null;
            lifecyclePlan: {
                requiresSubscriptionMigration: boolean;
                actions: {
                    domain: "economic_contract" | "entitlement_surface" | "operational_policy" | "compatibility_lifecycle";
                    action: "no_op" | "migrate_at_renewal" | "migrate_immediately" | "replay" | "block";
                    rationale: string;
                }[];
            } | null;
        };
        checks: {
            name: string;
            status: "pending" | "running" | "passed" | "failed" | "skipped";
            summary: string | null;
        }[];
        apply: {
            id: string;
            overallStatus: "pending" | "running" | "succeeded" | "failed" | "skipped";
            phases: {
                build: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                compile: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                accept: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                publish: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                };
                billing: {
                    status: "pending" | "running" | "succeeded" | "failed" | "skipped";
                    startedAt: string | null;
                    finishedAt: string | null;
                    error: string | null;
                } | null;
            };
        } | null;
        existingSubscribers?: {
            planKey: string;
            fromCompiledPlanId: string;
            toCompiledPlanId: string;
            timing: "aliased" | "immediate" | "period_end";
            cohorts: number;
            reasons: string[];
        }[];
    }, false>;
};
export {};
