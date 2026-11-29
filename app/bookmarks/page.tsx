import type { Metadata } from "next";
import { getAllPages, toSummary } from "@/lib/content";
import { BookmarkList } from "@/components/bookmark-list";

export const metadata: Metadata = { title: "Bookmarks", robots: { index: false } };

export default function Bookmarks() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold tracking-tight">Your bookmarks</h1>
      <BookmarkList items={getAllPages().map(toSummary)} />
    </div>
  );
}
