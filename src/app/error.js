"use client";

export default function ErrorPage({ reset }) {
  return (
    <main className="flex flex-1 items-center bg-[#F8FAF5] px-5 pb-16 pt-32">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#4E6B01]">
          Something went wrong
        </p>
        <h1 className="mt-4 text-4xl font-bold text-black sm:text-5xl">
          We could not load this page
        </h1>
        <p className="mt-4 text-base leading-7 text-black/70">
          Please try again. If the problem continues, return to the homepage.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-7 rounded-full bg-gradient-to-r from-[#88BB00] to-[#4E6B01] px-6 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
