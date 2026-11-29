"use client";

import { useMemo, useState, type ReactNode } from "react";
import { ChevronDown, Search, ThumbsUp } from "lucide-react";
import clsx from "clsx";
import { tracks } from "@/lib/site";
import type { Difficulty } from "@/lib/content";
import { DifficultyBadge } from "./ui";
import { Chip, FilterRow, toggleIn } from "./filters";
import { useStoredSet } from "./page-actions";
import { KNOWN_KEY } from "./storage";

export interface QuestionItem {
  id: string;
  track: string;
  q: string;
  difficulty: Difficulty;
  tags: string[];
  answer: ReactNode;
  followups: string[];
}

type Status = "all" | "unknown" | "known";

export function QuestionBank({ items }: { items: QuestionItem[] }) {
  const [q, setQ] = useState("");
  const [trackSel, setTrackSel] = useState<string[]>([]);
  const [diffSel, setDiffSel] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("all");
  const [open, setOpen] = useState<string[]>([]);
  const [known, toggleKnown] = useStoredSet(KNOWN_KEY);

  const presentTracks = tracks.filter((t) => items.some((i) => i.track === t.slug));
  const counts = useMemo(() => Object.fromEntries(presentTracks.map((t) => [t.slug, items.filter((i) => i.track === t.slug).length])), [items, presentTracks]);

  const filtered = items.filter((i) => {
    if (trackSel.length && !trackSel.includes(i.track)) return false;
    if (diffSel.length && !diffSel.includes(i.difficulty)) return false;
    if (status === "known" && !known.includes(i.id)) return false;
    if (status === "unknown" && known.includes(i.id)) return false;
    const n = q.trim().toLowerCase();
    if (n && !`${i.q} ${i.tags.join(" ")}`.toLowerCase().includes(n)) return false;
    return true;
  });

  const knownCount = items.filter((i) => known.includes(i.id)).length;

  return (
    <div>
      <div className="space-y-3 rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800" data-pagefind-ignore>
        <label className="flex items-center gap-2 rounded-lg border border-zinc-300 px-3 dark:border-zinc-700">
          <Search size={16} className="text-zinc-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions…" className="h-10 flex-1 bg-transparent text-sm outline-none" aria-label="Search questions" />
        </label>
        <FilterRow label="Track">
          {presentTracks.map((t) => (
            <Chip key={t.slug} active={trackSel.includes(t.slug)} onClick={() => setTrackSel((s) => toggleIn(s, t.slug))}>
              {t.short} <span className="opacity-60">{counts[t.slug]}</span>
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label="Difficulty">
          {(["easy", "medium", "hard"] as const).map((d) => (
            <Chip key={d} active={diffSel.includes(d)} onClick={() => setDiffSel((s) => toggleIn(s, d))}>
              <span className="capitalize">{d}</span>
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label="Status">
          {(["all", "unknown", "known"] as Status[]).map((s) => (
            <Chip key={s} active={status === s} onClick={() => setStatus(s)}>
              {{ all: "All", unknown: "Still learning", known: "Got it" }[s]}
            </Chip>
          ))}
        </FilterRow>
      </div>

      <div className="mb-3 mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-zinc-500">
        <span>
          {filtered.length} question{filtered.length === 1 ? "" : "s"} · you've marked {knownCount}/{items.length} as known
        </span>
        <span className="flex gap-3">
          <button type="button" className="font-medium text-sky-700 hover:underline dark:text-sky-400" onClick={() => setOpen(filtered.map((i) => i.id))}>
            Expand all
          </button>
          <button type="button" className="font-medium text-sky-700 hover:underline dark:text-sky-400" onClick={() => setOpen([])}>
            Collapse all
          </button>
        </span>
      </div>

      <ul className="space-y-3">
        {filtered.map((item) => {
          const isOpen = open.includes(item.id);
          const isKnown = known.includes(item.id);
          return (
            <li key={item.id} id={item.id.replace("/", "-")} className="rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen((o) => toggleIn(o, item.id))}
                className="flex w-full items-start gap-3 px-5 py-4 text-left"
              >
                <ChevronDown size={18} className={clsx("mt-0.5 shrink-0 text-zinc-400 transition", isOpen && "rotate-180")} />
                <span className="flex-1 font-medium">{item.q}</span>
                <span className="flex shrink-0 items-center gap-2">
                  {isKnown && <ThumbsUp size={14} className="text-emerald-500" aria-label="Marked as known" />}
                  <span className="hidden text-xs text-zinc-500 sm:inline">{tracks.find((t) => t.slug === item.track)?.short}</span>
                  <DifficultyBadge level={item.difficulty} />
                </span>
              </button>
              {/* Always in the HTML (hidden when collapsed) so the static search index includes answers. */}
              {(
                <div hidden={!isOpen} className="border-t border-zinc-200 px-5 pb-5 pt-1 dark:border-zinc-800">
                  <div className="article text-[0.95rem]">{item.answer}</div>
                  {item.followups.length > 0 && (
                    <div className="mt-4 rounded-xl bg-zinc-50 p-4 text-sm dark:bg-zinc-900">
                      <p className="mb-1 font-semibold">Likely follow-ups</p>
                      <ul className="list-disc space-y-1 pl-5 text-zinc-600 dark:text-zinc-400">
                        {item.followups.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleKnown(item.id)}
                    aria-pressed={isKnown}
                    className={clsx(
                      "mt-4 inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium",
                      isKnown ? "border-emerald-500 text-emerald-700 dark:text-emerald-300" : "border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
                    )}
                  >
                    <ThumbsUp size={14} /> {isKnown ? "Got it" : "I know this"}
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
