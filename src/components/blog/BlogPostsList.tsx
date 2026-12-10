"use client";

import { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faClock,
  faSliders,
} from "@fortawesome/free-solid-svg-icons";
import { BLOG_POSTS, type BlogPost } from "@/data/siteData";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { BlogCoverImage } from "./BlogCoverImage";

type FilterTag = "All" | BlogPost["tag"];

const FILTER_TAGS: FilterTag[] = [
  "All",
  "Model review",
  "Field notes",
  "Benchmarks",
  "Coding agents",
];

export function BlogPostsList() {
  const [activeTag, setActiveTag] = useState<FilterTag>("All");

  const filteredPosts =
    activeTag === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.tag === activeTag);

  const [featuredPost, ...otherPosts] = filteredPosts;

  return (
    <Container className="py-10 sm:py-14">
      <div className="mb-7 flex flex-wrap items-center gap-2">
        <span className="mr-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate">
          <FontAwesomeIcon
            icon={faSliders}
            aria-hidden="true"
            className="h-3.5 w-3.5 text-cobalt"
          />
          <span>Filter:</span>
        </span>
        {FILTER_TAGS.map((tag) => {
          const isSelected = activeTag === tag;
          const count =
            tag === "All"
              ? BLOG_POSTS.length
              : BLOG_POSTS.filter((p) => p.tag === tag).length;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              aria-pressed={isSelected}
              className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-200 active:scale-95 ${
                isSelected
                  ? "border-cobalt bg-cobalt text-white shadow-[0_6px_16px_rgba(27,44,193,0.22)]"
                  : "border-line bg-white text-ink hover:border-cobalt/50 hover:bg-mist/50"
              }`}
            >
              <span>{tag}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                  isSelected
                    ? "bg-white/20 text-white"
                    : "bg-paper text-slate"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {featuredPost && (
        <Reveal key={`featured-${featuredPost.slug}`} distance={22}>
          <article className="group overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_10px_28px_rgba(10,16,51,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/35 hover:shadow-[0_20px_44px_rgba(10,16,51,0.09)]">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="grid grid-cols-1 items-center gap-6 p-4 text-ink no-underline sm:p-6 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-6">
                <BlogCoverImage
                  src={featuredPost.coverImage}
                  alt={featuredPost.coverAlt ?? featuredPost.title}
                  title={featuredPost.title}
                  tag={featuredPost.tag}
                  aspectClassName="aspect-[16/10]"
                  sizes="(max-width: 1024px) 100vw, 540px"
                  priority
                  className="rounded-[18px]"
                />
              </div>

              <div className="flex flex-col gap-3.5 px-1 pb-2 lg:col-span-6 lg:p-0 lg:pr-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-slate">
                  <span className="inline-flex items-center rounded-full bg-mist px-3 py-1 text-[12px] font-semibold text-cobalt">
                    {featuredPost.tag}
                  </span>
                  <span>{featuredPost.date}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <FontAwesomeIcon
                      icon={faClock}
                      aria-hidden="true"
                      className="h-3 w-3 text-slate"
                    />
                    <span>{featuredPost.readTime}</span>
                  </span>
                </div>

                <h2 className="m-0 text-[24px] font-extrabold leading-[1.18] tracking-[-0.025em] text-ink transition-colors duration-200 group-hover:text-cobalt sm:text-[32px]">
                  {featuredPost.title}
                </h2>

                <p className="m-0 text-[16px] leading-[1.6] text-ink-muted sm:text-[17px]">
                  {featuredPost.excerpt}
                </p>

                <div className="mt-1 inline-flex items-center gap-2 text-[14px] font-semibold text-cobalt">
                  <span>Read article</span>
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>
          </article>
        </Reveal>
      )}

      {otherPosts.length > 0 && (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {otherPosts.map((post, index) => (
            <Reveal
              key={post.slug}
              delay={index * 80}
              distance={20}
              className="h-full"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/35 hover:shadow-[0_18px_40px_rgba(10,16,51,0.09)]">
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex h-full flex-col text-ink no-underline"
                >
                  <div className="p-3 pb-0">
                    <BlogCoverImage
                      src={post.coverImage}
                      alt={post.coverAlt ?? post.title}
                      title={post.title}
                      tag={post.tag}
                      aspectClassName="aspect-[16/9]"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 360px"
                      className="rounded-[14px]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-2.5 p-5">
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-slate">
                      <span className="inline-flex items-center rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-cobalt">
                        {post.tag}
                      </span>
                      <span>{post.date}</span>
                    </div>

                    <h2 className="m-0 text-[20px] font-bold leading-[1.25] tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-cobalt">
                      {post.title}
                    </h2>

                    <p className="m-0 flex-1 text-[15px] leading-[1.6] text-ink-muted">
                      {post.excerpt}
                    </p>

                    <div className="mt-2 flex items-center justify-between border-t border-line pt-3.5 text-[13px]">
                      <span className="inline-flex items-center gap-1.5 text-slate">
                        <FontAwesomeIcon
                          icon={faClock}
                          aria-hidden="true"
                          className="h-3 w-3"
                        />
                        <span>{post.readTime}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-cobalt">
                        <span>Read</span>
                        <FontAwesomeIcon
                          icon={faArrowRight}
                          aria-hidden="true"
                          className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </Container>
  );
}
