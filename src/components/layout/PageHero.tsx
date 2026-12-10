import type { ReactNode } from "react";
import type { NavRouteId } from "@/data/siteData";
import { Container } from "./Container";
import { Navbar } from "./Navbar";

interface PageHeroProps {
  current: NavRouteId;
  title: ReactNode;
  subtitle?: string;
  subtitleMaxWidth?: string;
  bottomPadding?: "default" | "compact";
  children?: ReactNode;
}

export function PageHero({
  current,
  title,
  subtitle,
  subtitleMaxWidth = "max-w-[580px]",
  bottomPadding = "default",
  children,
}: PageHeroProps) {
  const paddingClass =
    bottomPadding === "compact" ? "pb-9 sm:pb-11" : "pb-10 sm:pb-14";

  return (
    <div className="relative overflow-hidden bg-cobalt text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cobalt-light/60 blur-3xl"
      />
      <Container className={`relative ${paddingClass}`}>
        <Navbar current={current} />
        <header className="pt-2 sm:pt-3">
          <h1 className="animate-hero-enter m-0 text-[clamp(36px,5.4vw,68px)] font-extrabold leading-[0.98] tracking-[-0.04em]">
            {title}
          </h1>
          {subtitle && (
            <p
              style={{ animationDelay: "80ms" }}
              className={`animate-hero-enter mt-3 mb-0 text-[17px] leading-[1.55] text-frost sm:text-[19px] ${subtitleMaxWidth}`}
            >
              {subtitle}
            </p>
          )}
          {children && (
            <div
              style={{ animationDelay: "150ms" }}
              className="animate-hero-enter mt-6"
            >
              {children}
            </div>
          )}
        </header>
      </Container>
    </div>
  );
}
