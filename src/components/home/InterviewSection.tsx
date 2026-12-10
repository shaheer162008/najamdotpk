"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { INTERVIEW_QA } from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";

export function InterviewSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeItem = INTERVIEW_QA[selectedIndex];

  return (
    <Reveal distance={22} duration={600}>
      <section
        aria-labelledby="interview-heading"
        className="mt-8 overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_10px_30px_rgba(10,16,51,0.04)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(10,16,51,0.08)] sm:mt-10 lg:flex"
      >
        <div className="flex flex-1 flex-col gap-2.5 border-b border-line p-5 sm:p-6 lg:min-w-[320px] lg:border-b-0 lg:border-r">
          <h2
            id="interview-heading"
            className="m-0 mb-2 text-[24px] font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[26px]"
          >
            Interview me.
            <br />
            Right now.
          </h2>

          {INTERVIEW_QA.map((item, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={item.question}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-pressed={isSelected}
                className={`min-h-[46px] cursor-pointer rounded-[12px] border px-4 py-2.5 text-left text-[15px] text-ink transition-all duration-200 active:scale-[0.99] ${
                  isSelected
                    ? "border-cobalt bg-mist font-semibold shadow-[0_4px_12px_rgba(27,44,193,0.12)]"
                    : "border-line-strong bg-transparent hover:translate-x-0.5 hover:border-cobalt/50 hover:bg-paper"
                }`}
              >
                {item.question}
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="flex flex-[2] flex-col justify-between gap-6 p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-[13px] text-slate">
            <span
              aria-hidden="true"
              className="flex h-3.5 items-center gap-[2px]"
            >
              <span
                className="animate-voice-wave h-2.5 w-[2.5px] rounded-full bg-cobalt"
                style={{ animationDelay: "0s" }}
              />
              <span
                className="animate-voice-wave h-3.5 w-[2.5px] rounded-full bg-signal-yellow"
                style={{ animationDelay: "-0.3s" }}
              />
              <span
                className="animate-voice-wave h-2 w-[2.5px] rounded-full bg-cobalt"
                style={{ animationDelay: "-0.6s" }}
              />
            </span>
            <span>Najam answers</span>
          </div>

          <p
            key={selectedIndex}
            className="animate-answer-swap m-0 text-[clamp(20px,2.4vw,30px)] leading-[1.35] tracking-[-0.015em] text-ink"
          >
            {activeItem.answer}
          </p>

          <div
            key={`proof-${selectedIndex}`}
            style={{ animationDelay: "70ms" }}
            className="animate-answer-swap inline-flex items-center gap-2 self-start rounded-full bg-paper px-3.5 py-1.5 text-[13px] font-medium text-cobalt"
          >
            <FontAwesomeIcon
              icon={faCircleCheck}
              aria-hidden="true"
              className="h-3.5 w-3.5 text-cobalt"
            />
            <span>Proof: {activeItem.proof}</span>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
