import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faArrowUpRightFromSquare,
  faBolt,
  faCircleCheck,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/siteData";
import { BlogCoverImage } from "@/components/blog/BlogCoverImage";
import { SharePostButton } from "@/components/blog/SharePostButton";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Reveal } from "@/components/motion/Reveal";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Article not found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

async function BlogArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const nextPost = BLOG_POSTS[(currentIndex + 1) % BLOG_POSTS.length];

  return (
    <>
      <div className="relative overflow-hidden bg-cobalt text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cobalt-light/60 blur-3xl"
        />
        <Container className="relative pb-10 sm:pb-12">
          <Navbar current="blog" />

          <div className="pt-2">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-frost no-underline transition-colors hover:text-signal-yellow"
            >
              <FontAwesomeIcon
                icon={faArrowLeft}
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
              />
              <span>Back to field notes</span>
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-[13px] text-frost">
              <span className="inline-flex items-center rounded-full bg-signal-yellow px-3 py-1 text-[12px] font-semibold text-ink">
                {post.tag}
              </span>
              <span>{post.date}</span>
              <span className="inline-flex items-center gap-1.5">
                <FontAwesomeIcon
                  icon={faClock}
                  aria-hidden="true"
                  className="h-3 w-3"
                />
                <span>{post.readTime}</span>
              </span>
            </div>

            <h1 className="animate-hero-enter mt-4 mb-0 max-w-[820px] text-[clamp(30px,4.5vw,52px)] font-extrabold leading-[1.05] tracking-[-0.035em]">
              {post.title}
            </h1>

            <p className="animate-hero-enter mt-4 mb-0 max-w-[660px] text-[17px] leading-[1.55] text-frost sm:text-[19px]">
              {post.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <SharePostButton />
              <a
                href={post.externalHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-periwinkle/50 px-4 py-2 text-[13px] font-semibold text-white no-underline transition-colors hover:bg-white/10"
              >
                <span>Original on najam.pk</span>
                <FontAwesomeIcon
                  icon={faArrowUpRightFromSquare}
                  aria-hidden="true"
                  className="h-3 w-3"
                />
              </a>
            </div>
          </div>
        </Container>
      </div>

      <main className="flex-1">
        <Container className="py-10 sm:py-14">
          <article className="mx-auto max-w-[820px]">
            <Reveal distance={20}>
              <BlogCoverImage
                src={post.coverImage}
                alt={post.coverAlt ?? post.title}
                title={post.title}
                tag={post.tag}
                aspectClassName="aspect-[16/9]"
                sizes="(max-width: 820px) 100vw, 820px"
                priority
                className="rounded-[24px] shadow-[0_18px_48px_rgba(10,16,51,0.1)]"
              />
            </Reveal>

            <Reveal delay={80} distance={18}>
              <aside className="mt-8 rounded-[22px] border border-cobalt/20 bg-mist/60 p-6 sm:p-7">
                <div className="mb-3 flex items-center gap-2 text-[14px] font-bold tracking-wide text-cobalt uppercase">
                  <FontAwesomeIcon
                    icon={faBolt}
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                  />
                  <span>Key takeaways</span>
                </div>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {post.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[15px] leading-[1.6] text-ink sm:text-[16px]"
                    >
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0 text-cobalt"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </Reveal>

            <div className="mt-10 flex flex-col gap-9">
              {post.sections.map((section, index) => (
                <Reveal key={section.heading} delay={index * 70} distance={16}>
                  <section>
                    <h2 className="m-0 mb-3 text-[24px] font-extrabold tracking-[-0.025em] text-ink sm:text-[28px]">
                      {section.heading}
                    </h2>
                    <div className="flex flex-col gap-4">
                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="m-0 text-[17px] leading-[1.75] text-ink-muted sm:text-[18px]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {section.bullets && (
                      <ol className="mt-4 mb-0 flex flex-col gap-2.5 pl-5 text-[16px] leading-[1.65] text-ink sm:text-[17px]">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ol>
                    )}

                    {section.table && (
                      <div className="mt-5 overflow-x-auto rounded-[16px] border border-line bg-white">
                        <table className="w-full border-collapse text-left text-[15px]">
                          <thead>
                            <tr className="border-b border-line bg-paper text-ink">
                              {section.table.headers.map((header) => (
                                <th
                                  key={header}
                                  className="px-4 py-3 font-semibold"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.table.rows.map((row) => (
                              <tr
                                key={row[0]}
                                className="border-b border-line last:border-b-0"
                              >
                                {row.map((cell, cellIndex) => (
                                  <td
                                    key={`${row[0]}-${cellIndex}`}
                                    className={`px-4 py-3 ${
                                      cellIndex === 0
                                        ? "font-semibold text-ink"
                                        : "text-ink-muted"
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>
                </Reveal>
              ))}
            </div>

            {nextPost && (
              <Reveal delay={100} distance={18}>
                <div className="mt-14 border-t border-line pt-8">
                  <div className="mb-3 text-[13px] font-semibold tracking-wider text-slate uppercase">
                    Next field note
                  </div>
                  <Link
                    href={`/blog/${nextPost.slug}`}
                    className="group flex flex-col items-start justify-between gap-4 rounded-[22px] border border-line bg-white p-5 text-ink no-underline transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/40 hover:shadow-[0_16px_36px_rgba(10,16,51,0.08)] sm:flex-row sm:items-center sm:p-6"
                  >
                    <div>
                      <div className="text-[12px] font-semibold text-cobalt uppercase">
                        {nextPost.tag} · {nextPost.date}
                      </div>
                      <div className="mt-1 text-[20px] font-bold leading-snug text-ink transition-colors group-hover:text-cobalt sm:text-[22px]">
                        {nextPost.title}
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mist text-cobalt transition-all duration-200 group-hover:bg-cobalt group-hover:text-white"
                    >
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </div>
              </Reveal>
            )}
          </article>
        </Container>
      </main>
    </>
  );
}

function ArticleFallback() {
  return (
    <div className="bg-cobalt text-white">
      <Container className="pb-12">
        <Navbar current="blog" />
        <div className="mt-6 h-10 w-2/3 animate-pulse rounded-xl bg-white/20" />
      </Container>
    </div>
  );
}

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <Suspense fallback={<ArticleFallback />}>
        <BlogArticleContent params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
