import type { Metadata } from "next";
import { CertificationsSection } from "@/components/about/CertificationsSection";
import { ExperienceSection } from "@/components/about/ExperienceSection";
import { TechStackSection } from "@/components/about/TechStackSection";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "About Najam Saeed",
  description:
    "Founder first, engineer always. 10+ years building, 20+ projects shipped, 12+ clients.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <PageHero
        current="about"
        title={
          <>
            Founder first,
            <br />
            engineer always.
          </>
        }
        subtitle="10+ years building, 20+ projects shipped, 12+ clients."
      />

      <main className="flex-1">
        <Container className="flex flex-col gap-12 py-10 sm:gap-16 sm:py-14">
          <ExperienceSection />
          <TechStackSection />
          <CertificationsSection />
        </Container>
      </main>

      <Footer />
    </div>
  );
}
