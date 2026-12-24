// One entry of GET https://oathbreaker.ai/v1/models, which needs no key.
export interface LiveModel {
	id: string;
	name?: string;
	context_length: number;
	max_output_tokens: number;
	pricing: { prompt: string; completion: string; input_cache_read?: string };
	architecture?: { input_modalities?: string[] };
}

export const BASE_URL = "https://oathbreaker.ai/v1";
export const DEFAULT_MODEL = "oathbreaker-glm-5.4";

// The older name answers with DeepSeek V4.1 Flash 1214, so /model shows that model once.
const OLDER_NAMES: Record<string, string> = {
	"oathbreaker-deepseek-v4.1-flash": "oathbreaker-deepseek-v4.1-flash-1214",
};

const perMillion = (perToken: string | undefined) => Math.round(Number(perToken ?? 0) * 1e12) / 1e6;

export function toPiModel(model: LiveModel) {
	const readsImages = model.architecture?.input_modalities?.includes("image") ?? false;
	return {
		id: model.id,
		name: (model.name ?? model.id).replace(/^Oathbreaker\s+—\s+/, ""),
		reasoning: true,
		// The API has three effort levels and reasoning is always on.
		thinkingLevelMap: { off: null, minimal: null, low: "low", medium: null, high: "high", max: "max" },
		input: (readsImages ? ["text", "image"] : ["text"]) as ("text" | "image")[],
		// Images count toward 4 MiB of base64 data across the whole conversation, so keep each one small.
		...(readsImages && {
			inputLimits: {
				maxRequestBytes: 6_291_456,
				images: { maxPerRequest: 64, resize: { maxWidth: 1568, maxHeight: 1568, maxBytes: 262_144, jpegQuality: 75 } },
			},
		}),
		cost: {
			input: perMillion(model.pricing.prompt),
			output: perMillion(model.pricing.completion),
			cacheRead: perMillion(model.pricing.input_cache_read),
			cacheWrite: 0,
		},
		contextWindow: model.context_length,
		maxTokens: model.max_output_tokens,
		// The API refuses request fields it does not document, so leave out the optional ones Pi can add.
		compat: {
			supportsStore: false,
			supportsDeveloperRole: false,
			supportsReasoningEffort: true,
			maxTokensField: "max_tokens" as const,
			promptCacheKeyMode: "disabled" as const,
		},
	};
}

export type PiModel = ReturnType<typeof toPiModel>;

export function toPiModels(live: LiveModel[]) {
	const ids = new Set(live.map((model) => model.id));
	return live.filter((model) => !ids.has(OLDER_NAMES[model.id])).map(toPiModel);
}

const isLiveModel = (value: unknown): value is LiveModel => {
	const model = value as LiveModel;
	return (
		typeof model?.id === "string" &&
		model.context_length > 0 &&
		model.max_output_tokens > 0 &&
		Number(model.pricing?.prompt) >= 0 &&
		Number(model.pricing?.completion) >= 0
	);
};

export async function fetchModels(baseUrl: string, signal?: AbortSignal): Promise<LiveModel[]> {
	const timeout = AbortSignal.timeout(5000);
	const response = await fetch(`${baseUrl.replace(/\/+$/, "")}/models`, {
		headers: { accept: "application/json" },
		signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
	});
	if (!response.ok) throw new Error(`Oathbreaker model list answered HTTP ${response.status}`);
	const body = (await response.json()) as { data?: unknown[] };
	const models = (body.data ?? []).filter(isLiveModel);
	if (models.length === 0) throw new Error("Oathbreaker model list is empty");
	return models;
}
