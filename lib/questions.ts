import fs from "node:fs";
import path from "node:path";
import * as yaml from "js-yaml";
import type { TrackSlug } from "./site";
import type { Difficulty } from "./content";

export interface Question {
  id: string; // "<track>/<id>"
  track: TrackSlug;
  q: string;
  difficulty: Difficulty;
  tags: string[];
  answer: string; // markdown
  followups: string[];
}

const DIR = path.join(process.cwd(), "content", "questions");

export function getAllQuestions(): Question[] {
  if (!fs.existsSync(DIR)) return [];
  const out: Question[] = [];
  for (const file of fs.readdirSync(DIR).sort()) {
    if (!file.endsWith(".yml")) continue;
    const track = file.replace(/\.yml$/, "") as TrackSlug;
    const entries = (yaml.load(fs.readFileSync(path.join(DIR, file), "utf8")) ?? []) as any[];
    for (const e of entries) {
      out.push({
        id: `${track}/${e.id}`,
        track,
        q: String(e.q),
        difficulty: e.difficulty,
        tags: e.tags ?? [],
        answer: String(e.answer ?? ""),
        followups: e.followups ?? [],
      });
    }
  }
  return out;
}
