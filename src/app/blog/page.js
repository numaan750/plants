import { Suspense } from "react";
import { connection } from "next/server";
import BlogListingCards from "@/component/BlogListingCards";
import { getBlogPostSummary, getBlogPosts } from "@/lib/blogs";

export const metadata = {
  title: "Leafio Blog | Plant Care Guides",
  description:
    "Explore helpful Leafio guides about plant identification, plant health, and caring for plants.",
};

function BlogLoading() {
  return (
    <main
      aria-label="Loading blog articles"
      aria-busy="true"
      className="flex-1 bg-white  pt-28 md:pt-32"
    >
      <div className="mycontainer">
        <header className="max-w-3xl animate-pulse">
          <div className="h-4 w-32 rounded bg-[#DDEEC3]" />
          <div className="mt-4 h-10 w-3/4 rounded bg-[#DDEEC3] md:h-14" />
          <div className="mt-5 h-4 max-w-2xl rounded bg-[#DDEEC3]" />
          <div className="mt-2 h-4 w-2/3 max-w-2xl rounded bg-[#DDEEC3]" />
        </header>

        <section aria-label="Loading article cards" className="mt-10 md:mt-14">
          <div className="mb-5 flex items-center justify-between border-b border-[#DDEEC3] pb-3">
            <div className="h-6 w-36 animate-pulse rounded bg-[#DDEEC3]" />
            <div className="h-4 w-16 animate-pulse rounded bg-[#DDEEC3]" />
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <article
                key={index}
                className="animate-pulse rounded-2xl border border-[#DDEEC3] bg-white p-4"
              >
                <div className="aspect-[3/2] w-full rounded-xl bg-[#F8FAF5]" />
                <div className="px-1 pb-1 pt-5">
                  <div className="h-3 w-32 rounded bg-[#DDEEC3]" />
                  <div className="mt-4 h-3 w-24 rounded bg-[#DDEEC3]" />
                  <div className="mt-3 h-6 w-full rounded bg-[#DDEEC3]" />
                  <div className="mt-2 h-6 w-4/5 rounded bg-[#DDEEC3]" />
                  <div className="mt-4 h-4 w-full rounded bg-[#DDEEC3]" />
                  <div className="mt-2 h-4 w-11/12 rounded bg-[#DDEEC3]" />
                  <div className="mt-5 h-4 w-28 rounded bg-[#DDEEC3]" />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

async function BlogListing() {
  await connection();
  let blogPosts = [];
  let loadError = false;

  try {
    blogPosts = await getBlogPosts();
  } catch (error) {
    console.error("Could not load Leafio blog articles:", error);
    loadError = true;
  }

  return (
    <main className="flex-1 bg-white  pt-28 md:pt-32">
      <div className="mycontainer">
        <header className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#4E6B01]">
            Leafio Blog
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-black md:text-6xl">
            Plant care guides
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-black/70 md:text-lg">
            Helpful guides to identify plants, understand their health, and
            discover practical ways to help them thrive.
          </p>
        </header>

        <section aria-label="Latest articles" className="mt-10 md:mt-14">
          <div className="mb-5 flex items-center justify-between border-b border-[#DDEEC3] pb-3">
            <h2 className="text-lg font-semibold text-black">Latest articles</h2>
          </div>
          {loadError ? (
            <p
              role="alert"
              className="rounded-2xl border border-[#DDEEC3] bg-white p-6 text-center text-black/70"
            >
              Articles are temporarily unavailable. Please check back soon.
            </p>
          ) : blogPosts.length ? (
            <BlogListingCards posts={blogPosts.map(getBlogPostSummary)} />
          ) : (
            <p className="rounded-2xl border border-[#DDEEC3] bg-white p-6 text-center text-black/70">
              Plant care articles are coming soon. Please check back later.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogLoading />}>
      <BlogListing />
    </Suspense>
  );
}
