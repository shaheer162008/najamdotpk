import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { HomeHero } from "@/components/home/HomeHero";
import { InterviewSection } from "@/components/home/InterviewSection";
import { MetricsStrip } from "@/components/home/MetricsStrip";
import { SelectedWork } from "@/components/home/SelectedWork";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { WinsLossesTimeline } from "@/components/home/WinsLossesTimeline";
import { WritingPreview } from "@/components/home/WritingPreview";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <HomeHero />

      <main className="flex-1">
        <Container>
          <InterviewSection />
          <MetricsStrip />
          <SelectedWork />
          <WinsLossesTimeline />
          <TestimonialsSection />
          <WritingPreview />
        </Container>
      </main>

      <Footer />
    </div>
  );
}
