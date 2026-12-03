import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import BlogPost from "@/component/BlogPost";
import {
  getBlogPost,
  getBlogPostSummary,
  getBlogPosts,
} from "@/lib/blogs";

export const instant = false;

export async function generateMetadata({ params }) {
  await connection();
  const { slug } = await params;

  try {
    const posts = await getBlogPosts();
    const post = getBlogPost(posts, slug);

    if (!post) {
      return { title: "Article not found | Leafio Blog" };
    }

    return {
      title: `${post.title} | Leafio Blog`,
      description: post.excerpt,
    };
  } catch (error) {
    console.error("Could not load Leafio article metadata:", error);
    return {
      title: "Leafio Blog | Plant care guides",
      description:
        "Explore helpful Leafio guides about plant identification, plant health, and caring for plants.",
    };
  }
}

function BlogPostLoading() {
  return (
    <main
      aria-label="Loading article"
      aria-busy="true"
      className="flex-1 bg-white pb-16 pt-28 md:pt-32"
    >
      <div className="mycontainer">
        <div className="mb-6 flex animate-pulse gap-2">
          <div className="h-4 w-10 rounded bg-[#DDEEC3]" />
          <div className="h-4 w-2 rounded bg-[#DDEEC3]" />
          <div className="h-4 w-12 rounded bg-[#DDEEC3]" />
          <div className="h-4 w-2 rounded bg-[#DDEEC3]" />
          <div className="h-4 w-40 rounded bg-[#DDEEC3]" />
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
          <article className="min-w-0 animate-pulse">
            <div className="h-3 w-24 rounded bg-[#DDEEC3]" />
            <div className="mt-3 h-3 w-48 rounded bg-[#DDEEC3]" />
            <div className="mt-4 h-9 w-4/5 rounded bg-[#DDEEC3] md:h-10" />
            <div className="mt-4 h-4 w-full rounded bg-[#DDEEC3]" />
            <div className="mt-2 h-4 w-3/4 rounded bg-[#DDEEC3]" />
            <div className="mt-6 aspect-[16/9] rounded-2xl border border-[#DDEEC3] bg-white" />
            <section className="mt-6 rounded-2xl border border-[#DDEEC3] bg-white p-5 md:p-6">
              <div className="h-4 w-40 rounded bg-[#DDEEC3]" />
              <div className="mt-4 h-4 w-full rounded bg-[#DDEEC3]" />
              <div className="mt-2 h-4 w-4/5 rounded bg-[#DDEEC3]" />
              <div className="mt-5 flex gap-3">
                <div className="h-12 w-32 rounded-xl bg-[#DDEEC3]" />
                <div className="h-12 w-28 rounded-xl bg-[#DDEEC3]" />
              </div>
            </section>
            <div className="mt-8 space-y-4">
              <div className="h-6 w-2/3 rounded bg-[#DDEEC3]" />
              <div className="h-4 w-full rounded bg-[#DDEEC3]" />
              <div className="h-4 w-full rounded bg-[#DDEEC3]" />
              <div className="h-4 w-5/6 rounded bg-[#DDEEC3]" />
              <div className="h-6 w-1/2 rounded bg-[#DDEEC3]" />
              <div className="h-4 w-full rounded bg-[#DDEEC3]" />
              <div className="h-4 w-4/5 rounded bg-[#DDEEC3]" />
            </div>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28">
            <section className="animate-pulse rounded-2xl border border-[#DDEEC3] bg-white p-5">
              <div className="h-5 w-28 rounded bg-[#DDEEC3]" />
              <div className="mt-4 space-y-3">
                <div className="h-4 w-full rounded bg-[#DDEEC3]" />
                <div className="h-4 w-4/5 rounded bg-[#DDEEC3]" />
                <div className="h-4 w-11/12 rounded bg-[#DDEEC3]" />
                <div className="h-4 w-2/3 rounded bg-[#DDEEC3]" />
              </div>
            </section>
            <section className="animate-pulse rounded-2xl border border-[#DDEEC3] bg-white p-5">
              <div className="h-5 w-32 rounded bg-[#DDEEC3]" />
              <div className="mt-4 space-y-4">
                <div className="h-4 w-full rounded bg-[#DDEEC3]" />
                <div className="h-4 w-4/5 rounded bg-[#DDEEC3]" />
                <div className="h-4 w-11/12 rounded bg-[#DDEEC3]" />
                <div className="h-4 w-3/4 rounded bg-[#DDEEC3]" />
              </div>
            </section>
          </aside>
        </div>

        <section className="mt-12 border-t border-[#DDEEC3] pt-8">
          <div className="animate-pulse">
            <div className="h-3 w-32 rounded bg-[#DDEEC3]" />
            <div className="mt-3 h-7 w-48 rounded bg-[#DDEEC3]" />
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="aspect-[3/2] animate-pulse rounded-2xl border border-[#DDEEC3] bg-white"
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function BlogUnavailable() {
  return (
    <main className="flex-1 bg-white pb-16 pt-28 md:pt-32">
      <div className="mycontainer">
        <p
          role="alert"
          className="rounded-2xl border border-[#DDEEC3] bg-white p-6 text-center text-black/70"
        >
          This article is temporarily unavailable. Please try again later.
        </p>
      </div>
    </main>
  );
}

async function BlogPostContent({ params }) {
  await connection();
  const { slug } = await params;
  let posts;

  try {
    posts = await getBlogPosts();
  } catch (error) {
    console.error("Could not load Leafio article:", error);
    return <BlogUnavailable />;
  }

  const post = getBlogPost(posts, slug);
  if (!post) {
    notFound();
  }

  const relatedPosts = posts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3)
    .map(getBlogPostSummary);

  return (
    <BlogPost key={post.slug} post={post} relatedPosts={relatedPosts} />
  );
}

export default function BlogPostPage({ params }) {
  return (
    <Suspense fallback={<BlogPostLoading />}>
      <BlogPostContent params={params} />
    </Suspense>
  );
}
