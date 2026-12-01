import type { CallOptions, OperationEntry } from "./operations/define.js";
import type { MethodPath, OperationTable } from "./operations/index.js";
/** Static metadata every namespaced method carries as `method.meta`. */
export type OperationMeta = {
    /** Dotted method path, e.g. `"secretKeys.revoke"`. */
    readonly path: string;
    /** The opKey, or `null` for a call without one. */
    readonly op: string | null;
    readonly summary: string;
    readonly description: string;
    readonly sideEffect: "read" | "write";
    /** Removes or revokes something, or irreversibly changes live behaviour. */
    readonly destructive: boolean;
    /** The response is the only time a secret is shown. */
    readonly oneTimeSecret: boolean;
    /** Accepts `{ dryRun: true }` (answers a preview instead of applying). */
    readonly preview: boolean;
    /** The read that reconciles an `OUTCOME_UNKNOWN` of this write. */
    readonly reconcile: {
        readonly op: string;
    } | null;
    /** How the method's list pages (see `paginate`). */
    readonly pagination: "offset" | "cursor" | null;
    /** The largest page the server returns (`null`: not declared). */
    readonly maxPageSize: number | null;
    /** The exact platform permission the operation requires. */
    readonly permission: string | null;
};
/**
 * What a preview call (`{ dryRun: true }`) resolves to: the server answers
 * with what the operation would have returned, without applying it.
 */
export type DryRunPreview<O> = {
    readonly dryRun: true;
    readonly wouldHave: O;
};
/** Call options that request a preview. */
type PreviewCallOptions = CallOptions & {
    dryRun: true;
};
/** Options known to execute the operation rather than preview it. */
type WriteCallOptions = CallOptions & {
    dryRun?: false;
};
type OptionalInputFn<I, O, W, P extends boolean> = P extends true ? {
    (input: I | undefined, options: PreviewCallOptions): Promise<DryRunPreview<W>>;
    (input?: I, options?: WriteCallOptions): Promise<O>;
    (input: I | undefined, options?: CallOptions): Promise<O | DryRunPreview<W>>;
} : (input?: I, options?: CallOptions) => Promise<O>;
type RequiredInputFn<I, O, W, P extends boolean> = P extends true ? {
    (input: I, options: PreviewCallOptions): Promise<DryRunPreview<W>>;
    (input: I, options?: WriteCallOptions): Promise<O>;
    (input: I, options?: CallOptions): Promise<O | DryRunPreview<W>>;
} : (input: I, options?: CallOptions) => Promise<O>;
type MethodFn<I, O, W, P extends boolean> = [I] extends [void] ? OptionalInputFn<undefined, O, W, P> : undefined extends I ? OptionalInputFn<I, O, W, P> : {} extends I ? OptionalInputFn<I, O, W, P> : RequiredInputFn<I, O, W, P>;
/** A namespaced method: `(input, options?) => Promise<output>` plus `meta`. */
export type MethodOf<E> = E extends OperationEntry<infer I, infer O, infer W, infer P> ? MethodFn<I, O, W, P> & {
    readonly meta: OperationMeta;
} : never;
/** The method at a dotted path. */
export type Method<P extends MethodPath> = MethodOf<OperationTable[P]>;
/** Input of the method at a dotted path. */
export type MethodInput<P extends MethodPath> = OperationTable[P] extends OperationEntry<infer I, unknown> ? I : never;
/** Output of the method at a dotted path. */
export type MethodOutput<P extends MethodPath> = OperationTable[P] extends OperationEntry<never, infer O, any> ? O : never;
/** Payload inside a method's dry-run envelope. */
export type MethodPreviewOutput<P extends MethodPath> = OperationTable[P] extends OperationEntry<never, unknown, infer W, true> ? W : never;
type Nest<Path extends string, V> = Path extends `${infer Head}.${infer Rest}` ? {
    readonly [K in Head]: Nest<Rest, V>;
} : {
    readonly [K in Path]: V;
};
type UnionToIntersection<U> = (U extends unknown ? (value: U) => void : never) extends (value: infer I) => void ? I : never;
/**
 * The namespaced API derived straight from the operation table. The
 * documented {@link FartherShoreApi} interface is generated from the same
 * table and pinned equal to this type.
 */
export type DerivedApi = UnionToIntersection<{
    [P in MethodPath]: Nest<P, Method<P>>;
}[MethodPath]>;
export {};
