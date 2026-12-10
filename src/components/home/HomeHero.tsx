import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faFileLines,
} from "@fortawesome/free-solid-svg-icons";
import { SITE_LINKS } from "@/data/siteData";
import { Container } from "@/components/layout/Container";
import { Navbar } from "@/components/layout/Navbar";
import { VoiceWaveform } from "./VoiceWaveform";

interface HomeHeroProps {
  photoSrc?: string;
}

export function HomeHero({ photoSrc }: HomeHeroProps) {
  return (
    <div className="relative overflow-hidden bg-cobalt text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-[360px] w-[360px] rounded-full bg-cobalt-light/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-ink/25 blur-3xl"
      />

      <Container className="relative">
        <Navbar current="home" />

        <header className="flex flex-col items-center gap-8 pb-10 pt-4 sm:pb-12 sm:pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="flex min-w-0 flex-[1.35] flex-col gap-5 sm:gap-6">
            <h1 className="animate-hero-enter m-0 text-[clamp(36px,5.1vw,68px)] font-extrabold leading-[0.98] tracking-[-0.04em]">
              I build AI that picks up the phone.
            </h1>

            <p
              style={{ animationDelay: "80ms" }}
              className="animate-hero-enter m-0 max-w-[490px] text-[17px] leading-[1.5] text-frost sm:text-[19px]"
            >
              I&apos;m Najam Saeed, an agentic AI and voice AI engineer. I have
              founded four startups, and one was acquired.
            </p>

            <div
              style={{ animationDelay: "150ms" }}
              className="animate-hero-enter flex flex-wrap gap-3"
            >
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

            <p
              style={{ animationDelay: "210ms" }}
              className="animate-hero-enter m-0 flex items-center gap-2.5 text-[14px] text-frost sm:text-[15px]"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
                <span
                  aria-hidden="true"
                  className="animate-live-ping absolute inline-flex h-full w-full rounded-full bg-signal-yellow/75"
                />
                <span
                  aria-hidden="true"
                  className="relative inline-flex h-2 w-2 rounded-full bg-signal-yellow"
                />
              </span>
              Open to remote roles from Karachi (UTC+5).
            </p>
          </div>

          <div
            style={{ animationDelay: "120ms" }}
            className="animate-hero-enter flex w-full max-w-[300px] flex-1 flex-col gap-3.5 sm:max-w-[330px] lg:max-w-[345px]"
          >
            <div
              data-picture-slot=""
              className="animate-gentle-float relative flex aspect-[4/4.5] w-full items-center justify-center overflow-hidden rounded-b-[20px] rounded-t-[200px] bg-cobalt-light text-[15px] text-white shadow-[0_20px_50px_rgba(10,16,51,0.28)]"
            >
              {photoSrc ? (
                <Image
                  src={photoSrc}
                  alt="Najam Saeed portrait"
                  fill
                  sizes="(max-width: 1024px) 330px, 345px"
                  priority
                  className="object-cover"
                />
              ) : (
                <span>Najam&apos;s photo</span>
              )}
            </div>
            <VoiceWaveform />
          </div>
        </header>
      </Container>
    </div>
  );
}
