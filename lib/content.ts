import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { TrackSlug } from "./site";
import { getCurriculum } from "./curriculum";

export type Difficulty = "easy" | "medium" | "hard";
export type PageType = "concept" | "problem";

export interface Frontmatter {
  title: string;
  description: string;
  track: TrackSlug;
  type: PageType;
  difficulty: Difficulty;
  tags: string[];
  order: number;
  lastReviewed: string;
  /** Optional interview prompt shown in practice mode (defaults to description). */
  prompt?: string;
  draft?: boolean;
}

export interface ContentPage {
  slug: string;
  track: TrackSlug;
  frontmatter: Frontmatter;
  body: string;
  filePath: string; // relative to /content, used for "Edit on GitHub"
}

const CONTENT_DIR = path.join(process.cwd(), "content");

let cache: ContentPage[] | null = null;

// YAML parses 2026-11-29 as a Date; normalise to YYYY-MM-DD.
function toDateString(v: unknown): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return v ? String(v) : "";
}

export function getAllPages(): ContentPage[] {
  if (cache) return cache;
  const pages: ContentPage[] = [];
  if (!fs.existsSync(CONTENT_DIR)) return pages;

  for (const track of fs.readdirSync(CONTENT_DIR)) {
    const dir = path.join(CONTENT_DIR, track);
    if (!fs.statSync(dir).isDirectory() || track === "questions") continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".mdx")) continue;
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      const fm = data as Frontmatter;
      if (fm.draft) continue;
      pages.push({
        slug: file.replace(/\.mdx$/, ""),
        track: track as TrackSlug,
        frontmatter: {
          ...fm,
          tags: fm.tags ?? [],
          order: fm.order ?? 999,
          lastReviewed: toDateString(fm.lastReviewed),
        },
        body: content,
        filePath: `${track}/${file}`,
      });
    }
  }

  pages.sort((a, b) => a.frontmatter.order - b.frontmatter.order || a.frontmatter.title.localeCompare(b.frontmatter.title));
  cache = pages;
  return pages;
}

/** Pages in a track, in curriculum (reading) order when the track has one, otherwise by `order`. */
export function getTrackPages(track: string) {
  const pages = getAllPages().filter((p) => p.track === track);
  const cur = getCurriculum(track);
  if (!cur) return pages;
  const rank = new Map(cur.flatMap((s) => s.items).map((it, i) => [it.slug, i]));
  return [...pages].sort((a, b) => (rank.get(a.slug) ?? 9999) - (rank.get(b.slug) ?? 9999));
}

export const getPage = (track: string, slug: string) =>
  getAllPages().find((p) => p.track === track && p.slug === slug);

export function getNeighbours(track: string, slug: string) {
  const list = getTrackPages(track);
  const i = list.findIndex((p) => p.slug === slug);
  return { prev: i > 0 ? list[i - 1] : undefined, next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined };
}

export interface TocItem {
  depth: 2 | 3;
  text: string;
  id: string;
}

/** Extract h2/h3 headings for the sidebar table of contents (ids match rehype-slug). */
export async function getToc(body: string): Promise<TocItem[]> {
  const { default: GithubSlugger } = await import("github-slugger");
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let inFence = false;
  for (const line of body.split("\n")) {
    if (line.trim().startsWith("```")) inFence = !inFence;
    if (inFence) continue;
    const m = /^(##|###)\s+(.+?)\s*$/.exec(line);
    if (m) {
      const text = m[2].replace(/[*_`]/g, "");
      items.push({ depth: m[1].length as 2 | 3, text, id: slugger.slug(text) });
    }
  }
  return items;
}

/** Serializable summary passed to client components (filters, bookmarks). */
export interface PageSummary {
  id: string; // "<track>/<slug>"
  href: string;
  title: string;
  description: string;
  track: TrackSlug;
  type: PageType;
  difficulty: Difficulty;
  tags: string[];
}

export const toSummary = (p: ContentPage): PageSummary => ({
  id: `${p.track}/${p.slug}`,
  href: `/learn/${p.track}/${p.slug}/`,
  title: p.frontmatter.title,
  description: p.frontmatter.description,
  track: p.track,
  type: p.frontmatter.type,
  difficulty: p.frontmatter.difficulty,
  tags: p.frontmatter.tags,
});

export interface Section {
  title: string;
  body: string;
}

/** Split an MDX body into its "## " sections (ignores headings inside code fences). Text before the first h2 is dropped. */
export function splitSections(body: string): Section[] {
  const out: Section[] = [];
  let cur: Section | null = null;
  let inFence = false;
  for (const line of body.split("\n")) {
    if (line.trim().startsWith("```")) inFence = !inFence;
    const m = !inFence && /^##\s+(.+?)\s*$/.exec(line);
    if (m) {
      cur = { title: m[1], body: "" };
      out.push(cur);
    } else if (cur) {
      cur.body += line + "\n";
    }
  }
  return out;
}
