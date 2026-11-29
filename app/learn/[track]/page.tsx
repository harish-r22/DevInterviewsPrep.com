import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTrack, tracks, site } from "@/lib/site";
import { getTrackPages, type ContentPage } from "@/lib/content";
import { getCurriculum } from "@/lib/curriculum";
import { DifficultyBadge, TrackIcon, accentClasses } from "@/components/ui";
import { DoneDot, TrackProgress } from "@/components/page-actions";

export const dynamicParams = false;
export function generateStaticParams() {
  return tracks.map((t) => ({ track: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ track: string }> }): Promise<Metadata> {
  const t = getTrack((await params).track);
  return t ? { title: t.title, description: t.description } : {};
}

function PageRow({ p }: { p: ContentPage }) {
  return (
    <li>
      <Link href={`/learn/${p.track}/${p.slug}/`} className="flex items-center gap-4 px-5 py-3.5 hover:bg-zinc-50 dark:hover:bg-zinc-900">
        <DoneDot id={`${p.track}/${p.slug}`} />
        <div className="min-w-0 flex-1">
          <div className="font-medium">{p.frontmatter.title}</div>
          <div className="truncate text-sm text-zinc-500">{p.frontmatter.description}</div>
        </div>
        <DifficultyBadge level={p.frontmatter.difficulty} />
      </Link>
    </li>
  );
}

function PlannedRow({ title }: { title: string }) {
  return (
    <li className="flex items-center gap-4 px-5 py-3.5 text-zinc-400 dark:text-zinc-600">
      <span className="h-[18px] w-[18px] shrink-0 rounded-full border-2 border-dashed border-zinc-300 dark:border-zinc-700" aria-hidden />
      <span className="flex-1">{title}</span>
      <span className="rounded-full border border-dashed border-zinc-300 px-2 py-0.5 text-xs dark:border-zinc-700">Coming soon</span>
    </li>
  );
}

const listCls = "divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800";

export default async function TrackPage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  const t = getTrack(track);
  if (!t) notFound();
  const pages = getTrackPages(track);
  const bySlug = new Map(pages.map((p) => [p.slug, p]));
  const cur = getCurriculum(track);
  const listed = new Set(cur?.flatMap((s) => s.items.map((i) => i.slug)) ?? []);
  const unlisted = pages.filter((p) => !listed.has(p.slug));
  const planned = cur ? cur.flatMap((s) => s.items).length : 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className={`mb-4 inline-flex rounded-xl p-2.5 ${accentClasses[t.accent]}`}>
        <TrackIcon name={t.icon} size={24} />
      </div>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">{t.description}</p>
      {pages.length > 0 && (
        <div className="mt-6 flex flex-wrap items-end gap-6">
          <TrackProgress ids={pages.map((p) => `${p.track}/${p.slug}`)} />
          {cur && (
            <p className="text-xs text-zinc-500">
              {pages.length} of {planned} topics written ·{" "}
              <a href={`${site.repo}/blob/main/CONTRIBUTING.md`} className="underline hover:text-zinc-800 dark:hover:text-zinc-200">
                help write the rest
              </a>
            </p>
          )}
        </div>
      )}

      {cur ? (
        cur.map((section, i) => (
          <section key={section.id} className="mt-12" id={section.id}>
            <h2 className="text-xl font-semibold">
              <span className="mr-2 text-zinc-400">{String(i + 1).padStart(2, "0")}</span>
              {section.title}
            </h2>
            <p className="mb-4 mt-1 text-sm text-zinc-500">{section.description}</p>
            <ul className={listCls}>
              {section.items.map((it) => {
                const p = bySlug.get(it.slug);
                return p ? <PageRow key={it.slug} p={p} /> : <PlannedRow key={it.slug} title={it.title} />;
              })}
            </ul>
          </section>
        ))
      ) : (
        <>
          {(["concept", "problem"] as const).map((type) => {
            const list = pages.filter((p) => p.frontmatter.type === type);
            return list.length ? (
              <section key={type} className="mt-10">
                <h2 className="mb-3 text-lg font-semibold">{type === "concept" ? "Core concepts" : "Design problems"}</h2>
                <ul className={listCls}>
                  {list.map((p) => (
                    <PageRow key={p.slug} p={p} />
                  ))}
                </ul>
              </section>
            ) : null;
          })}
        </>
      )}

      {cur && unlisted.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-3 text-xl font-semibold">More</h2>
          <ul className={listCls}>
            {unlisted.map((p) => (
              <PageRow key={p.slug} p={p} />
            ))}
          </ul>
        </section>
      )}

      {pages.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-zinc-300 p-10 text-center dark:border-zinc-700">
          <p className="font-medium">This track is being written.</p>
          <p className="mt-2 text-sm text-zinc-500">
            Want to help? Pages are plain MDX files.{" "}
            <a href={`${site.repo}/blob/main/CONTRIBUTING.md`} className="text-sky-700 underline dark:text-sky-400">
              Read the contributing guide
            </a>
            .
          </p>
        </div>
      )}
    </div>
  );
}
