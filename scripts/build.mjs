import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";
import { loadContent, root } from "./content-loader.mjs";

const { cards, tours } = await loadContent();

function renderMarkdown(markdown) {
  return sanitizeHtml(marked.parse(markdown), {
    allowedTags: ["h2", "h3", "p", "ul", "ol", "li", "strong", "em", "code", "a", "blockquote"],
    allowedAttributes: { a: ["href"] },
    allowedSchemes: ["http", "https", "mailto"]
  });
}

const payload = {
  generated: new Date().toISOString(),
  cards: cards.map(({ data, body, file }) => ({ ...data, bodyHtml: renderMarkdown(body), file })),
  tours: tours.map(({ data, body, file }) => ({ ...data, bodyHtml: renderMarkdown(body), file }))
};

const templatePath = path.join(root, "src", "index.template.html");
const outputPath = path.join(root, "dist", "index.html");
const template = await readFile(templatePath, "utf8");
const serialized = JSON.stringify(payload).replaceAll("<", "\\u003c");
const output = template.replace("__ATLAS_DATA__", serialized);

if (output === template) throw new Error("Build placeholder __ATLAS_DATA__ was not found.");

await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, output, "utf8");
console.log(`Built ${path.relative(root, outputPath)} with ${cards.length} cards and ${tours.length} tours.`);
