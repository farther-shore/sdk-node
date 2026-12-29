export type paths = Record<string, never>;
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        LiveContract: {
            productionRevisionId: number;
            /** @description What stops live edits now, or null. RELEASE_REQUIRED: publish a release first. SDK_UPGRADE_REQUIRED: upgrade the Business SDK in your repository and release again. */
            editBlocker: ("RELEASE_REQUIRED" | "SDK_UPGRADE_REQUIRED") | null;
            aheadOfCode: boolean;
            unfinishedOperation: components["schemas"]["ContractOperation"] | null;
            editSet: components["schemas"]["ContractEditSet"];
            /** @description Null until a release has reached customers. */
            contract: {
                plans: {
                    key: string;
                    name: string;
                    /** @description Set when the plan was added live and is not in the code. */
                    added?: {
                        /** @description The plan in the code it was copied from. */
                        from: string;
                        author: string;
                        /** Format: date-time */
                        at: string;
                    };
                    /**
                     * @description Set when customers are on the plan, so it can't be removed. Turn off self-serve purchases to stop selling it.
                     * @constant
                     */
                    hasCustomers?: true;
                    /**
                     * @description Set when a live edit added this and the code does not have it. Leave that edit out to take it away again.
                     * @constant
                     */
                    trialAdded?: true;
                    description: {
                        value: string | null;
                        /** @constant */
                        source: "code";
                    } | {
                        value: string | null;
                        /** @constant */
                        source: "edited";
                        author: string;
                        /** Format: date-time */
                        at: string;
                    };
                    details: {
                        value: string[];
                        /** @constant */
                        source: "code";
                    } | {
                        value: string[];
                        /** @constant */
                        source: "edited";
                        author: string;
                        /** Format: date-time */
                        at: string;
                    };
                    selfServe: {
                        value: boolean;
                        /** @constant */
                        source: "code";
                    } | {
                        value: boolean;
                        /** @constant */
                        source: "edited";
                        author: string;
                        /** Format: date-time */
                        at: string;
                    };
                    /** @description Recurring amount in USD cents. */
                    price: {
                        value: number | null;
                        /** @constant */
                        source: "code";
                    } | {
                        value: number | null;
                        /** @constant */
                        source: "edited";
                        author: string;
                        /** Format: date-time */
                        at: string;
                    };
                    interval: string | null;
                    /** @description How often the recurring amount is charged. */
                    billingPeriod?: {
                        value: string | null;
                        /** @constant */
                        source: "code";
                    } | {
                        value: string | null;
                        /** @constant */
                        source: "edited";
                        author: string;
                        /** Format: date-time */
                        at: string;
                    };
                    trialDays: {
                        value: number | null;
                        /** @constant */
                        source: "code";
                    } | {
                        value: number | null;
                        /** @constant */
                        source: "edited";
                        author: string;
                        /** Format: date-time */
                        at: string;
                    };
                    trialUsage: {
                        value: string | null;
                        /** @constant */
                        source: "code";
                    } | {
                        value: string | null;
                        /** @constant */
                        source: "edited";
                        author: string;
                        /** Format: date-time */
                        at: string;
                    };
                    limits: {
                        meterKey: string;
                        window: {
                            [key: string]: unknown;
                        };
                        /**
                         * @description Set when a live edit added this and the code does not have it. Leave that edit out to take it away again.
                         * @constant
                         */
                        added?: true;
                        capacity: {
                            value: number;
                            /** @constant */
                            source: "code";
                        } | {
                            value: number;
                            /** @constant */
                            source: "edited";
                            author: string;
                            /** Format: date-time */
                            at: string;
                        };
                        options: {
                            value: {
                                [key: string]: unknown;
                            };
                            /** @constant */
                            source: "code";
                        } | {
                            value: {
                                [key: string]: unknown;
                            };
                            /** @constant */
                            source: "edited";
                            author: string;
                            /** Format: date-time */
                            at: string;
                        };
                    }[];
                    resourceLimits: {
                        resourceKey: string;
                        /**
                         * @description Set when a live edit added this and the code does not have it. Leave that edit out to take it away again.
                         * @constant
                         */
                        added?: true;
                        maximum: {
                            value: number;
                            /** @constant */
                            source: "code";
                        } | {
                            value: number;
                            /** @constant */
                            source: "edited";
                            author: string;
                            /** Format: date-time */
                            at: string;
                        };
                    }[];
                    included: {
                        unit: {
                            [key: string]: unknown;
                        };
                        cadence: string;
                        usage: string[];
                        /**
                         * @description Set when a live edit added this and the code does not have it. Leave that edit out to take it away again.
                         * @constant
                         */
                        added?: true;
                        amount: {
                            value: string;
                            /** @constant */
                            source: "code";
                        } | {
                            value: string;
                            /** @constant */
                            source: "edited";
                            author: string;
                            /** Format: date-time */
                            at: string;
                        };
                    }[];
                    /** @description Keys of the pricing this plan uses. */
                    usagePricing?: string[];
                    /** @description Keys of the top-up packs this plan offers. */
                    topUps?: string[];
                }[];
                topUps: {
                    key: string;
                    /**
                     * @description Set when a live edit added this and the code does not have it. Leave that edit out to take it away again.
                     * @constant
                     */
                    added?: true;
                    pack: {
                        value: {
                            priceUsdMinor: number;
                            grant: {
                                [key: string]: unknown;
                            };
                        };
                        /** @constant */
                        source: "code";
                    } | {
                        value: {
                            priceUsdMinor: number;
                            grant: {
                                [key: string]: unknown;
                            };
                        };
                        /** @constant */
                        source: "edited";
                        author: string;
                        /** Format: date-time */
                        at: string;
                    };
                }[];
                /** @description The measures each meter counts. */
                meters?: {
                    key: string;
                    measures: string[];
                }[];
                /** @description What limits, included usage and top-up packs can name. */
                choices?: {
                    meters: {
                        key: string;
                        name: string;
                    }[];
                    resources: string[];
                    offerings: string[];
                };
                /** @description Plans in the code that a live edit removed. */
                removedPlans?: {
                    key: string;
                    name: string;
                    author: string;
                    /** Format: date-time */
                    at: string;
                }[];
                catalogRates: {
                    pricingFamilyKey: string;
                    /** @description The meter this rate prices. */
                    meterKey?: string;
                    selector: {
                        [key: string]: unknown;
                    };
                    rate: {
                        value: {
                            [key: string]: unknown;
                        } | {
                            [key: string]: unknown;
                        }[];
                        /** @constant */
                        source: "code";
                    } | {
                        value: {
                            [key: string]: unknown;
                        } | {
                            [key: string]: unknown;
                        }[];
                        /** @constant */
                        source: "edited";
                        author: string;
                        /** Format: date-time */
                        at: string;
                    };
                }[];
            } | null;
        };
        ContractComparison: {
            commit: string;
            aheadOfCode: boolean;
            productionRevisionId: number;
            exact: boolean;
            difference: components["schemas"]["ContractDifference"];
            differenceDigest: string;
        } | {
            commit: string;
            aheadOfCode: boolean;
            productionRevisionId: number;
            exact: null;
            difference: null;
            differenceDigest: null;
        };
        ContractPreviewPending: {
            previewId: string;
            /** @constant */
            status: "pending";
        };
        ContractPreview: components["schemas"]["ContractPreviewPending"] | {
            previewId: string;
            /** @constant */
            status: "failed";
            /** @description A sentence that says what to fix. When there is none, OUTPUT_SCOPE_CHANGED if the build changed more than the requested edits, otherwise BUILD_FAILED. */
            reason: string;
        } | {
            difference: components["schemas"]["ContractDifference"];
            differenceDigest: string;
            /** @constant */
            status: "ready";
            previewId: string;
            impact: components["schemas"]["ContractImpact"];
            artifactDigest: string;
            /** @constant */
            baselineReproduced: true;
            /** @constant */
            outputScopeVerified: true;
        };
        ContractDiscardPreview: {
            difference: components["schemas"]["ContractDifference"];
            differenceDigest: string;
            /** @constant */
            status: "ready";
            previewId: string;
            impact: components["schemas"]["ContractImpact"];
        };
        ContractOperation: {
            operationId: string;
            /** @enum {string} */
            status: "pending" | "accepted" | "activated" | "serving" | "failed" | "superseded";
            accepted: boolean;
            activated: boolean;
            serving: boolean;
            productionRevisionId: number;
            reason: string | null;
        };
        ContractOperationReference: {
            operationId: string;
        };
        ContractDifference: {
            /** @constant */
            version: 1;
            digest: string;
            changes: {
                path: string[];
                from?: unknown;
                to?: unknown;
            }[];
        };
        ContractImpact: {
            plans: {
                planKey: string;
                immediate: number;
                period_end: number;
                afterNotice: number;
                aliased: number;
                routeAccessLost: number;
                openCheckoutsToExpire: number;
                openCheckoutsRetained: number;
            }[];
            unverified?: {
                planKey: string;
                subscribers: number;
            }[];
        };
        StartContractPreviewRequest: {
            productionRevisionId: number;
            /** @constant */
            removeOmittedEdits?: true;
            editSet: components["schemas"]["ContractEditSet"];
        };
        ApplyContractPreviewRequest: {
            differenceDigest: string;
            acceptBreaking?: boolean;
            previewId: string;
        };
        PreviewContractDiscardRequest: {
            productionRevisionId: number;
        };
        ContractEditSet: {
            /** @constant */
            schemaVersion: 1;
            edits: ({
                /** @constant */
                op: "plan";
                planKey: string;
                value: {
                    from: string;
                    name: string;
                } | null;
            } | {
                /** @constant */
                op: "plan.description";
                planKey: string;
                value: string;
            } | {
                /** @constant */
                op: "plan.details";
                planKey: string;
                value: string[];
            } | {
                /** @constant */
                op: "plan.selfServe";
                planKey: string;
                value: boolean;
            } | {
                /** @constant */
                op: "plan.trial";
                planKey: string;
                value: {
                    trialDays?: number;
                    /** @enum {string} */
                    trialUsage?: "capped" | "unlimited";
                } | null;
            } | {
                /** @constant */
                op: "plan.price";
                planKey: string;
                value: number;
            } | {
                /** @constant */
                op: "plan.interval";
                planKey: string;
                /** @enum {string} */
                value: "month" | "year";
            } | {
                /** @constant */
                op: "meter.limit";
                planKey: string;
                meterKey: string;
                /** @enum {string} */
                window: "second" | "minute" | "hour" | "day" | "week" | "month";
                value: {
                    capacity: number;
                    temporal?: {
                        /** @enum {string} */
                        strategy: "fixed_window" | "sliding_window";
                    } | {
                        /** @constant */
                        strategy: "token_bucket";
                        bucketCapacity: string;
                        refillRatePerSecond: string;
                    };
                } | null;
            } | {
                /** @constant */
                op: "resource.limit";
                planKey: string;
                resourceKey: string;
                value: number | null;
            } | {
                /** @constant */
                op: "included.amount";
                planKey: string;
                unit: {
                    /** @constant */
                    kind: "usd";
                } | {
                    /** @constant */
                    kind: "money";
                    code: string;
                } | {
                    /** @constant */
                    kind: "credits";
                    key: string;
                };
                /** @enum {string} */
                cadence: "once" | "membership_period";
                usage: string[];
                value: string | null;
            } | {
                /** @constant */
                op: "topUp.pack";
                topUpKey: string;
                value: (number | {
                    priceUsdMinor: number;
                    usage: string[];
                    plans: string[];
                }) | null;
            } | {
                /** @constant */
                op: "catalog.rate";
                pricingFamilyKey: string;
                selector: {
                    measurementKey: string;
                    item?: {
                        provider: string;
                        model: string;
                    };
                    where?: {
                        dimensionKey: string;
                        value: string;
                    }[];
                };
                value: {
                    num: string;
                    den: string;
                };
            })[];
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export type operations = Record<string, never>;
