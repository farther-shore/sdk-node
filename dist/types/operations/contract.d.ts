import type { components } from "../generated/contract.js";
type Business = {
    businessId: string;
};
export declare const contractOperations: {
    "businesses.contract.liveRead": import("./define.js").OperationEntry<Business, {
        productionRevisionId: number;
        editBlocker: ("RELEASE_REQUIRED" | "SDK_UPGRADE_REQUIRED") | null;
        aheadOfCode: boolean;
        unfinishedOperation: components["schemas"]["ContractOperation"] | null;
        editSet: components["schemas"]["ContractEditSet"];
        contract: {
            plans: {
                key: string;
                name: string;
                added?: {
                    from: string;
                    author: string;
                    at: string;
                };
                hasCustomers?: true;
                trialAdded?: true;
                description: {
                    value: string | null;
                    source: "code";
                } | {
                    value: string | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                details: {
                    value: string[];
                    source: "code";
                } | {
                    value: string[];
                    source: "edited";
                    author: string;
                    at: string;
                };
                selfServe: {
                    value: boolean;
                    source: "code";
                } | {
                    value: boolean;
                    source: "edited";
                    author: string;
                    at: string;
                };
                price: {
                    value: number | null;
                    source: "code";
                } | {
                    value: number | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                interval: string | null;
                billingPeriod?: {
                    value: string | null;
                    source: "code";
                } | {
                    value: string | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                trialDays: {
                    value: number | null;
                    source: "code";
                } | {
                    value: number | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                trialUsage: {
                    value: string | null;
                    source: "code";
                } | {
                    value: string | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                limits: {
                    meterKey: string;
                    window: {
                        [key: string]: unknown;
                    };
                    added?: true;
                    capacity: {
                        value: number;
                        source: "code";
                    } | {
                        value: number;
                        source: "edited";
                        author: string;
                        at: string;
                    };
                    options: {
                        value: {
                            [key: string]: unknown;
                        };
                        source: "code";
                    } | {
                        value: {
                            [key: string]: unknown;
                        };
                        source: "edited";
                        author: string;
                        at: string;
                    };
                }[];
                resourceLimits: {
                    resourceKey: string;
                    added?: true;
                    maximum: {
                        value: number;
                        source: "code";
                    } | {
                        value: number;
                        source: "edited";
                        author: string;
                        at: string;
                    };
                }[];
                included: {
                    unit: {
                        [key: string]: unknown;
                    };
                    cadence: string;
                    usage: string[];
                    added?: true;
                    amount: {
                        value: string;
                        source: "code";
                    } | {
                        value: string;
                        source: "edited";
                        author: string;
                        at: string;
                    };
                }[];
                usagePricing?: string[];
                topUps?: string[];
            }[];
            topUps: {
                key: string;
                added?: true;
                pack: {
                    value: {
                        priceUsdMinor: number;
                        grant: {
                            [key: string]: unknown;
                        };
                    };
                    source: "code";
                } | {
                    value: {
                        priceUsdMinor: number;
                        grant: {
                            [key: string]: unknown;
                        };
                    };
                    source: "edited";
                    author: string;
                    at: string;
                };
            }[];
            meters?: {
                key: string;
                measures: string[];
            }[];
            choices?: {
                meters: {
                    key: string;
                    name: string;
                }[];
                resources: string[];
                offerings: string[];
            };
            removedPlans?: {
                key: string;
                name: string;
                author: string;
                at: string;
            }[];
            catalogRates: {
                pricingFamilyKey: string;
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
                    source: "code";
                } | {
                    value: {
                        [key: string]: unknown;
                    } | {
                        [key: string]: unknown;
                    }[];
                    source: "edited";
                    author: string;
                    at: string;
                };
            }[];
        } | null;
    }, {
        productionRevisionId: number;
        editBlocker: ("RELEASE_REQUIRED" | "SDK_UPGRADE_REQUIRED") | null;
        aheadOfCode: boolean;
        unfinishedOperation: components["schemas"]["ContractOperation"] | null;
        editSet: components["schemas"]["ContractEditSet"];
        contract: {
            plans: {
                key: string;
                name: string;
                added?: {
                    from: string;
                    author: string;
                    at: string;
                };
                hasCustomers?: true;
                trialAdded?: true;
                description: {
                    value: string | null;
                    source: "code";
                } | {
                    value: string | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                details: {
                    value: string[];
                    source: "code";
                } | {
                    value: string[];
                    source: "edited";
                    author: string;
                    at: string;
                };
                selfServe: {
                    value: boolean;
                    source: "code";
                } | {
                    value: boolean;
                    source: "edited";
                    author: string;
                    at: string;
                };
                price: {
                    value: number | null;
                    source: "code";
                } | {
                    value: number | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                interval: string | null;
                billingPeriod?: {
                    value: string | null;
                    source: "code";
                } | {
                    value: string | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                trialDays: {
                    value: number | null;
                    source: "code";
                } | {
                    value: number | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                trialUsage: {
                    value: string | null;
                    source: "code";
                } | {
                    value: string | null;
                    source: "edited";
                    author: string;
                    at: string;
                };
                limits: {
                    meterKey: string;
                    window: {
                        [key: string]: unknown;
                    };
                    added?: true;
                    capacity: {
                        value: number;
                        source: "code";
                    } | {
                        value: number;
                        source: "edited";
                        author: string;
                        at: string;
                    };
                    options: {
                        value: {
                            [key: string]: unknown;
                        };
                        source: "code";
                    } | {
                        value: {
                            [key: string]: unknown;
                        };
                        source: "edited";
                        author: string;
                        at: string;
                    };
                }[];
                resourceLimits: {
                    resourceKey: string;
                    added?: true;
                    maximum: {
                        value: number;
                        source: "code";
                    } | {
                        value: number;
                        source: "edited";
                        author: string;
                        at: string;
                    };
                }[];
                included: {
                    unit: {
                        [key: string]: unknown;
                    };
                    cadence: string;
                    usage: string[];
                    added?: true;
                    amount: {
                        value: string;
                        source: "code";
                    } | {
                        value: string;
                        source: "edited";
                        author: string;
                        at: string;
                    };
                }[];
                usagePricing?: string[];
                topUps?: string[];
            }[];
            topUps: {
                key: string;
                added?: true;
                pack: {
                    value: {
                        priceUsdMinor: number;
                        grant: {
                            [key: string]: unknown;
                        };
                    };
                    source: "code";
                } | {
                    value: {
                        priceUsdMinor: number;
                        grant: {
                            [key: string]: unknown;
                        };
                    };
                    source: "edited";
                    author: string;
                    at: string;
                };
            }[];
            meters?: {
                key: string;
                measures: string[];
            }[];
            choices?: {
                meters: {
                    key: string;
                    name: string;
                }[];
                resources: string[];
                offerings: string[];
            };
            removedPlans?: {
                key: string;
                name: string;
                author: string;
                at: string;
            }[];
            catalogRates: {
                pricingFamilyKey: string;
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
                    source: "code";
                } | {
                    value: {
                        [key: string]: unknown;
                    } | {
                        [key: string]: unknown;
                    }[];
                    source: "edited";
                    author: string;
                    at: string;
                };
            }[];
        } | null;
    }, false>;
    "businesses.contract.compare": import("./define.js").OperationEntry<Business & {
        commit: string;
    }, {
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
    }, {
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
    }, false>;
    "businesses.contract.preview": import("./define.js").OperationEntry<Business & {
        productionRevisionId: number;
        removeOmittedEdits?: true;
        editSet: components["schemas"]["ContractEditSet"];
    }, {
        previewId: string;
        status: "pending";
    }, {
        previewId: string;
        status: "pending";
    }, false>;
    "businesses.contract.previewRead": import("./define.js").OperationEntry<Business & {
        previewId: string;
    }, {
        previewId: string;
        status: "pending";
    } | {
        previewId: string;
        status: "failed";
        reason: string;
    } | {
        difference: components["schemas"]["ContractDifference"];
        differenceDigest: string;
        status: "ready";
        previewId: string;
        impact: components["schemas"]["ContractImpact"];
        artifactDigest: string;
        baselineReproduced: true;
        outputScopeVerified: true;
    }, {
        previewId: string;
        status: "pending";
    } | {
        previewId: string;
        status: "failed";
        reason: string;
    } | {
        difference: components["schemas"]["ContractDifference"];
        differenceDigest: string;
        status: "ready";
        previewId: string;
        impact: components["schemas"]["ContractImpact"];
        artifactDigest: string;
        baselineReproduced: true;
        outputScopeVerified: true;
    }, false>;
    "businesses.contract.apply": import("./define.js").OperationEntry<Business & {
        differenceDigest: string;
        acceptBreaking?: boolean;
        previewId: string;
    }, {
        operationId: string;
    }, {
        operationId: string;
    }, false>;
    "businesses.contract.discard": import("./define.js").OperationEntry<Business & {
        productionRevisionId: number;
    }, {
        difference: components["schemas"]["ContractDifference"];
        differenceDigest: string;
        status: "ready";
        previewId: string;
        impact: components["schemas"]["ContractImpact"];
    }, {
        difference: components["schemas"]["ContractDifference"];
        differenceDigest: string;
        status: "ready";
        previewId: string;
        impact: components["schemas"]["ContractImpact"];
    }, false>;
    "businesses.contract.operationRead": import("./define.js").OperationEntry<Business & {
        operationId: string;
    }, {
        operationId: string;
        status: "pending" | "accepted" | "activated" | "serving" | "failed" | "superseded";
        accepted: boolean;
        activated: boolean;
        serving: boolean;
        productionRevisionId: number;
        reason: string | null;
    }, {
        operationId: string;
        status: "pending" | "accepted" | "activated" | "serving" | "failed" | "superseded";
        accepted: boolean;
        activated: boolean;
        serving: boolean;
        productionRevisionId: number;
        reason: string | null;
    }, false>;
};
export {};
