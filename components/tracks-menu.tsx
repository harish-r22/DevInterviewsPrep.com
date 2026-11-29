"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { tracks } from "@/lib/site";
import { TrackIcon, accentClasses } from "./ui";

export function TracksMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 rounded-md px-2.5 py-1.5 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
      >
        Tracks <ChevronDown size={14} className={open ? "rotate-180 transition" : "transition"} />
      </button>
      {open && (
        <div className="absolute left-0 top-full mt-2 w-[560px] rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
          <ul className="grid grid-cols-2 gap-1">
            {tracks.map((t) => (
              <li key={t.slug}>
                <Link href={`/learn/${t.slug}/`} onClick={() => setOpen(false)} className="flex gap-3 rounded-xl p-3 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <span className={`h-fit rounded-lg p-1.5 ${accentClasses[t.accent]}`}>
                    <TrackIcon name={t.icon} size={16} />
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">{t.title}</span>
                    <span className="line-clamp-2 text-xs text-zinc-500">{t.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
