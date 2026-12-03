import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function BlogCard({ post }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[#DDEEC3] bg-white shadow-sm transition hover:-translate-y-1 hover:border-[#88BB00] hover:shadow-md">
      <Link
        href={`/blog/${post.slug}`}
        className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#88BB00]"
      >
        {post.image && (
          <div className="p-5">
            <Image
              src={post.image}
              alt={post.imageAlt}
              width={post.imageWidth}
              height={post.imageHeight}
              unoptimized
              sizes="(max-width: 768px) 90vw, (max-width: 1280px) 45vw, 30vw"
              className="block h-auto w-full rounded-xl"
            />
          </div>
        )}
        <div className="px-5 pb-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-black/55">
            {post.date && (
              <>
                <time dateTime={post.dateTime || undefined}>{post.date}</time>
                <span aria-hidden="true">&middot;</span>
              </>
            )}
            <span>{post.readTime}</span>
          </div>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[#4E6B01]">
            {post.category}
          </p>
          <h2 className="mt-2 text-xl font-bold leading-snug text-black transition-colors group-hover:text-[#4E6B01]">
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-black">
              {post.excerpt}
            </p>
          )}
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#4E6B01]">
            Read article
            <FaArrowRight aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
