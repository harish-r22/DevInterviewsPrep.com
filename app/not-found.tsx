import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">That page doesn&apos;t exist (yet). Maybe you could write it?</p>
      <Link href="/" className="mt-6 inline-block font-medium text-sky-700 hover:underline dark:text-sky-400">
        Back home
      </Link>
    </div>
  );
}
