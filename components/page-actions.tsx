"use client";

import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck, CheckCircle2, Circle } from "lucide-react";
import clsx from "clsx";
import { BOOKMARK_KEY, PROGRESS_KEY, readJSON, writeJSON } from "./storage";

export function useStoredSet(key: string) {
  const [set, setSet] = useState<string[]>([]);
  useEffect(() => {
    const sync = () => setSet(readJSON<string[]>(key, []));
    sync();
    window.addEventListener("dip-storage", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("dip-storage", sync);
      window.removeEventListener("storage", sync);
    };
  }, [key]);
  const toggle = (id: string) => {
    const cur = readJSON<string[]>(key, []);
    writeJSON(key, cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
  };
  return [set, toggle] as const;
}

export function useProgress() {
  return useStoredSet(PROGRESS_KEY);
}

export function useBookmarks() {
  return useStoredSet(BOOKMARK_KEY);
}

export function PageActions({ id }: { id: string }) {
  const [done, toggleDone] = useStoredSet(PROGRESS_KEY);
  const [marks, toggleMark] = useStoredSet(BOOKMARK_KEY);
  const isDone = done.includes(id);
  const isMarked = marks.includes(id);
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => toggleDone(id)}
        aria-pressed={isDone}
        className={clsx(
          "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition",
          isDone
            ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
            : "border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        )}
      >
        {isDone ? <CheckCircle2 size={16} /> : <Circle size={16} />}
        {isDone ? "Completed" : "Mark complete"}
      </button>
      <button
        type="button"
        onClick={() => toggleMark(id)}
        aria-pressed={isMarked}
        className={clsx(
          "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition",
          isMarked
            ? "border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
            : "border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
        )}
      >
        {isMarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
        {isMarked ? "Bookmarked" : "Bookmark"}
      </button>
    </div>
  );
}

/** Small completion indicator used in track listings. */
export function DoneDot({ id }: { id: string }) {
  const [done] = useStoredSet(PROGRESS_KEY);
  return done.includes(id) ? (
    <CheckCircle2 size={18} className="shrink-0 text-emerald-500" aria-label="Completed" />
  ) : (
    <Circle size={18} className="shrink-0 text-zinc-300 dark:text-zinc-700" aria-label="Not completed" />
  );
}

export function TrackProgress({ ids }: { ids: string[] }) {
  const [done] = useStoredSet(PROGRESS_KEY);
  const n = ids.filter((id) => done.includes(id)).length;
  const pct = ids.length ? Math.round((n / ids.length) * 100) : 0;
  return (
    <div className="w-full max-w-xs">
      <div className="mb-1 flex justify-between text-xs text-zinc-500">
        <span>Your progress</span>
        <span>
          {n}/{ids.length} · {pct}%
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
