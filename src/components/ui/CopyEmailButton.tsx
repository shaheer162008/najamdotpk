"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import { SITE_LINKS } from "@/data/siteData";

interface CopyEmailButtonProps {
  variant?: "dark" | "light";
  className?: string;
}

export function CopyEmailButton({
  variant = "light",
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = SITE_LINKS.emailHref;
    }
  }

  const styles =
    variant === "dark"
      ? "border-footer-line bg-white/5 text-periwinkle hover:border-signal-yellow/60 hover:text-white"
      : "border-line bg-white text-slate hover:border-cobalt/50 hover:text-cobalt";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={
        copied ? "Email copied to clipboard" : `Copy ${SITE_LINKS.email}`
      }
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] font-medium transition-all duration-200 active:scale-95 ${styles} ${className}`}
    >
      <FontAwesomeIcon
        icon={copied ? faCheck : faCopy}
        aria-hidden="true"
        className={`h-3 w-3 ${copied ? "text-signal-yellow" : ""}`}
      />
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
