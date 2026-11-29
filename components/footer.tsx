import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name} contributors. Code under MIT, content under{" "}
          <a className="underline hover:text-zinc-800 dark:hover:text-zinc-200" href="https://creativecommons.org/licenses/by-sa/4.0/">
            CC BY-SA 4.0
          </a>
          .
        </p>
        <div className="flex gap-4">
          <Link href="/contribute/" className="hover:text-zinc-800 dark:hover:text-zinc-200">
            Contribute
          </Link>
          <a href={site.repo} className="hover:text-zinc-800 dark:hover:text-zinc-200">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
