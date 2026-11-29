"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { tracks } from "@/lib/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="rounded-lg p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>
      {open && (
        <nav className="absolute left-0 right-0 top-14 border-b border-zinc-200 bg-white p-4 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
          <ul className="mb-3 grid gap-1 border-b border-zinc-200 pb-3 dark:border-zinc-800">
            {[
              ["/problems/", "Design problems"],
              ["/questions/", "Interview Q&A"],
              ["/bookmarks/", "Bookmarks"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">Tracks</p>
          <ul className="grid gap-1">
            {tracks.map((t) => (
              <li key={t.slug}>
                <Link href={`/learn/${t.slug}/`} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  {t.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
