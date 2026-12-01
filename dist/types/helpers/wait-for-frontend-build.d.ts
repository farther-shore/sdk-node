import type { CallOptions } from "../operations/define.js";
import type { FrontendBuildRow, FrontendStatusResult } from "../types.js";
/** What the wait calls. `fs` satisfies it. */
export type FrontendStatusSource = {
    frontend: {
        status(input: {
            businessId: string;
            environmentId?: string;
            ref?: string;
        }, options?: CallOptions): Promise<FrontendStatusResult>;
    };
};
/** A build status, or `UNKNOWN` before the wait has seen a build. */
export type BuildWaitStatus = FrontendBuildRow["status"] | "UNKNOWN";
/** A refused build's typed reason, as `frontend status` returns it (e.g.
 *  `FRONTEND_SIGN_IN_MISSING`: the built portal cannot sign visitors in). */
export type BuildDiagnostic = FrontendBuildRow["diagnostics"][number];
export interface BuildWaitResult {
    status: BuildWaitStatus;
    buildId: string | null;
    ref: string | null;
    error: string | null;
    /** Typed reasons for a refused build; `[]` when there are none. */
    diagnostics: BuildDiagnostic[];
    /** True only when the platform serves this exact successful build as custom-react. */
    activated: boolean;
    /** The currently served build, retained for timeout diagnostics. */
    activeBuildId: string | null;
    /** True when the wait ended because the deadline passed, not a verdict. */
    timedOut: boolean;
}
/**
 * Poll `frontend status` until the build identified by `buildId` settles.
 *
 * Without a build id it follows the newest build that appears after the wait
 * starts (or the newest for `ref`).
 */
export declare function waitForFrontendBuild(source: FrontendStatusSource, input: {
    businessId: string;
    environmentId?: string | undefined;
    buildId?: string | null;
    /** Immutable Git commit SHA expected from a push or release. */
    ref?: string | undefined;
    timeoutMs: number;
    intervalMs?: number;
    /** Cancels the wait (and the in-flight status read). */
    signal?: AbortSignal;
    /** Injectable so tests don't sleep. */
    sleep?: (ms: number, signal?: AbortSignal) => Promise<void>;
    now?: () => number;
}): Promise<BuildWaitResult>;
