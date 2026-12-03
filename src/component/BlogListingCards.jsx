"use client";

import { useState } from "react";
import BlogCard from "./BlogCard";

const PAGE_SIZE = 12;

export default function BlogListingCards({ posts }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const visiblePosts = posts.slice(0, visibleCount);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visiblePosts.map((post) => (
          <BlogCard key={post.id || post.slug} post={post} />
        ))}
      </div>
      {visibleCount < posts.length && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((count) =>
                Math.min(count + PAGE_SIZE, posts.length),
              )
            }
            className="rounded-xl bg-gradient-to-r from-[#88BB00] to-[#4E6B01] px-6 py-3 font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4E6B01]"
          >
            Load more articles
          </button>
        </div>
      )}
    </>
  );
}
