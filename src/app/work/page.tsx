import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { ChatifyBanner } from "@/components/work/ChatifyBanner";
import { ConceptsCta } from "@/components/work/ConceptsCta";
import { FeaturedCaseStudies } from "@/components/work/FeaturedCaseStudies";
import { ProjectCardsGrid } from "@/components/work/ProjectCardsGrid";

export const metadata: Metadata = {
  title: "Work by Najam Saeed",
  description:
    "Voice platforms, healthcare software, messaging and AI products shipped by Najam Saeed.",
};

export default function WorkPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <PageHero
        current="work"
        title="Work that shipped."
        subtitle="Voice platforms, healthcare software, messaging and AI products."
        subtitleMaxWidth="max-w-[540px]"
      />

      <main className="flex-1">
        <Container className="flex flex-col gap-12 py-10 sm:gap-16 sm:py-14">
          <FeaturedCaseStudies />
          <ChatifyBanner />
          <ProjectCardsGrid />
          <ConceptsCta />
        </Container>
      </main>

      <Footer />
    </div>
  );
}
