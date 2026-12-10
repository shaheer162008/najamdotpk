import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faEnvelope,
  faFileLines,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedinIn,
  faWhatsapp,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { NAV_ITEMS, SITE_LINKS } from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="mt-auto overflow-hidden bg-ink text-white">
      <Container className="flex flex-col gap-10 pb-8 pt-14 sm:gap-12 sm:pt-16">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="m-0 text-[clamp(38px,5.6vw,76px)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            Your next
            <br />
            engineer?
          </h2>
          <a
            href={SITE_LINKS.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-signal-yellow px-7 py-3.5 text-[16px] font-semibold text-ink no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(255,210,63,0.35)] active:translate-y-0 active:scale-[0.98] sm:px-8 sm:py-4 sm:text-[17px]"
          >
            <FontAwesomeIcon
              icon={faCalendarCheck}
              aria-hidden="true"
              className="h-4 w-4"
            />
            <span>Book a call</span>
          </a>
        </Reveal>

        <Reveal delay={80}>
          <div className="grid grid-cols-1 gap-8 border-t border-footer-line pt-8 text-[15px] sm:grid-cols-3 sm:text-[16px]">
            <div className="flex flex-col items-start">
              <h3 className="m-0 mb-2 text-[14px] font-normal text-periwinkle">
                Pages
              </h3>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="py-1.5 text-white no-underline transition-all duration-200 hover:translate-x-1 hover:text-signal-yellow"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/certifications"
                className="py-1.5 text-white no-underline transition-all duration-200 hover:translate-x-1 hover:text-signal-yellow"
              >
                Certifications
              </Link>
            </div>

            <div className="flex flex-col items-start">
              <h3 className="m-0 mb-2 text-[14px] font-normal text-periwinkle">
                Elsewhere
              </h3>
              <a
                href={SITE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 py-1.5 text-white no-underline transition-all duration-200 hover:translate-x-1 hover:text-signal-yellow"
              >
                <FontAwesomeIcon
                  icon={faGithub}
                  aria-hidden="true"
                  className="h-4 w-4 text-periwinkle"
                />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 py-1.5 text-white no-underline transition-all duration-200 hover:translate-x-1 hover:text-signal-yellow"
              >
                <FontAwesomeIcon
                  icon={faLinkedinIn}
                  aria-hidden="true"
                  className="h-4 w-4 text-periwinkle"
                />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 py-1.5 text-white no-underline transition-all duration-200 hover:translate-x-1 hover:text-signal-yellow"
              >
                <FontAwesomeIcon
                  icon={faXTwitter}
                  aria-hidden="true"
                  className="h-4 w-4 text-periwinkle"
                />
                <span>X</span>
              </a>
              <a
                href={SITE_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 py-1.5 text-white no-underline transition-all duration-200 hover:translate-x-1 hover:text-signal-yellow"
              >
                <FontAwesomeIcon
                  icon={faWhatsapp}
                  aria-hidden="true"
                  className="h-4 w-4 text-periwinkle"
                />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="flex flex-col items-start">
              <h3 className="m-0 mb-2 text-[14px] font-normal text-periwinkle">
                Direct
              </h3>
              <div className="flex flex-wrap items-center gap-2 py-1.5">
                <a
                  href={SITE_LINKS.emailHref}
                  className="inline-flex items-center gap-2 text-white no-underline transition-colors hover:text-signal-yellow"
                >
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    aria-hidden="true"
                    className="h-4 w-4 text-periwinkle"
                  />
                  <span>{SITE_LINKS.email}</span>
                </a>
                <CopyEmailButton variant="dark" />
              </div>
              <a
                href={SITE_LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 py-1.5 text-white no-underline transition-all duration-200 hover:translate-x-1 hover:text-signal-yellow"
              >
                <FontAwesomeIcon
                  icon={faFileLines}
                  aria-hidden="true"
                  className="h-4 w-4 text-periwinkle"
                />
                <span>Résumé (PDF)</span>
              </a>
              <span className="inline-flex items-center gap-2.5 py-1.5 text-periwinkle">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  aria-hidden="true"
                  className="h-4 w-4"
                />
                <span>Karachi, UTC+5</span>
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} distance={28} duration={750}>
          <div
            aria-hidden="true"
            className="select-none whitespace-nowrap text-[clamp(42px,12.5vw,160px)] font-extrabold leading-[0.88] tracking-[-0.05em] text-cobalt-light"
          >
            Najam Saeed
          </div>
        </Reveal>

        <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-periwinkle">
          <span>© 2026 Najam Saeed</span>
          <Link
            href="/design"
            className="text-periwinkle no-underline transition-colors hover:text-signal-yellow"
          >
            Design guide
          </Link>
        </div>
      </Container>
    </footer>
  );
}
