"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMicrophoneLines,
  faPause,
  faPlay,
} from "@fortawesome/free-solid-svg-icons";

const WAVEFORM_BARS = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  height: `${Math.round(
    8 + 30 * Math.abs(Math.sin(index * 0.37) * Math.cos(index * 0.11)),
  )}px`,
  delay: `${(-(index % 16) * 0.1).toFixed(1)}s`,
}));

export function VoiceWaveform() {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="flex flex-col gap-2">
      <div
        aria-hidden="true"
        className="flex h-10 items-center gap-[3px]"
      >
        {WAVEFORM_BARS.map((bar) => (
          <div
            key={bar.id}
            className="animate-voice-wave flex-1 rounded-[4px] bg-signal-yellow transition-opacity duration-300"
            style={{
              height: bar.height,
              animationDelay: bar.delay,
              animationPlayState: playing ? "running" : "paused",
              opacity: playing ? 1 : 0.45,
            }}
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-[12px] text-frost">
        <span className="inline-flex items-center gap-1.5">
          <FontAwesomeIcon
            icon={faMicrophoneLines}
            aria-hidden="true"
            className="h-3 w-3 text-signal-yellow"
          />
          <span>{playing ? "Voice waveform live" : "Waveform paused"}</span>
        </span>
        <button
          type="button"
          onClick={() => setPlaying((prev) => !prev)}
          aria-label={playing ? "Pause voice waveform animation" : "Play voice waveform animation"}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-periwinkle/40 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white/20"
        >
          <FontAwesomeIcon
            icon={playing ? faPause : faPlay}
            aria-hidden="true"
            className="h-2.5 w-2.5"
          />
          <span>{playing ? "Pause" : "Play"}</span>
        </button>
      </div>
    </div>
  );
}
