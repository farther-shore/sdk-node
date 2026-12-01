export interface ParsedVersion {
    major: number;
    minor: number;
    patch: number;
    prerelease: string | null;
}
export declare function parseVersion(value: string): ParsedVersion | null;
/** Negative when a < b, positive when a > b. Unparseable sorts lowest. */
export declare function compareVersions(a: string, b: string): number;
