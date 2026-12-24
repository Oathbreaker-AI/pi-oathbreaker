import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { DEFAULT_MODEL, fetchModels, toPiModel, toPiModels } from "../extensions/catalog.ts";
import { SNAPSHOT } from "../extensions/snapshot.ts";
import extension from "../extensions/oathbreaker.ts";

const live = (id, extra = {}) => ({
	id,
	name: `Oathbreaker — ${id}`,
	context_length: 1048576,
	max_output_tokens: 32768,
	pricing: { prompt: "0.0000045", completion: "0.000007", input_cache_read: "0.00000045" },
	architecture: { input_modalities: ["text", "image"] },
	...extra,
});

test("a live entry becomes a Pi model with prices per million tokens", () => {
	const model = toPiModel(live("x"));
	assert.equal(model.name, "x");
	assert.deepEqual(model.cost, { input: 4.5, output: 7, cacheRead: 0.45, cacheWrite: 0 });
	assert.deepEqual(model.input, ["text", "image"]);
	assert.equal(model.contextWindow, 1048576);
	assert.equal(model.maxTokens, 32768);
	assert.deepEqual(Object.entries(model.thinkingLevelMap).filter(([, value]) => value).map(([level]) => level), ["low", "high", "max"]);
});

test("a text-only model takes no images", () => {
	const model = toPiModel(live("x", { architecture: undefined }));
	assert.deepEqual(model.input, ["text"]);
	assert.equal(model.inputLimits, undefined);
});

test("DeepSeek V4.1 Flash 1214 is listed once, and the older name alone still works", () => {
	const older = live("oathbreaker-deepseek-v4.1-flash");
	const current = live("oathbreaker-deepseek-v4.1-flash-1214");
	assert.deepEqual(toPiModels([older, current]).map((model) => model.id), [current.id]);
	assert.deepEqual(toPiModels([older]).map((model) => model.id), [older.id]);
});

test("the bundled list holds the default model", () => {
	assert.ok(toPiModels(SNAPSHOT).some((model) => model.id === DEFAULT_MODEL));
});

test("a broken model list is an error, never an empty list", async (t) => {
	let reply = { status: 200, body: { data: [live("a"), { id: "no-limits" }] } };
	const server = createServer((_, response) => {
		response.writeHead(reply.status, { "content-type": "application/json" });
		response.end(JSON.stringify(reply.body));
	}).listen(0, "127.0.0.1");
	t.after(() => server.close());
	await new Promise((resolve) => server.once("listening", resolve));
	const url = `http://127.0.0.1:${server.address().port}/v1/`;
	assert.deepEqual((await fetchModels(url)).map((model) => model.id), ["a"]);
	reply = { status: 200, body: { data: [] } };
	await assert.rejects(fetchModels(url), /empty/);
	reply = { status: 503, body: {} };
	await assert.rejects(fetchModels(url), /503/);
});

test("without the network, Pi gets the newest saved list", async () => {
	let config;
	extension({ registerProvider: (_, value) => (config = value) });
	const base = { allowNetwork: false, signal: new AbortController().signal, publish: async () => true };
	const saved = [toPiModel(live("saved"))];
	const ids = async (stored) => (await config.refreshModels({ ...base, stored })).map((model) => model.id);
	assert.deepEqual(await ids(undefined), toPiModels(SNAPSHOT).map((model) => model.id));
	assert.deepEqual(await ids({ models: saved, checkedAt: 1 }), toPiModels(SNAPSHOT).map((model) => model.id));
	assert.deepEqual(await ids({ models: saved, checkedAt: Date.UTC(2030, 0, 1) }), ["saved"]);
});

test("the extension reads the key from the environment and holds none", () => {
	let name, config;
	extension({ registerProvider: (id, value) => ([name, config] = [id, value]) });
	assert.equal(name, "oathbreaker");
	assert.equal(config.apiKey, "$OATHBREAKER_API_KEY");
	assert.equal(config.baseUrl, "https://oathbreaker.ai/v1");
});
