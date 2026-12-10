"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faShareNodes } from "@fortawesome/free-solid-svg-icons";

export function SharePostButton() {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-periwinkle/50 bg-white/10 px-4 py-2 text-[13px] font-semibold text-white transition-all duration-200 hover:bg-white/20 active:scale-95"
    >
      <FontAwesomeIcon
        icon={copied ? faCheck : faShareNodes}
        aria-hidden="true"
        className={`h-3.5 w-3.5 ${copied ? "text-signal-yellow" : ""}`}
      />
      <span>{copied ? "Link copied" : "Share article"}</span>
    </button>
  );
}
