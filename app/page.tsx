import Link from "next/link";
import { ArrowRight, BookOpen, Target, Users } from "lucide-react";
import { GithubIcon } from "@/components/github-icon";
import { site, tracks } from "@/lib/site";
import { getAllPages, getTrackPages } from "@/lib/content";
import { TrackIcon, accentClasses } from "@/components/ui";

export default function Home() {
  const total = getAllPages().length;
  return (
    <>
      <section className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.15),transparent_60%)]" />
        <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:py-28">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> 100% free · open source · no sign-up
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Ace the system design
            <br />
            <span className="bg-gradient-to-r from-sky-500 to-violet-600 bg-clip-text text-transparent">and AI engineering</span> interview
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            Clear, community-written guides for high-level system design, GenAI, RAG, agentic AI, MCP and machine learning,
            with worked design problems and interview questions.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/learn/hld/" className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 font-semibold text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200">
              Start learning <ArrowRight size={18} />
            </Link>
            <Link href="/questions/" className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 px-5 py-3 font-semibold hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900">
              Interview Q&amp;A
            </Link>
            <a href={site.repo} className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 px-5 py-3 font-semibold hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900">
              <GithubIcon /> Star on GitHub
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Learning tracks</h2>
            <p className="mt-1 text-zinc-600 dark:text-zinc-400">Seven tracks, {total} pages so far, and growing with every pull request.</p>
          </div>
          <Link href="/problems/" className="hidden text-sm font-medium text-sky-700 hover:underline sm:block dark:text-sky-400">
            Browse all design problems →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tracks.map((t) => {
            const count = getTrackPages(t.slug).length;
            return (
              <Link
                key={t.slug}
                href={`/learn/${t.slug}/`}
                className="group rounded-2xl border border-zinc-200 p-6 transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-lg dark:border-zinc-800 dark:hover:border-zinc-700"
              >
                <div className={`mb-4 inline-flex rounded-xl p-2.5 ${accentClasses[t.accent]}`}>
                  <TrackIcon name={t.icon} />
                </div>
                <h3 className="font-semibold group-hover:text-sky-700 dark:group-hover:text-sky-400">{t.title}</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{t.description}</p>
                <p className="mt-4 text-xs font-medium text-zinc-500">{count === 0 ? "Coming soon, help write it" : `${count} page${count > 1 ? "s" : ""}`}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/40">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-3">
          {[
            { icon: BookOpen, title: "Learn the concepts", body: "Short, opinionated concept pages with diagrams, trade-off tables and the follow-ups interviewers actually ask." },
            { icon: Target, title: "Practise real problems", body: "Every design problem follows the same 6-step framework, from requirements to deep dives, with a self-check quiz." },
            { icon: Users, title: "Built by the community", body: "Everything is MDX on GitHub. Spot a mistake or know a topic well? Open a pull request and help the next candidate." },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title}>
              <Icon className="mb-3 text-sky-600 dark:text-sky-400" />
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
