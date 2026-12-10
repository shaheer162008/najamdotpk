import type { Metadata } from "next";
import { ButtonShowcase } from "@/components/design/ButtonShowcase";
import { ColorPaletteGrid } from "@/components/design/ColorPaletteGrid";
import { LogoFaviconShowcase } from "@/components/design/LogoFaviconShowcase";
import { ShapeAndSpace } from "@/components/design/ShapeAndSpace";
import { TypographySpecimen } from "@/components/design/TypographySpecimen";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Design guide",
  description: "Colours, type, buttons, logo and favicon used across najam.pk.",
};

export default function DesignGuidePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-paper text-ink">
      <div className="bg-cobalt text-white">
        <Container className="pb-14">
          <Navbar current="design" />
          <header className="pt-2">
            <h1 className="m-0 mb-3 text-[clamp(44px,7vw,72px)] font-extrabold leading-[0.98] tracking-[-0.04em]">
              Design guide
            </h1>
            <p className="m-0 text-[19px] text-frost sm:text-[20px]">
              Colours, type and parts used across najam.pk.
            </p>
          </header>
        </Container>
      </div>

      <main className="flex-1">
        <Container className="flex flex-col gap-16 py-14 sm:gap-20 sm:py-[72px]">
          <ColorPaletteGrid />
          <TypographySpecimen />
          <ButtonShowcase />
          <ShapeAndSpace />
          <LogoFaviconShowcase />
        </Container>
      </main>

      <Footer />
    </div>
  );
}
