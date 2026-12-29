import type { FartherShoreApi } from "../api.generated.js";
import type { MethodInput } from "../surface-types.js";
import type { ContractPreview } from "../types.js";
import { type PollResult } from "./poll.js";
export type ContractPreviewOptions = {
    timeoutMs?: number;
    intervalMs?: number;
    signal?: AbortSignal;
    onProgress?: (preview: ContractPreview) => void;
};
/** Start one preview, or resume by reference. A timeout leaves the build running. */
export declare function waitForContractPreview(fs: FartherShoreApi, input: MethodInput<"businesses.contract.preview"> | MethodInput<"businesses.contract.previewRead">, options?: ContractPreviewOptions): Promise<PollResult<ContractPreview>>;
