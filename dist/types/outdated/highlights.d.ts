export type TrackedPackageId = "business_sdk" | "frontend_sdk" | "backend_sdk" | "cli";
export interface VersionHighlight {
    /** One line: what updating to this version gets the builder. */
    summary: string;
    /** Changes that need an edit in the builder's code or scripts. */
    breaking: readonly string[];
}
export interface TrackedPackage {
    id: TrackedPackageId;
    /** Shown to the builder. */
    name: string;
    /** The npm package name. */
    packageName: string;
    /** Oldest version the table covers; older ones say "see the changelog". */
    since: string;
    highlights: Readonly<Record<string, VersionHighlight>>;
}
export declare const TRACKED_PACKAGES: readonly TrackedPackage[];
