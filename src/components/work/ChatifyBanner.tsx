import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { Reveal } from "@/components/motion/Reveal";

export function ChatifyBanner() {
  return (
    <Reveal distance={22}>
      <article className="flex flex-wrap items-end justify-between gap-6 rounded-[24px] bg-signal-yellow p-6 text-ink transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_rgba(255,210,63,0.35)] sm:p-8">
        <div className="min-w-0 flex-[1_1_340px]">
          <h2 className="m-0 mb-3 text-[32px] font-extrabold leading-[1.05] tracking-[-0.035em] sm:text-[42px]">
            Chatify
          </h2>
          <p className="m-0 text-[16px] leading-[1.6] sm:text-[18px]">
            A WhatsApp messaging platform with built-in AI. Acquired by
            HealthCloud in 2024.
          </p>
        </div>

        <div>
          <div className="text-[clamp(36px,5.2vw,64px)] font-extrabold leading-none tracking-[-0.04em]">
            <AnimatedCounter
              target={100000}
              suffix="+"
              formatCommas
              duration={1200}
            />
          </div>
          <div className="mt-1.5 text-[15px]">messages a year in production</div>
        </div>
      </article>
    </Reveal>
  );
}
