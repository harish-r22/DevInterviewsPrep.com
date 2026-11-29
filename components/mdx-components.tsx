import type { ReactNode } from "react";
import Link from "next/link";
import { getAllPages } from "@/lib/content";
import { Info, Lightbulb, AlertTriangle, Zap, MessageSquareQuote } from "lucide-react";
import clsx from "clsx";
import { Mermaid } from "./mermaid";
import { CodeBlock } from "./code-block";
import { Quiz } from "./quiz";

const calloutStyles = {
  info: { icon: Info, cls: "border-sky-300 bg-sky-50 dark:border-sky-800 dark:bg-sky-950/40", label: "Note" },
  tip: { icon: Lightbulb, cls: "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40", label: "Tip" },
  warning: { icon: AlertTriangle, cls: "border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40", label: "Watch out" },
  interview: {
    icon: MessageSquareQuote,
    cls: "border-violet-300 bg-violet-50 dark:border-violet-800 dark:bg-violet-950/40",
    label: "In the interview",
  },
} as const;

export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: keyof typeof calloutStyles;
  title?: string;
  children: ReactNode;
}) {
  const s = calloutStyles[type];
  const Icon = s.icon;
  return (
    <aside className={clsx("my-6 rounded-xl border-l-4 px-4 py-3 [&>div>p:first-child]:mt-0 [&>div>p:last-child]:mb-0", s.cls)}>
      <div className="mb-1 flex items-center gap-2 text-sm font-semibold">
        <Icon size={16} /> {title ?? s.label}
      </div>
      <div className="text-[0.95em]">{children}</div>
    </aside>
  );
}

export function TLDR({ children }: { children: ReactNode }) {
  return (
    <aside className="my-6 rounded-xl border border-zinc-200 bg-gradient-to-br from-sky-50 to-violet-50 px-5 py-4 dark:border-zinc-800 dark:from-sky-950/30 dark:to-violet-950/30 [&_ul]:my-0">
      <div className="mb-1 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-sky-700 dark:text-sky-300">
        <Zap size={16} /> TL;DR
      </div>
      {children}
    </aside>
  );
}

/** Numbered step marker for the 6-step design framework. */
export function Step({ n, children }: { n: number; children: ReactNode }) {
  return (
    <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky-600 align-middle text-sm font-bold text-white">
      {n}
      <span className="sr-only">{children}</span>
    </span>
  );
}

function Table(props: React.ComponentProps<"table">) {
  return (
    <div className="my-6 overflow-x-auto">
      <table {...props} />
    </div>
  );
}

/** Internal links go through next/link so they respect BASE_PATH on GitHub Pages. */
function pageExists(href: string) {
  const m = /^\/learn\/([^/]+)\/([^/#?]+)/.exec(href);
  if (!m) return true; // not a content page link (e.g. /problems/)
  return getAllPages().some((p) => p.track === m[1] && p.slug === m[2]);
}

function Anchor({ href = "", children, ...rest }: React.ComponentProps<"a">) {
  if (href.startsWith("/")) {
    // Links to planned-but-unwritten pages render as text instead of a 404.
    if (!pageExists(href))
      return (
        <span className="text-zinc-500 underline decoration-dotted underline-offset-2" title="Coming soon">
          {children}
        </span>
      );
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  if (href.startsWith("#"))
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

export const mdxComponents = {
  a: Anchor,
  Callout,
  TLDR,
  Step,
  Mermaid,
  Quiz,
  pre: CodeBlock,
  table: Table,
};
