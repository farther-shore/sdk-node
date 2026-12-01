import { type TrackedPackageId } from "./highlights.js";
export type LatestLookup = {
    ok: true;
    version: string;
} | {
    ok: false;
    reason: string;
};
export type MinimumLookup = 
/** The platform accepts this CLI version. */
{
    ok: true;
    supported: true;
}
/** The platform refuses this CLI version; `minimum` when it said so. */
 | {
    ok: true;
    supported: false;
    minimum?: string;
} | {
    ok: false;
    reason: string;
};
export interface OutdatedPorts {
    /**
     * A file of the repository by its relative path (`business/package.json`),
     * or null when it does not exist.
     */
    readRepoFile(path: string): Promise<string | null>;
    /** The latest published version of a public package. */
    latestVersion(packageName: string): Promise<LatestLookup>;
    /** The running CLI's version; omit when no CLI is involved. */
    cliVersion?: string;
    /** Whether the platform still accepts `cliVersion`. */
    cliMinimum?(cliVersion: string): Promise<MinimumLookup>;
}
export type CheckState = "current" | "behind" | "below_minimum";
export interface OutdatedCheck {
    id: TrackedPackageId;
    name: string;
    packageName: string;
    /** Folder the package is used in, relative to the repository ("" = root). */
    location: string;
    installed: string;
    /** Where `installed` was read from. */
    installedFrom: "package-lock.json" | "package.json" | "running CLI";
    latest: string;
    state: CheckState;
    /** For a behind package: `safe` needs no code change, `breaking` may. */
    update: "safe" | "breaking" | null;
    /** What each newer version brings, oldest first. */
    changes: Array<{
        version: string;
        summary: string;
        breaking: string[];
    }>;
    /** A newer version is not in the highlight table: read its changelog. */
    seeChangelog: boolean;
    /** The exact command that updates it, when behind. */
    run: string | null;
    /** The platform's minimum, when below it. */
    minimum?: string;
    notes: string[];
}
export interface SkippedCheck {
    name: string;
    location?: string;
    reason: string;
}
export interface OutdatedReport {
    /** `current` only when every check that ran is current. */
    status: CheckState;
    checks: OutdatedCheck[];
    skipped: SkippedCheck[];
}
/**
 * Check a business repository. Never throws for an unreachable registry or
 * platform: those checks are skipped with a reason.
 */
export declare function checkOutdated(ports: OutdatedPorts): Promise<OutdatedReport>;
/** The folders a repository check looks in, for help text. */
export declare const OUTDATED_LOCATIONS: Record<"business_sdk" | "frontend_sdk" | "backend_sdk", readonly string[]>;
