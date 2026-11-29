import type { Metadata } from "next";
import { getAllPages, toSummary } from "@/lib/content";
import { ProblemBrowser } from "@/components/problem-browser";

export const metadata: Metadata = {
  title: "Design problems",
  description: "Worked system design problems across classic, ML and GenAI tracks, filterable by track, difficulty and topic.",
};

export default function Problems() {
  const items = getAllPages()
    .filter((p) => p.frontmatter.type === "problem")
    .map(toSummary);
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Design problems</h1>
      <p className="mb-8 mt-2 text-zinc-600 dark:text-zinc-400">
        Each problem follows the same 6-step framework. Read the walkthrough, or hit <strong>Practice</strong> to try it against the clock first.
      </p>
      <ProblemBrowser items={items} />
    </div>
  );
}
