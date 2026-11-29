// Checks every MDX file in /content has valid frontmatter. Run: npm run lint:content
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = path.join(process.cwd(), "content");
const TRACKS = ["hld", "genai", "rag", "agents", "mcp", "ml", "genai-design"];
const TYPES = ["concept", "problem"];
const DIFFS = ["easy", "medium", "hard"];

let errors = 0;
let files = 0;
const fail = (f, msg) => {
  errors++;
  console.error(`✗ ${f}: ${msg}`);
};

for (const track of fs.readdirSync(ROOT)) {
  const dir = path.join(ROOT, track);
  if (!fs.statSync(dir).isDirectory()) continue;
  if (!TRACKS.includes(track)) fail(track, `unknown track folder (expected one of ${TRACKS.join(", ")})`);
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"))) {
    files++;
    const rel = `content/${track}/${file}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*\.mdx$/.test(file)) fail(rel, "file name must be kebab-case");
    const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
    for (const key of ["title", "description", "track", "type", "difficulty", "tags", "lastReviewed"]) {
      if (data[key] === undefined || data[key] === "") fail(rel, `missing frontmatter "${key}"`);
    }
    if (data.track && data.track !== track) fail(rel, `track "${data.track}" doesn't match folder "${track}"`);
    if (data.type && !TYPES.includes(data.type)) fail(rel, `type must be one of ${TYPES.join(", ")}`);
    if (data.difficulty && !DIFFS.includes(data.difficulty)) fail(rel, `difficulty must be one of ${DIFFS.join(", ")}`);
    if (data.tags && !Array.isArray(data.tags)) fail(rel, "tags must be a list");
    const d = data.lastReviewed instanceof Date ? data.lastReviewed : new Date(String(data.lastReviewed));
    if (data.lastReviewed && isNaN(d.getTime())) fail(rel, "lastReviewed must be a date like 2026-11-29");
    if (data.type === "problem") {
      for (const h of ["## 1. Functional requirements", "## 2. Non-functional requirements", "## 5. High-level design", "## 6. Deep dives"]) {
        if (!content.includes(h)) fail(rel, `problem pages need the section "${h}"`);
      }
    }
    if (!content.includes("<TLDR>")) fail(rel, "add a <TLDR> block near the top");
  }
}

if (errors) {
  console.error(`\n${errors} problem(s) in ${files} file(s).`);
  process.exit(1);
}
console.log(`✓ ${files} content file(s) look good.`);
