"use client";

import Link from "next/link";
import { BookmarkX } from "lucide-react";
import type { PageSummary } from "@/lib/content";
import { tracks } from "@/lib/site";
import { DifficultyBadge } from "./ui";
import { DoneDot, useBookmarks } from "./page-actions";

export function BookmarkList({ items }: { items: PageSummary[] }) {
  const [marks, toggle] = useBookmarks();
  const list = items.filter((i) => marks.includes(i.id));
  if (!list.length)
    return (
      <p className="rounded-2xl border border-dashed border-zinc-300 p-10 text-center text-sm text-zinc-500 dark:border-zinc-700">
        No bookmarks yet. Use the <strong>Bookmark</strong> button on any page to save it here. Bookmarks stay in this browser.
      </p>
    );
  return (
    <ul className="divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
      {list.map((p) => (
        <li key={p.id} className="flex items-center gap-4 px-5 py-4">
          <DoneDot id={p.id} />
          <Link href={p.href} className="min-w-0 flex-1 hover:text-sky-700 dark:hover:text-sky-400">
            <div className="font-medium">{p.title}</div>
            <div className="text-xs text-zinc-500">{tracks.find((t) => t.slug === p.track)?.short}</div>
          </Link>
          <DifficultyBadge level={p.difficulty} />
          <button type="button" onClick={() => toggle(p.id)} aria-label={`Remove ${p.title} from bookmarks`} className="rounded p-1 text-zinc-400 hover:text-red-600">
            <BookmarkX size={18} />
          </button>
        </li>
      ))}
    </ul>
  );
}
