// Checks every MDX file in /content has valid frontmatter. Run: npm run lint:content
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import * as yaml from "js-yaml";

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
  if (!fs.statSync(dir).isDirectory() || track === "questions") continue;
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

// Q&A bank: content/questions/<track>.yml
const QDIR = path.join(ROOT, "questions");
let questions = 0;
if (fs.existsSync(QDIR)) {
  for (const file of fs.readdirSync(QDIR).filter((f) => f.endsWith(".yml"))) {
    const rel = `content/questions/${file}`;
    const track = file.replace(/\.yml$/, "");
    if (!TRACKS.includes(track)) fail(rel, `file name must be a track: ${TRACKS.join(", ")}`);
    let list;
    try {
      list = yaml.load(fs.readFileSync(path.join(QDIR, file), "utf8")) ?? [];
    } catch (e) {
      fail(rel, `invalid YAML: ${e.message}`);
      continue;
    }
    if (!Array.isArray(list)) {
      fail(rel, "must be a list of questions");
      continue;
    }
    const seen = new Set();
    list.forEach((item, i) => {
      questions++;
      const where = `${rel} #${i + 1}${item?.id ? ` (${item.id})` : ""}`;
      for (const key of ["id", "q", "difficulty", "answer"]) if (!item?.[key]) fail(where, `missing "${key}"`);
      if (item?.id && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(item.id)) fail(where, "id must be kebab-case");
      if (item?.id && seen.has(item.id)) fail(where, "duplicate id");
      seen.add(item?.id);
      if (item?.difficulty && !DIFFS.includes(item.difficulty)) fail(where, `difficulty must be one of ${DIFFS.join(", ")}`);
      if (item?.tags && !Array.isArray(item.tags)) fail(where, "tags must be a list");
      if (item?.followups && !Array.isArray(item.followups)) fail(where, "followups must be a list");
    });
  }
}

if (errors) {
  console.error(`\n${errors} problem(s) in ${files} file(s).`);
  process.exit(1);
}
console.log(`✓ ${files} page(s) and ${questions} question(s) look good.`);
