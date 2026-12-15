import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync("index.html", "utf8");
const sw = readFileSync("sw.js", "utf8");
const manifest = JSON.parse(readFileSync("manifest.webmanifest", "utf8"));
const extensions = JSON.parse(readFileSync("extensions/index.json", "utf8"));

const inline = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(inline, "index.html must contain its application script");
new Function(inline[1]);
new Function(sw);

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(ids.length, new Set(ids).size, "HTML IDs must be unique");
const missing = [...new Set([...html.matchAll(/\$\("#([A-Za-z0-9_-]+)"\)/g)].map((match) => match[1]))]
  .filter((id) => !ids.includes(id));
assert.deepEqual(missing, [], "Every static JavaScript ID selector must exist in HTML");

for (const category of ["anime", "manga", "manhwa", "manhua", "lightnovel", "webnovel"]) {
  assert.ok(html.includes('data-catalog-type="' + category + '"'), "Missing catalog category: " + category);
}
assert.equal(manifest.name, "OtakuVerse");
assert.ok(Array.isArray(extensions.extensions) && extensions.extensions.length >= 3);
console.log("OtakuVerse validation passed: scripts, IDs, categories and JSON manifests.");
