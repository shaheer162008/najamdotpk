"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faCalendarCheck,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { NAV_ITEMS, SITE_LINKS, type NavRouteId } from "@/data/siteData";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  current?: NavRouteId;
}

export function Navbar({ current = "home" }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Reserves exact navbar height inside the cobalt hero so content never shifts */}
      <div aria-hidden="true" className="h-[80px] sm:h-[84px]" />

      <div className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <div className="mx-auto w-full max-w-[1160px] px-6 py-3.5 sm:py-4">
          <nav
            aria-label="Main"
            className={`pointer-events-auto rounded-[30px] p-1.5 text-ink transition-all duration-300 ${
              scrolled
                ? "bg-white/95 shadow-[0_14px_38px_rgba(10,16,51,0.22)] ring-1 ring-line/80 backdrop-blur-md"
                : "bg-white shadow-[0_10px_28px_rgba(10,16,51,0.16)]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="brand-logo-group flex min-h-11 items-center gap-2.5 px-3 text-[19px] font-extrabold tracking-[-0.02em] text-ink no-underline transition-colors duration-200 hover:text-cobalt"
              >
                <BrandLogo size={32} />
                <span>Najam</span>
              </Link>

              <div className="hidden items-center gap-1 md:flex">
                {NAV_ITEMS.map((item) => {
                  const isCurrent = item.id === current;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`flex min-h-11 items-center rounded-full px-4 text-[15px] text-ink no-underline transition-all duration-200 hover:text-cobalt ${
                        isCurrent
                          ? "bg-mist font-semibold text-cobalt"
                          : "bg-transparent hover:bg-paper"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="hidden md:block">
                <a
                  href={SITE_LINKS.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-2 rounded-full bg-signal-yellow px-5 text-[15px] font-semibold text-ink no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(255,210,63,0.45)] active:translate-y-0 active:scale-[0.98]"
                >
                  <span className="relative flex h-2 w-2 items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="animate-live-ping absolute inline-flex h-full w-full rounded-full bg-ink/40"
                    />
                    <span
                      aria-hidden="true"
                      className="relative inline-flex h-2 w-2 rounded-full bg-ink"
                    />
                  </span>
                  <span>Book a call</span>
                </a>
              </div>

              <div className="flex items-center gap-1.5 md:hidden">
                <a
                  href={SITE_LINKS.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden min-h-11 items-center gap-2 rounded-full bg-signal-yellow px-4 text-[14px] font-semibold text-ink no-underline transition-transform active:scale-[0.98] sm:flex"
                >
                  <FontAwesomeIcon
                    icon={faCalendarCheck}
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                  />
                  <span>Book a call</span>
                </a>
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-nav-menu"
                  aria-label={
                    menuOpen ? "Close navigation menu" : "Open navigation menu"
                  }
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-ink transition-all duration-200 hover:bg-mist active:scale-95"
                >
                  <FontAwesomeIcon
                    icon={menuOpen ? faXmark : faBars}
                    aria-hidden="true"
                    className="h-5 w-5"
                  />
                </button>
              </div>
            </div>

            {menuOpen && (
              <div
                id="mobile-nav-menu"
                className="animate-menu-drop mt-2 flex flex-col gap-1 border-t border-line px-2 pb-2 pt-3 md:hidden"
              >
                {NAV_ITEMS.map((item) => {
                  const isCurrent = item.id === current;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-11 items-center rounded-2xl px-4 text-[16px] text-ink no-underline transition-colors duration-200 hover:text-cobalt ${
                        isCurrent
                          ? "bg-mist font-semibold text-cobalt"
                          : "bg-transparent hover:bg-paper"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <a
                  href={SITE_LINKS.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 flex min-h-11 items-center justify-center gap-2 rounded-full bg-signal-yellow px-5 text-[15px] font-semibold text-ink no-underline transition-transform active:scale-[0.98] sm:hidden"
                >
                  <FontAwesomeIcon
                    icon={faCalendarCheck}
                    aria-hidden="true"
                    className="h-4 w-4"
                  />
                  <span>Book a call</span>
                </a>
              </div>
            )}
          </nav>
        </div>
      </div>
    </>
  );
}
