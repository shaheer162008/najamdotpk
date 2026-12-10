import { KEY_METRICS } from "@/data/siteData";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { Reveal } from "@/components/motion/Reveal";

export function MetricsStrip() {
  return (
    <section
      aria-label="Key metrics"
      className="mt-6 grid grid-cols-2 gap-5 border-b border-line py-6 sm:mt-8 sm:gap-8 sm:py-7 md:grid-cols-4"
    >
      {KEY_METRICS.map((metric, index) => (
        <Reveal key={metric.label} delay={index * 70} distance={14}>
          <div className="transition-transform duration-300 hover:-translate-y-0.5">
            <div className="text-[36px] font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-[48px]">
              <AnimatedCounter
                target={metric.numericValue}
                suffix={metric.suffix}
                duration={850 + index * 130}
              />
            </div>
            <div className="mt-1.5 text-[14px] text-slate sm:text-[15px]">
              {metric.label}
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
