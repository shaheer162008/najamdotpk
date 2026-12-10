import type { Metadata } from "next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faFileLines,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { ContactFormSection } from "@/components/hire/ContactFormSection";
import { ServicesSection } from "@/components/hire/ServicesSection";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { SITE_LINKS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Hire Najam Saeed",
  description:
    "Open to remote agentic AI and voice AI engineering roles. Full UK and EU overlap, 4+ hours a day with US Eastern.",
};

export default function HirePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <PageHero
        current="hire"
        title="Let's talk."
        subtitle="Open to remote agentic AI and voice AI engineering roles. Full UK and EU overlap, 4+ hours a day with US Eastern."
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={SITE_LINKS.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-signal-yellow px-6 py-3.5 text-[15px] font-semibold text-ink no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(255,210,63,0.4)] active:translate-y-0 active:scale-[0.98]"
          >
            <FontAwesomeIcon
              icon={faCalendarCheck}
              aria-hidden="true"
              className="h-4 w-4"
            />
            <span>Book a call</span>
          </a>
          <a
            href={SITE_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-periwinkle px-6 py-3.5 text-[15px] text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0 active:scale-[0.98]"
          >
            <FontAwesomeIcon
              icon={faWhatsapp}
              aria-hidden="true"
              className="h-4 w-4"
            />
            <span>WhatsApp</span>
          </a>
          <a
            href={SITE_LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-periwinkle px-6 py-3.5 text-[15px] text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0 active:scale-[0.98]"
          >
            <FontAwesomeIcon
              icon={faFileLines}
              aria-hidden="true"
              className="h-4 w-4"
            />
            <span>Read my résumé</span>
          </a>
        </div>
      </PageHero>

      <main className="flex-1">
        <Container className="flex flex-col gap-12 py-10 sm:gap-16 sm:py-14">
          <ServicesSection />
          <ContactFormSection />
        </Container>
      </main>

      <Footer />
    </div>
  );
}
