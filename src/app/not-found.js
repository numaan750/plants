import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center bg-[#F8FAF5] px-5 pb-16 pt-32">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#4E6B01]">
          Page not found
        </p>
        <h1 className="mt-4 text-4xl font-bold text-black sm:text-5xl">
          This page could not be found
        </h1>
        <p className="mt-4 text-base leading-7 text-black/70">
          The link may be outdated, or the page may have moved.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex rounded-full bg-gradient-to-r from-[#88BB00] to-[#4E6B01] px-6 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
