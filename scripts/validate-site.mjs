import { access, readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const files = ["index.html", "styles.css", "script.js", "assets/hero.svg"];
await Promise.all(files.map((file) => access(new URL(file, root))));

const sources = await Promise.all(["index.html", "README.md"].map(async (file) => [file, await readFile(new URL(file, root), "utf8")]));
const localLinks = new Set();
for (const [, source] of sources) {
  for (const match of source.matchAll(/(?:href|src)=["'](?!https?:|#|mailto:)([^"']+)["']/g)) localLinks.add(match[1].split("#")[0]);
}
await Promise.all([...localLinks].filter(Boolean).map((file) => access(new URL(file, root))));

const combined = sources.map(([, source]) => source).join("\n");
if (/\b(?:TODO|TBD)\b/.test(combined)) throw new Error("Public copy contains an unfinished placeholder");
console.log(`Validated ${files.length} site assets and ${localLinks.size} local links.`);
