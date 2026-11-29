import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTrack, tracks, site } from "@/lib/site";
import { getTrackPages } from "@/lib/content";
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

export default async function TrackPage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  const t = getTrack(track);
  if (!t) notFound();
  const pages = getTrackPages(track);
  const concepts = pages.filter((p) => p.frontmatter.type === "concept");
  const problems = pages.filter((p) => p.frontmatter.type === "problem");

  const Section = ({ title, list }: { title: string; list: typeof pages }) =>
    list.length ? (
      <section className="mt-10">
        <h2 className="mb-3 text-lg font-semibold">{title}</h2>
        <ul className="divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {list.map((p) => (
            <li key={p.slug}>
              <Link href={`/learn/${p.track}/${p.slug}/`} className="flex items-center gap-4 px-5 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-900">
                <DoneDot id={`${p.track}/${p.slug}`} />
                <div className="min-w-0 flex-1">
                  <div className="font-medium">{p.frontmatter.title}</div>
                  <div className="truncate text-sm text-zinc-500">{p.frontmatter.description}</div>
                </div>
                <DifficultyBadge level={p.frontmatter.difficulty} />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    ) : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className={`mb-4 inline-flex rounded-xl p-2.5 ${accentClasses[t.accent]}`}>
        <TrackIcon name={t.icon} size={24} />
      </div>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">{t.description}</p>
      {pages.length > 0 && (
        <div className="mt-6">
          <TrackProgress ids={pages.map((p) => `${p.track}/${p.slug}`)} />
        </div>
      )}
      <Section title="Core concepts" list={concepts} />
      <Section title="Design problems" list={problems} />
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
