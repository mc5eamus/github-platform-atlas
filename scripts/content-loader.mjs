import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import YAML from "yaml";

const root = path.resolve(import.meta.dirname, "..");
const contentRoot = path.join(root, "content");

async function markdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return markdownFiles(fullPath);
    if (entry.isFile() && entry.name.endsWith(".md")) return [fullPath];
    return [];
  }));
  return nested.flat().sort();
}

function parseMarkdown(source, file) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`${file}: missing YAML frontmatter`);
  return { data: YAML.parse(match[1]), body: match[2].trim() };
}

async function loadDirectory(relativeDirectory, kind) {
  const directory = path.join(contentRoot, relativeDirectory);
  const files = await markdownFiles(directory);
  return Promise.all(files.map(async (file) => {
    const source = await readFile(file, "utf8");
    const parsed = parseMarkdown(source, path.relative(root, file));
    return {
      ...parsed,
      kind,
      file: path.relative(root, file).replaceAll(path.sep, "/")
    };
  }));
}

export async function loadContent() {
  const [cards, intentTours, roleTours] = await Promise.all([
    loadDirectory("topics", "card"),
    loadDirectory("tours/intents", "tour"),
    loadDirectory("tours/roles", "tour")
  ]);
  return { cards, tours: [...intentTours, ...roleTours] };
}

export { root };
