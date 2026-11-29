import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronLeft, ChevronRight, Pencil, Timer } from "lucide-react";
import { getAllPages, getNeighbours, getPage, getToc } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";
import { getTrack, site } from "@/lib/site";
import { DifficultyBadge, TypeBadge } from "@/components/ui";
import { Toc } from "@/components/toc";
import { PageActions } from "@/components/page-actions";
import { TrackSidebar } from "@/components/track-sidebar";
import { getCurriculum } from "@/lib/curriculum";

export const dynamicParams = false;
export function generateStaticParams() {
  return getAllPages().map((p) => ({ track: p.track, slug: p.slug }));
}

type Params = { params: Promise<{ track: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { track, slug } = await params;
  const page = getPage(track, slug);
  if (!page) return {};
  return {
    title: page.frontmatter.title,
    description: page.frontmatter.description,
    openGraph: { title: page.frontmatter.title, description: page.frontmatter.description, type: "article" },
    alternates: { canonical: `/learn/${track}/${slug}/` },
  };
}

export default async function ContentPage({ params }: Params) {
  const { track, slug } = await params;
  const page = getPage(track, slug);
  const t = getTrack(track);
  if (!page || !t) notFound();
  const fm = page.frontmatter;
  const [content, toc] = await Promise.all([renderMdx(page.body), getToc(page.body)]);
  const { prev, next } = getNeighbours(track, slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: fm.title,
    description: fm.description,
    dateModified: fm.lastReviewed,
    keywords: fm.tags.join(", "),
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by-sa/4.0/",
  };

  const hasSidebar = Boolean(getCurriculum(track));

  return (
    <div
      className={
        hasSidebar
          ? "mx-auto grid max-w-[90rem] grid-cols-1 gap-10 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_220px] xl:grid-cols-[240px_minmax(0,1fr)_220px]"
          : "mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_220px]"
      }
    >
      {hasSidebar && (
        <aside className="hidden xl:block" data-pagefind-ignore>
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pb-10 pr-2">
            <TrackSidebar track={track} current={slug} />
          </div>
        </aside>
      )}
      <article className="mx-auto w-full min-w-0 max-w-[760px]" data-pagefind-body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-zinc-500" data-pagefind-ignore>
          <Link href={`/learn/${t.slug}/`} className="hover:text-zinc-900 dark:hover:text-zinc-200">
            {t.title}
          </Link>
        </nav>
        <header className="mb-8 border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <div className="mb-3 flex flex-wrap items-center gap-2" data-pagefind-ignore>
            <TypeBadge type={fm.type} />
            <DifficultyBadge level={fm.difficulty} />
            {fm.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="text-xs text-zinc-500">
                #{tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" data-pagefind-meta="title">
            {fm.title}
          </h1>
          <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">{fm.description}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3" data-pagefind-ignore>
            <div className="flex flex-wrap gap-2">
              <PageActions id={`${track}/${slug}`} />
              {fm.type === "problem" && (
                <Link
                  href={`/practice/${track}/${slug}/`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-700"
                >
                  <Timer size={16} /> Practice this problem
                </Link>
              )}
            </div>
            <span className="text-xs text-zinc-500">Last reviewed {fm.lastReviewed}</span>
          </div>
        </header>

        <div className="article">{content}</div>

        <footer className="mt-16 border-t border-zinc-200 pt-6 dark:border-zinc-800" data-pagefind-ignore>
          <a href={`${site.editBase}/${page.filePath}`} className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200">
            <Pencil size={14} /> Edit this page on GitHub
          </a>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link href={`/learn/${prev.track}/${prev.slug}/`} className="rounded-xl border border-zinc-200 p-4 hover:border-sky-400 dark:border-zinc-800">
                <span className="flex items-center gap-1 text-xs text-zinc-500">
                  <ChevronLeft size={14} /> Previous
                </span>
                <span className="font-medium">{prev.frontmatter.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={`/learn/${next.track}/${next.slug}/`} className="rounded-xl border border-zinc-200 p-4 text-right hover:border-sky-400 dark:border-zinc-800">
                <span className="flex items-center justify-end gap-1 text-xs text-zinc-500">
                  Next <ChevronRight size={14} />
                </span>
                <span className="font-medium">{next.frontmatter.title}</span>
              </Link>
            )}
          </div>
        </footer>
      </article>
      <aside className="hidden lg:block">
        <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto">
          <Toc items={toc} />
        </div>
      </aside>
    </div>
  );
}
