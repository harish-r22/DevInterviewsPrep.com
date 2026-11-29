import Link from "next/link";
import { GithubIcon } from "./github-icon";
import { Bookmark } from "lucide-react";
import { site } from "@/lib/site";
import { TracksMenu } from "./tracks-menu";
import { ThemeToggle } from "./theme";
import { Search } from "./search";
import { MobileNav } from "./mobile-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-4 sm:gap-4">
        <MobileNav />
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-sky-500 to-violet-600 text-xs text-white">DI</span>
          <span>
            DevInterviews<span className="text-sky-600 dark:text-sky-400">Prep</span>
          </span>
        </Link>
        <nav aria-label="Main" className="ml-4 hidden items-center gap-1 text-sm lg:flex">
          <TracksMenu />
          {[
            ["/problems/", "Problems"],
            ["/questions/", "Interview Q&A"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="rounded-md px-2.5 py-1.5 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Search />
          <Link href="/bookmarks/" aria-label="Bookmarks" className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
            <Bookmark size={18} />
          </Link>
          <a href={site.repo} aria-label="GitHub repository" className="hidden rounded-lg p-2 sm:inline-flex text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
            <GithubIcon />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
