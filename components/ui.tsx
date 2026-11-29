import { Network, Sparkles, Library, Bot, Plug, Brain, Boxes, type LucideIcon } from "lucide-react";
import clsx from "clsx";
import type { Difficulty } from "@/lib/content";

const icons: Record<string, LucideIcon> = { network: Network, sparkles: Sparkles, library: Library, bot: Bot, plug: Plug, brain: Brain, boxes: Boxes };

export function TrackIcon({ name, className, size = 20 }: { name: string; className?: string; size?: number }) {
  const Icon = icons[name] ?? Boxes;
  return <Icon size={size} className={className} aria-hidden />;
}

// Full class strings so Tailwind can see them at build time.
export const accentClasses: Record<string, string> = {
  sky: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
  violet: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  emerald: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  amber: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  rose: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
  teal: "bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300",
  indigo: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
};

const diffClasses: Record<Difficulty, string> = {
  easy: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  medium: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  hard: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
};

export function DifficultyBadge({ level }: { level: Difficulty }) {
  return (
    <span className={clsx("inline-flex rounded-full px-2 py-0.5 text-xs font-semibold capitalize", diffClasses[level])}>{level}</span>
  );
}

export function TypeBadge({ type }: { type: "concept" | "problem" }) {
  return (
    <span className="inline-flex rounded-full border border-zinc-300 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
      {type === "problem" ? "Design problem" : "Concept"}
    </span>
  );
}
