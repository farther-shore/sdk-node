/**
 * A base URL with exactly one trailing slash, so `new URL(relative, base)`
 * appends under its path. A plain scan instead of a `/\/+$/` pattern: the
 * base URL is caller input, and that pattern is quadratic on long runs of `/`.
 */
export declare function withTrailingSlash(baseUrl: string): string;
