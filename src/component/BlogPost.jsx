"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaApple, FaArrowRight, FaChevronDown } from "react-icons/fa";
import BlogCard from "./BlogCard";

function addScrollableTableWrappers(html) {
  return html.replace(
    /<table\b[^>]*>[\s\S]*?<\/table>/gi,
    (table) => `<div class="blog-table-scroll">${table}</div>`,
  );
}

export default function BlogPost({ post, relatedPosts }) {
  const [activeHeading, setActiveHeading] = useState(
    post.sections[0]?.id ?? "",
  );
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const bodyHtml = addScrollableTableWrappers(post.bodyHtml);

  function toggleFaq(index) {
    setOpenFaqIndex((currentIndex) =>
      currentIndex === index ? null : index,
    );
  }

  useEffect(() => {
    const headings = post.sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    if (!headings.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      () => {
        const passedHeadings = headings.filter(
          (heading) => heading.getBoundingClientRect().top <= 180,
        );
        const currentHeading = passedHeadings[passedHeadings.length - 1];
        setActiveHeading(currentHeading?.id ?? headings[0].id);
      },
      { rootMargin: "-100px 0px -70% 0px", threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [post.sections]);

  function scrollToHeading(event, sectionId) {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <main className="flex-1 bg-white pt-28 md:pt-32">
      <div className="mycontainer">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-black/55">
          <Link href="/" className="hover:text-[#4E6B01]">
            Home
          </Link>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <Link href="/blog" className="hover:text-[#4E6B01]">
            Blog
          </Link>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <span className="text-black/80">{post.title}</span>
        </nav>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
          <article className="min-w-0">
            <header>
              <p className="text-xs font-bold tracking-[0.16em] text-[#4E6B01]">
                {post.category}
              </p>
              {post.date && (
                <p className="mt-3 text-xs uppercase tracking-wider text-black/55">
                  Published <time dateTime={post.dateTime || undefined}>{post.date}</time>
                  <span className="px-2" aria-hidden="true">
                    &middot;
                  </span>
                  {post.readTime}
                </p>
              )}
              <h1 className="mt-3 text-3xl font-bold leading-tight text-black md:text-4xl">
                {post.title}
              </h1>
              {post.excerpt && (
                <p className="mt-4 text-base leading-relaxed text-black/70 md:text-lg">
                  {post.excerpt}
                </p>
              )}
              {post.image && (
                <div className="mt-6 aspect-[16/9]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    width={post.imageWidth}
                    height={post.imageHeight}
                    priority
                    sizes="(max-width: 1024px) 90vw, 65vw"
                    className="block h-auto w-full rounded-xl"
                  />
                </div>
              )}
              <section className="mt-6 rounded-2xl border border-[#DDEEC3] bg-white p-5 shadow-sm md:p-6">
                <p className="text-sm font-bold tracking-[0.16em] text-[#4E6B01]">
                  GROW WITH LEAFIO
                </p>
                <p className="mt-3 leading-relaxed text-black/70">
                  Identify plants, learn about their health, and get helpful
                  care suggestions with the Leafio app.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="https://apps.apple.com/pk/app/plant-identifier-leafio/id6754072311"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#88BB00] to-[#4E6B01] px-5 py-3 font-semibold text-white transition hover:opacity-90"
                  >
                    <FaApple aria-hidden="true" className="text-lg" />
                    Get the app
                  </a>
                  <Link
                    href="/blog"
                    className="inline-flex items-center justify-center rounded-xl border border-[#88BB00] px-5 py-3 font-semibold text-[#4E6B01] transition hover:bg-[#F8FAF5]"
                  >
                    All articles
                  </Link>
                </div>
              </section>
            </header>

            {post.bodyHtml ? (
              <div
                className="blog-content mt-8"
                dangerouslySetInnerHTML={{ __html: bodyHtml }}
              />
            ) : (
              <p className="mt-8 rounded-xl border border-[#DDEEC3] bg-white p-5 text-black/70">
                The full article is not available right now.
              </p>
            )}

            {post.faqs.length > 0 && (
              <section
                aria-label="Frequently asked questions"
                className="mt-12 border-t border-[#DDEEC3] pt-8"
              >
                <h2 className="text-2xl font-bold text-black md:text-3xl">
                  Frequently asked questions
                </h2>
                <div className="mt-5 space-y-3">
                  {post.faqs.map((faq, index) => (
                    <div
                      key={`${faq.question}-${index}`}
                      className="rounded-xl border border-[#DDEEC3] bg-[#F8FAF5]"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(index)}
                        aria-expanded={openFaqIndex === index}
                        aria-controls={`blog-faq-answer-${post.slug}-${index}`}
                        className="flex w-full items-start justify-between gap-4 p-4 text-left font-semibold text-black sm:p-5"
                      >
                        <span className="min-w-0 flex-1 break-words">
                          {faq.question}
                        </span>
                        <FaChevronDown
                          aria-hidden="true"
                          className={`mt-1 shrink-0 transition-transform duration-300 ${
                            openFaqIndex === index ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div
                        id={`blog-faq-answer-${post.slug}-${index}`}
                        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                          openFaqIndex === index
                            ? "grid-rows-[1fr]"
                            : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="break-words px-4 pb-4 text-sm leading-relaxed text-black/70 sm:px-5 sm:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28">
            <nav
              aria-label="On this post"
              className="rounded-2xl border border-[#DDEEC3] bg-white p-5 shadow-sm"
            >
              <h2 className="text-base font-bold text-black">On this post</h2>
              {post.sections.length ? (
                <ol className="mt-4 space-y-1.5">
                  {post.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(event) => scrollToHeading(event, section.id)}
                        aria-current={
                          activeHeading === section.id ? "location" : undefined
                        }
                        className={`block rounded-lg px-3 py-2 text-sm leading-snug transition-colors ${
                          activeHeading === section.id
                            ? "bg-[#DDEEC3] font-semibold text-[#4E6B01]"
                            : "text-black/65 hover:bg-[#F8FAF5] hover:text-[#4E6B01]"
                        }`}
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-3 text-sm text-black/60">
                  This article has no section headings.
                </p>
              )}
            </nav>

            <section className="rounded-2xl border border-[#DDEEC3] bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-black">Related articles</h2>
              {relatedPosts.length ? (
                <ul className="mt-3 divide-y divide-[#E8EEDC]">
                  {relatedPosts.map((relatedPost) => (
                    <li
                      key={relatedPost.slug}
                      className="py-3 first:pt-0 last:pb-0"
                    >
                      <Link
                        href={`/blog/${relatedPost.slug}`}
                        className="text-sm font-medium leading-snug text-black/75 hover:text-[#4E6B01]"
                      >
                        {relatedPost.title}
                      </Link>
                      <p className="mt-1 text-xs text-black/50">
                        {relatedPost.readTime}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-black/65">
                  More plant care articles are on the way.
                </p>
              )}
            </section>
          </aside>
        </div>

        <section className="mt-12 border-t border-[#DDEEC3] pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#4E6B01]">
                KEEP GROWING
              </p>
              <h2 className="mt-2 text-2xl font-bold text-black">
                More plant care articles
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4E6B01] hover:text-[#88BB00]"
            >
              All articles
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {relatedPosts.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
