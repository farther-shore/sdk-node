import type { FartherShoreApi } from "./api.generated.js";
import type { CallOptions } from "./operations/define.js";
import { type MethodPath } from "./operations/index.js";
import type { Transport } from "./transport.js";
/** Local refusal of `dryRun` on an operation that has no preview. */
export declare const DRY_RUN_NOT_SUPPORTED = "DRY_RUN_NOT_SUPPORTED";
/** `fs.call()` was given an opKey the surface does not implement. */
export declare const UNKNOWN_OPERATION = "UNKNOWN_OPERATION";
export type CreateFartherShoreOptions = {
    /** The authenticated transport (`createTransport`). */
    transport: Transport;
};
/** The namespaced client: the operations plus `call` by opKey. */
export type FartherShore = FartherShoreApi & {
    /** Run an operation by opKey (its primary method). */
    call(op: string, input?: unknown, options?: CallOptions): Promise<unknown>;
};
/** The method path an opKey's primary method lives at. */
export declare function primaryPathFor(op: string): string;
/**
 * Build the namespaced client on a transport.
 *
 * ```ts
 * const fs = createFartherShore({ transport });
 * const tokens = await fs.secretKeys.read({ businessId });
 * ```
 */
export declare function createFartherShore(options: CreateFartherShoreOptions): FartherShore;
/** Every method path the surface implements. */
export declare const METHOD_PATHS: MethodPath[];
