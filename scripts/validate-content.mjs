import path from "node:path";
import { loadContent, root } from "./content-loader.mjs";

const allowedCardTypes = new Set(["outcome", "capability", "pattern", "product", "concept", "decision", "implementation"]);
const allowedDepths = new Set(["overview", "intermediate", "deep"]);
const allowedRelationships = new Set(["deeper", "adjacent", "prerequisite", "governed-by", "comparison"]);
const allowedStatuses = new Set(["draft", "reviewed", "published", "retired"]);
const cardRequired = ["id", "title", "type", "summary", "depth", "audiences", "intents", "maturity", "relationships", "sources", "reviewed", "status"];
const tourRequired = ["id", "title", "type", "summary", "audiences", "intents", "maturity", "depth", "steps", "content_gaps", "reviewed", "status"];
const errors = [];
const warnings = [];

function fail(item, message) {
  errors.push(`${item.file}: ${message}`);
}

function warn(item, message) {
  warnings.push(`${item.file}: ${message}`);
}

function validateCommon(item, required) {
  const data = item.data ?? {};
  for (const key of required) {
    if (data[key] === undefined || data[key] === null || data[key] === "") fail(item, `missing required field '${key}'`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.id ?? "")) fail(item, "id must be lowercase kebab-case");
  const expectedFile = `${data.id}.md`;
  if (path.basename(item.file) !== expectedFile) fail(item, `filename must be '${expectedFile}'`);
  if (!allowedDepths.has(data.depth)) fail(item, `invalid depth '${data.depth}'`);
  if (!allowedStatuses.has(data.status)) fail(item, `invalid status '${data.status}'`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(data.reviewed ?? ""))) fail(item, "reviewed must use YYYY-MM-DD");
  for (const field of ["audiences", "intents", "maturity"]) {
    if (!Array.isArray(data[field]) || data[field].length === 0) fail(item, `'${field}' must be a non-empty list`);
  }
  if ((data.summary ?? "").length > 220) warn(item, "summary is longer than 220 characters");
}

const { cards, tours } = await loadContent();
const allItems = [...cards, ...tours];
const byId = new Map();

for (const item of allItems) {
  const id = item.data?.id;
  if (byId.has(id)) fail(item, `duplicate id '${id}' also used by ${byId.get(id).file}`);
  else byId.set(id, item);
}

for (const card of cards) {
  validateCommon(card, cardRequired);
  const data = card.data;
  if (!allowedCardTypes.has(data.type)) fail(card, `invalid card type '${data.type}'`);
  if (!Array.isArray(data.relationships)) fail(card, "relationships must be a list");
  else for (const relationship of data.relationships) {
    if (!allowedRelationships.has(relationship?.type)) fail(card, `invalid relationship type '${relationship?.type}'`);
    if (!byId.has(relationship?.target)) fail(card, `relationship target '${relationship?.target}' does not exist`);
    if (relationship?.target === data.id) fail(card, "card cannot relate to itself");
  }
  if (!Array.isArray(data.sources) || data.sources.length === 0) fail(card, "sources must be a non-empty list");
  else for (const source of data.sources) {
    if (!source?.title || !source?.url) fail(card, "each source needs title and url");
    else {
      try { new URL(source.url); } catch { fail(card, `invalid source URL '${source.url}'`); }
    }
  }
}

for (const tour of tours) {
  validateCommon(tour, tourRequired);
  const data = tour.data;
  if (!new Set(["intent", "role"]).has(data.type)) fail(tour, `invalid tour type '${data.type}'`);
  if (!Array.isArray(data.steps) || data.steps.length === 0) fail(tour, "steps must be a non-empty list");
  else for (const step of data.steps) {
    const target = byId.get(step?.card);
    if (!target || target.kind !== "card") fail(tour, `tour step '${step?.card}' does not reference a card`);
    if (!step?.reason) fail(tour, `tour step '${step?.card}' needs a reason`);
  }
  if (!Array.isArray(data.content_gaps)) fail(tour, "content_gaps must be a list");
}

for (const warning of warnings) console.warn(`Warning: ${warning}`);
if (errors.length) {
  for (const error of errors) console.error(`Error: ${error}`);
  console.error(`\nValidation failed with ${errors.length} error(s).`);
  process.exit(1);
}

console.log(`Validated ${cards.length} cards and ${tours.length} tours.`);
console.log(`Content root: ${path.relative(process.cwd(), path.join(root, "content")) || "."}`);
