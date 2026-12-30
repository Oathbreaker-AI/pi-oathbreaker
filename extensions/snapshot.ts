import type { LiveModel } from "./catalog.ts";

// GET https://oathbreaker.ai/v1/models on 2026-12-30. Used until the live list has loaded.
export const SNAPSHOT_TIME = Date.UTC(2026, 11, 30);
export const SNAPSHOT: LiveModel[] = [
	{
		"id": "oathbreaker-glm-5.4",
		"name": "Oathbreaker — GLM-5.4 Abliterated",
		"context_length": 1048576,
		"max_output_tokens": 32768,
		"pricing": {
			"prompt": "0.000003",
			"completion": "0.000004",
			"input_cache_read": "0.0000003"
		},
		"architecture": {
			"input_modalities": [
				"text",
				"image"
			]
		}
	},
	{
		"id": "oathbreaker-glm-5.3",
		"name": "Oathbreaker — GLM-5.3 Abliterated",
		"context_length": 1048576,
		"max_output_tokens": 32768,
		"pricing": {
			"prompt": "0.000003",
			"completion": "0.000004",
			"input_cache_read": "0.0000003"
		}
	},
	{
		"id": "oathbreaker-glm-5.3-flash",
		"name": "Oathbreaker Flash — GLM-5.3 Flash Abliterated",
		"context_length": 1048576,
		"max_output_tokens": 32768,
		"pricing": {
			"prompt": "0.0000004",
			"completion": "0.0000012",
			"input_cache_read": "0.00000005"
		},
		"architecture": {
			"input_modalities": [
				"text",
				"image"
			]
		}
	},
	{
		"id": "oathbreaker-deepseek-v4.1-flash-1214",
		"name": "Oathbreaker DeepSeek — V4.1 Flash 1214 Abliterated",
		"context_length": 1048576,
		"max_output_tokens": 32768,
		"pricing": {
			"prompt": "0.0000004",
			"completion": "0.0000012",
			"input_cache_read": "0.00000005"
		},
		"architecture": {
			"input_modalities": [
				"text",
				"image"
			]
		}
	},
	{
		"id": "oathbreaker-deepseek-v4.1-flash-fast",
		"name": "Oathbreaker DeepSeek Fast — V4.1 Flash 1017 Abliterated",
		"context_length": 1048576,
		"max_output_tokens": 32768,
		"pricing": {
			"prompt": "0.0000005",
			"completion": "0.0000015",
			"input_cache_read": "0.00000005"
		},
		"architecture": {
			"input_modalities": [
				"text",
				"image"
			]
		}
	},
	{
		"id": "oathbreaker-kimi-k3.1-pro",
		"name": "Oathbreaker Kimi — K3.1 Pro Abliterated",
		"context_length": 524288,
		"max_output_tokens": 24576,
		"pricing": {
			"prompt": "0.0000045",
			"completion": "0.000007",
			"input_cache_read": "0.00000045"
		},
		"architecture": {
			"input_modalities": [
				"text",
				"image"
			]
		}
	},
	{
		"id": "oathbreaker-qwen4-35b-a3b",
		"name": "Oathbreaker Qwen4 — 35B-A3B Abliterated",
		"context_length": 524288,
		"max_output_tokens": 24576,
		"pricing": {
			"prompt": "0.00000016",
			"completion": "0.00000048",
			"input_cache_read": "0.00000002"
		},
		"architecture": {
			"input_modalities": [
				"text",
				"image"
			]
		}
	},
	{
		"id": "oathbreaker-hy4.1-flash",
		"name": "Oathbreaker Hy — Hy4.1 Flash Abliterated",
		"context_length": 356882,
		"max_output_tokens": 32768,
		"pricing": {
			"prompt": "0.00000016",
			"completion": "0.00000048",
			"input_cache_read": "0.00000002"
		}
	},
	{
		"id": "oathbreaker-muse-glimmer-1.5",
		"name": "Oathbreaker Muse — Muse Glimmer 1.5 Abliterated",
		"context_length": 131072,
		"max_output_tokens": 20480,
		"pricing": {
			"prompt": "0.00000016",
			"completion": "0.00000048",
			"input_cache_read": "0.00000002"
		},
		"architecture": {
			"input_modalities": [
				"text",
				"image"
			]
		}
	}
];
