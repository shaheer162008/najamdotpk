import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { BLOG_POSTS } from "@/data/siteData";
import { BlogCoverImage } from "@/components/blog/BlogCoverImage";
import { Reveal } from "@/components/motion/Reveal";

export function WritingPreview() {
  const recentPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="pb-14 pt-14 sm:pb-20 sm:pt-20"
    >
      <Reveal className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <h2
          id="writing-heading"
          className="m-0 text-[30px] font-extrabold tracking-[-0.03em] sm:text-[38px]"
        >
          Writing
        </h2>
        <Link
          href="/blog"
          className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink underline underline-offset-4 transition-colors hover:text-cobalt"
        >
          <span>All field notes</span>
          <FontAwesomeIcon
            icon={faArrowRight}
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </Reveal>

      <div>
        {recentPosts.map((post, index) => {
          const isLast = index === recentPosts.length - 1;
          return (
            <Reveal key={post.slug} delay={index * 70} distance={16}>
              <Link
                href={`/blog/${post.slug}`}
                className={`group flex flex-col gap-3.5 border-t border-line py-4 text-ink no-underline transition-all duration-200 hover:bg-white/80 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-3 ${
                  isLast ? "border-b" : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-24 shrink-0 sm:w-28">
                    <BlogCoverImage
                      src={post.coverImage}
                      alt={post.coverAlt ?? post.title}
                      title={post.shortTitle}
                      tag={post.tag}
                      aspectClassName="aspect-[16/10]"
                      sizes="112px"
                      className="rounded-[10px]"
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold tracking-wider text-cobalt uppercase">
                      {post.tag}
                    </div>
                    <div className="mt-0.5 text-[18px] font-semibold leading-snug text-ink transition-colors group-hover:text-cobalt sm:text-[21px]">
                      {post.shortTitle}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span className="text-[13px] text-slate">
                    {post.shortDate}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-white text-ink transition-all duration-200 group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white"
                  >
                    <FontAwesomeIcon
                      icon={faArrowRight}
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
