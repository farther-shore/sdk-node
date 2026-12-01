import type { LatestLookup, MinimumLookup } from "./check.js";
/** Every lookup gives up after this long. */
export declare const OUTDATED_LOOKUP_TIMEOUT_MS = 5000;
/**
 * The `latest` dist-tag of a public npm package. The request names only the
 * package and carries no credential.
 */
export declare function npmLatestVersion(fetchImpl?: typeof fetch): (packageName: string) => Promise<LatestLookup>;
export declare function cliMinimumProbe(options: {
    baseUrl: string;
    fetch?: typeof fetch;
}): (cliVersion: string) => Promise<MinimumLookup>;
