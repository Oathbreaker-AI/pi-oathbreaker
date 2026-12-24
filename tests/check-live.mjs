// Compares the bundled list with GET https://oathbreaker.ai/v1/models. Needs no key.
import { BASE_URL, fetchModels, toPiModels } from "../extensions/catalog.ts";
import { SNAPSHOT } from "../extensions/snapshot.ts";

const byId = (models) => new Map(toPiModels(models).map((model) => [model.id, JSON.stringify(model)]));
const bundled = byId(SNAPSHOT);
const live = byId(await fetchModels(BASE_URL));
const problems = [
	...[...live.keys()].filter((id) => !bundled.has(id)).map((id) => `${id} is live but not in the bundled list`),
	...[...bundled.keys()].filter((id) => !live.has(id)).map((id) => `${id} is in the bundled list but no longer live`),
	...[...live].filter(([id, model]) => bundled.has(id) && bundled.get(id) !== model).map(([id, model]) => `${id} changed\n  bundled ${bundled.get(id)}\n  live    ${model}`),
];
if (problems.length > 0) {
	console.error(problems.join("\n"));
	process.exit(1);
}
console.log(`The bundled list matches the ${live.size} live models.`);
