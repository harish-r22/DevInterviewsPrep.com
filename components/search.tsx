"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Search as SearchIcon, X } from "lucide-react";

interface Result {
  url: string;
  title: string;
  excerpt: string;
}

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function Search() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "unavailable">("idle");
  const pf = useRef<any>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 0);
  }, [open]);

  const load = useCallback(async () => {
    if (pf.current) return pf.current;
    try {
      // Pagefind is generated at build time into /pagefind (see "build" script).
      const url = `${base}/pagefind/pagefind.js`;
      pf.current = await import(/* webpackIgnore: true */ url);
      await pf.current.options?.({ baseUrl: `${base}/` });
      await pf.current.init?.();
      return pf.current;
    } catch {
      setStatus("unavailable");
      return null;
    }
  }, []);

  useEffect(() => {
    if (!open || !query.trim()) {
      setResults([]);
      return;
    }
    let cancelled = false;
    setStatus("loading");
    const t = setTimeout(async () => {
      const lib = await load();
      if (!lib || cancelled) return;
      const search = await lib.search(query);
      const data = await Promise.all(search.results.slice(0, 8).map((r: any) => r.data()));
      if (cancelled) return;
      setResults(data.map((d: any) => ({ url: d.url, title: d.meta?.title ?? d.url, excerpt: d.excerpt })));
      setStatus("idle");
    }, 150);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [query, open, load]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-lg border border-zinc-300 px-3 py-1.5 text-sm text-zinc-500 hover:border-zinc-400 dark:border-zinc-700 dark:hover:border-zinc-600"
      >
        <SearchIcon size={15} />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden rounded border border-zinc-300 px-1.5 text-[10px] sm:inline dark:border-zinc-700">⌘K</kbd>
      </button>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-[10vh] backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-zinc-200 px-4 dark:border-zinc-800">
              <SearchIcon size={18} className="text-zinc-400" />
              <input
                ref={input}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search topics, e.g. caching, chunking, MCP…"
                className="h-12 flex-1 bg-transparent outline-none"
              />
              <button type="button" aria-label="Close search" onClick={() => setOpen(false)} className="text-zinc-400 hover:text-zinc-700">
                <X size={18} />
              </button>
            </div>
            <ul className="max-h-[60vh] overflow-y-auto p-2">
              {status === "unavailable" && (
                <li className="p-4 text-sm text-zinc-500">Search index is built with `npm run build`. It isn&apos;t available in dev mode.</li>
              )}
              {status !== "unavailable" && query && results.length === 0 && status === "idle" && (
                <li className="p-4 text-sm text-zinc-500">No results for “{query}”.</li>
              )}
              {results.map((r) => (
                <li key={r.url}>
                  <a href={r.url} className="block rounded-lg px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                    <div className="font-medium">{r.title}</div>
                    <div
                      className="line-clamp-2 text-sm text-zinc-500 [&_mark]:bg-sky-100 [&_mark]:text-inherit dark:[&_mark]:bg-sky-900"
                      dangerouslySetInnerHTML={{ __html: r.excerpt }}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
