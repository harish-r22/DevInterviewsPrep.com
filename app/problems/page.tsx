import Link from "next/link";
import type { Metadata } from "next";
import { getAllPages } from "@/lib/content";
import { getTrack } from "@/lib/site";
import { DifficultyBadge } from "@/components/ui";
import { DoneDot } from "@/components/page-actions";

export const metadata: Metadata = { title: "Design problems", description: "Every system design problem across all tracks." };

export default function Problems() {
  const problems = getAllPages().filter((p) => p.frontmatter.type === "problem");
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Design problems</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">Worked problems that follow the 6-step framework. Filters arrive in Phase 2.</p>
      <ul className="mt-8 divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
        {problems.map((p) => (
          <li key={`${p.track}/${p.slug}`}>
            <Link href={`/learn/${p.track}/${p.slug}/`} className="flex items-center gap-4 px-5 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-900">
              <DoneDot id={`${p.track}/${p.slug}`} />
              <div className="min-w-0 flex-1">
                <div className="font-medium">{p.frontmatter.title}</div>
                <div className="text-xs text-zinc-500">{getTrack(p.track)?.short}</div>
              </div>
              <DifficultyBadge level={p.frontmatter.difficulty} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
