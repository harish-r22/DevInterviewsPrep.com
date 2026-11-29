import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { TrackSlug } from "./site";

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
    if (!fs.statSync(dir).isDirectory()) continue;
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

export const getTrackPages = (track: string) => getAllPages().filter((p) => p.track === track);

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
