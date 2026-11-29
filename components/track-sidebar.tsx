import Link from "next/link";
import clsx from "clsx";
import { getCurriculum } from "@/lib/curriculum";
import { getTrackPages } from "@/lib/content";
import { getTrack } from "@/lib/site";

/** Left-hand table of contents for a whole track (desktop only). */
export function TrackSidebar({ track, current }: { track: string; current: string }) {
  const cur = getCurriculum(track);
  const t = getTrack(track);
  if (!cur || !t) return null;
  const existing = new Set(getTrackPages(track).map((p) => p.slug));
  return (
    <nav aria-label={`${t.title} contents`} className="text-sm">
      <Link href={`/learn/${track}/`} className="mb-4 block font-semibold text-zinc-900 hover:text-sky-700 dark:text-zinc-100 dark:hover:text-sky-400">
        {t.title}
      </Link>
      <div className="space-y-5">
        {cur.map((section) => (
          <div key={section.id}>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-500">{section.title}</p>
            <ul className="space-y-0.5">
              {section.items.map((it) =>
                existing.has(it.slug) ? (
                  <li key={it.slug}>
                    <Link
                      href={`/learn/${track}/${it.slug}/`}
                      aria-current={it.slug === current ? "page" : undefined}
                      className={clsx(
                        "block rounded-md px-2 py-1",
                        it.slug === current
                          ? "bg-sky-50 font-medium text-sky-700 dark:bg-sky-950/50 dark:text-sky-300"
                          : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                      )}
                    >
                      {it.title}
                    </Link>
                  </li>
                ) : (
                  <li key={it.slug} className="px-2 py-1 text-zinc-400 dark:text-zinc-600" title="Coming soon">
                    {it.title}
                  </li>
                )
              )}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
