import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllPages, getPage, splitSections } from "@/lib/content";
import { renderMdx } from "@/lib/mdx";
import { PracticeSession } from "@/components/practice-session";

export const dynamicParams = false;
export function generateStaticParams() {
  return getAllPages()
    .filter((p) => p.frontmatter.type === "problem")
    .map((p) => ({ track: p.track, slug: p.slug }));
}

type Params = { params: Promise<{ track: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { track, slug } = await params;
  const page = getPage(track, slug);
  return page ? { title: `Practice: ${page.frontmatter.title}`, robots: { index: false } } : {};
}

// Sections that aren't part of the answer itself.
const SKIP = /^(related|further reading)$/i;

export default async function PracticePage({ params }: Params) {
  const { track, slug } = await params;
  const page = getPage(track, slug);
  if (!page || page.frontmatter.type !== "problem") notFound();
  const fm = page.frontmatter;

  const sections = splitSections(page.body).filter((s) => !SKIP.test(s.title));
  const steps = await Promise.all(sections.map(async (s) => ({ title: s.title, content: await renderMdx(s.body) })));
  const prompt = await renderMdx(fm.prompt ?? fm.description, "md");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <PracticeSession id={`${track}/${slug}`} title={fm.title} prompt={prompt} steps={steps} solutionHref={`/learn/${track}/${slug}/`} />
    </div>
  );
}
