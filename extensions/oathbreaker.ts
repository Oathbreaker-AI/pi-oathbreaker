import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { BASE_URL, DEFAULT_MODEL, fetchModels, type PiModel, toPiModels } from "./catalog.ts";
import { SNAPSHOT, SNAPSHOT_TIME } from "./snapshot.ts";

const PROVIDER = "oathbreaker";
const API = "openai-completions" as const;

export default function oathbreaker(pi: ExtensionAPI) {
	let models = toPiModels(SNAPSHOT);
	let loadedAt = SNAPSHOT_TIME;

	pi.registerProvider(PROVIDER, {
		name: "Oathbreaker AI",
		baseUrl: BASE_URL,
		apiKey: "$OATHBREAKER_API_KEY",
		api: API,
		models,
		// New models, prices and limits show up without a package update. Pi calls this with the network
		// when /model opens or on `pi update --models`, and without it at startup, where the saved list is used.
		async refreshModels(context) {
			const savedAt = context.stored?.checkedAt ?? 0;
			if (context.stored && savedAt > loadedAt) {
				models = context.stored.models as unknown as PiModel[];
				loadedAt = savedAt;
			}
			if (!context.allowNetwork || context.signal.aborted) return models;
			try {
				const live = toPiModels(await fetchModels(BASE_URL, context.signal));
				const checkedAt = Date.now();
				const saved = live.map((model) => ({ ...model, type: "chat", provider: PROVIDER, api: API, baseUrl: BASE_URL }));
				await context.publish({ persist: { models: saved as never, checkedAt } });
				models = live;
				loadedAt = checkedAt;
			} catch {
				// Keep the list we have: a problem reaching the model list must not break Pi.
			}
			return models;
		},
		getDefaultModelId: () => DEFAULT_MODEL,
	});
}
