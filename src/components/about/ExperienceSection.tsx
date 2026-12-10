import { EXPERIENCE_ITEMS } from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";

export function ExperienceSection() {
  return (
    <section aria-labelledby="experience-heading">
      <Reveal>
        <h2
          id="experience-heading"
          className="m-0 mb-5 text-[30px] font-extrabold tracking-[-0.03em] sm:text-[38px]"
        >
          Experience
        </h2>
      </Reveal>

      <div>
        {EXPERIENCE_ITEMS.map((item, index) => {
          const isLast = index === EXPERIENCE_ITEMS.length - 1;
          return (
            <Reveal
              key={`${item.period}-${item.role}`}
              delay={index * 50}
              distance={14}
            >
              <div
                className={`flex flex-col gap-1.5 border-t border-line py-5 transition-all duration-200 hover:bg-white/80 hover:px-3 sm:flex-row sm:gap-8 ${
                  isLast ? "border-b" : ""
                }`}
              >
                <div className="w-36 shrink-0 text-[14px] font-semibold text-cobalt sm:text-[15px]">
                  {item.period}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="m-0 text-[19px] font-semibold leading-snug text-ink sm:text-[21px]">
                    {item.role}
                  </h3>
                  <div className="mt-0.5 mb-2 text-[14px] font-semibold text-slate">
                    {item.company}
                  </div>
                  <p className="m-0 text-[15px] leading-[1.6] text-ink-muted sm:text-[16px]">
                    {item.summary}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
