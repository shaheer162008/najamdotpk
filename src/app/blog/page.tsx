import type { Metadata } from "next";
import { BlogPostsList } from "@/components/blog/BlogPostsList";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Blog by Najam Saeed",
  description:
    "Field notes and model reviews from shipping agentic AI and voice AI products.",
};

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <PageHero
        current="blog"
        title="Field notes."
        bottomPadding="compact"
      />

      <main className="flex-1">
        <BlogPostsList />
      </main>

      <Footer />
    </div>
  );
}
