import type { Metadata } from "next";
import { AllCertificationsList } from "@/components/certifications/AllCertificationsList";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "All 21 verified AI, cloud, software engineering, and front-end certifications earned by Najam Saeed.",
};

export default function CertificationsPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <PageHero
        current="certifications"
        title="Certifications."
        subtitle="21 verified credentials across AI, cloud engineering, React, Python, and full-stack software development — with local PDFs and issuer verification links."
      />

      <main className="flex-1">
        <Container className="py-10 sm:py-14">
          <AllCertificationsList />
        </Container>
      </main>

      <Footer />
    </div>
  );
}
