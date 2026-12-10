import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { VenturesShowcase } from "@/components/ventures/VenturesShowcase";

export const metadata: Metadata = {
  title: "Ventures",
  description:
    "Four startups founded by Najam Saeed — one acquisition and three honest closures, all on record.",
};

export default function VenturesPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <PageHero
        current="ventures"
        title="Ventures."
        subtitle="Four startups founded since 2015 — one acquisition and three honest closures. The outcomes are the point, not just the pitches."
      />

      <main className="flex-1">
        <Container className="py-10 sm:py-14">
          <VenturesShowcase />
        </Container>
      </main>

      <Footer />
    </div>
  );
}
