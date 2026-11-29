"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { PageSummary } from "@/lib/content";
import { tracks } from "@/lib/site";
import { DifficultyBadge } from "./ui";
import { DoneDot, useBookmarks, useProgress } from "./page-actions";
import { Chip, FilterRow, toggleIn } from "./filters";

type Status = "all" | "todo" | "done" | "bookmarked";
const DIFFS = ["easy", "medium", "hard"] as const;

export function ProblemBrowser({ items }: { items: PageSummary[] }) {
  const [q, setQ] = useState("");
  const [trackSel, setTrackSel] = useState<string[]>([]);
  const [diffSel, setDiffSel] = useState<string[]>([]);
  const [tagSel, setTagSel] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("all");
  const [done] = useProgress();
  const [marks] = useBookmarks();

  const presentTracks = tracks.filter((t) => items.some((i) => i.track === t.slug));
  const allTags = useMemo(() => [...new Set(items.flatMap((i) => i.tags))].sort(), [items]);

  const filtered = items.filter((i) => {
    if (trackSel.length && !trackSel.includes(i.track)) return false;
    if (diffSel.length && !diffSel.includes(i.difficulty)) return false;
    if (tagSel.length && !tagSel.some((t) => i.tags.includes(t))) return false;
    if (status === "done" && !done.includes(i.id)) return false;
    if (status === "todo" && done.includes(i.id)) return false;
    if (status === "bookmarked" && !marks.includes(i.id)) return false;
    const needle = q.trim().toLowerCase();
    if (needle && !`${i.title} ${i.description} ${i.tags.join(" ")}`.toLowerCase().includes(needle)) return false;
    return true;
  });

  const anyFilter = q || trackSel.length || diffSel.length || tagSel.length || status !== "all";

  return (
    <div>
      <div className="space-y-3 rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
        <label className="flex items-center gap-2 rounded-lg border border-zinc-300 px-3 dark:border-zinc-700">
          <Search size={16} className="text-zinc-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter by name or tag…"
            className="h-10 flex-1 bg-transparent text-sm outline-none"
            aria-label="Filter problems"
          />
        </label>
        {presentTracks.length > 1 && (
          <FilterRow label="Track">
            {presentTracks.map((t) => (
              <Chip key={t.slug} active={trackSel.includes(t.slug)} onClick={() => setTrackSel((s) => toggleIn(s, t.slug))}>
                {t.short}
              </Chip>
            ))}
          </FilterRow>
        )}
        <FilterRow label="Difficulty">
          {DIFFS.map((d) => (
            <Chip key={d} active={diffSel.includes(d)} onClick={() => setDiffSel((s) => toggleIn(s, d))}>
              <span className="capitalize">{d}</span>
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label="Status">
          {(["all", "todo", "done", "bookmarked"] as Status[]).map((s) => (
            <Chip key={s} active={status === s} onClick={() => setStatus(s)}>
              {{ all: "All", todo: "To do", done: "Completed", bookmarked: "Bookmarked" }[s]}
            </Chip>
          ))}
        </FilterRow>
        {allTags.length > 0 && (
          <FilterRow label="Tags">
            {allTags.map((t) => (
              <Chip key={t} active={tagSel.includes(t)} onClick={() => setTagSel((s) => toggleIn(s, t))}>
                #{t}
              </Chip>
            ))}
          </FilterRow>
        )}
      </div>

      <div className="mb-3 mt-6 flex items-center justify-between text-sm text-zinc-500">
        <span>
          {filtered.length} of {items.length} shown
        </span>
        {anyFilter && (
          <button
            type="button"
            className="font-medium text-sky-700 hover:underline dark:text-sky-400"
            onClick={() => {
              setQ("");
              setTrackSel([]);
              setDiffSel([]);
              setTagSel([]);
              setStatus("all");
            }}
          >
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-zinc-300 p-10 text-center text-sm text-zinc-500 dark:border-zinc-700">
          Nothing matches these filters.
        </p>
      ) : (
        <ul className="divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {filtered.map((p) => (
            <li key={p.id} className="flex items-center gap-4 px-5 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-900">
              <DoneDot id={p.id} />
              <Link href={p.href} className="min-w-0 flex-1">
                <div className="font-medium">{p.title}</div>
                <div className="truncate text-sm text-zinc-500">
                  {tracks.find((t) => t.slug === p.track)?.short} · {p.tags.map((t) => `#${t}`).join(" ")}
                </div>
              </Link>
              {p.type === "problem" && (
                <Link
                  href={`/practice/${p.id}/`}
                  className="hidden rounded-lg border border-zinc-300 px-2.5 py-1 text-xs font-medium hover:border-sky-500 sm:inline-block dark:border-zinc-700"
                >
                  Practice
                </Link>
              )}
              <DifficultyBadge level={p.difficulty} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
