import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faPhoneVolume,
} from "@fortawesome/free-solid-svg-icons";
import { ALSO_SHIPPED } from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";

export function SelectedWork() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="flex flex-col gap-5 pt-14 sm:pt-20"
    >
      <Reveal>
        <h2
          id="selected-work-heading"
          className="m-0 mb-1 text-[clamp(30px,4.2vw,48px)] font-extrabold leading-none tracking-[-0.035em]"
        >
          Selected work
        </h2>
      </Reveal>

      <Reveal delay={50} distance={22}>
        <article className="group relative flex flex-wrap items-end gap-6 overflow-hidden rounded-[24px] bg-cobalt p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(27,44,193,0.28)] sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cobalt-light/60 blur-3xl transition-transform duration-500 group-hover:scale-125"
          />

          <div className="relative flex min-w-0 flex-[2_1_360px] flex-col gap-3">
            <div className="inline-flex items-center gap-2 text-[13px] text-frost">
              <FontAwesomeIcon
                icon={faPhoneVolume}
                aria-hidden="true"
                className="h-3.5 w-3.5 text-signal-yellow"
              />
              <span>Voice AI platform, 2025–2026</span>
            </div>
            <h3 className="m-0 text-[clamp(32px,4.5vw,56px)] font-extrabold leading-none tracking-[-0.04em]">
              TalkifAI
            </h3>
            <p className="m-0 max-w-[500px] text-[16px] leading-[1.55] sm:text-[18px]">
              End-to-end voice agents, used by SIEHS and HealthCloud. Closed in
              2026.
            </p>
          </div>

          <div className="relative flex-[1_1_220px] text-[14px] leading-[2.2] text-frost sm:text-[15px]">
            <div>90+ languages</div>
            <div>20 concurrent calls provisioned</div>
            <div>99.9% reported uptime</div>
          </div>
        </article>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Reveal delay={90} distance={20} className="h-full">
          <article className="flex h-full flex-col gap-3 rounded-[24px] bg-signal-yellow p-6 text-ink transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_42px_rgba(255,210,63,0.32)] sm:p-7">
            <div className="text-[13px]">Healthcare software, 2015–2019</div>
            <h3 className="m-0 text-[28px] font-extrabold leading-tight tracking-[-0.03em] sm:text-[34px]">
              LabCloud
            </h3>
            <p className="m-0 text-[16px] leading-[1.55] sm:text-[17px]">
              Lab management and patient reporting. Adopted by 30+ labs, then
              acquired.
            </p>
          </article>
        </Reveal>

        <Reveal delay={150} distance={20} className="h-full">
          <article className="flex h-full flex-col gap-3 rounded-[24px] border border-line bg-white p-6 text-ink transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/35 hover:shadow-[0_20px_42px_rgba(10,16,51,0.08)] sm:p-7">
            <div className="text-[13px] text-slate">
              AI screening with Next.js and FastAPI
            </div>
            <h3 className="m-0 text-[28px] font-extrabold leading-tight tracking-[-0.03em] sm:text-[34px]">
              ZeroHR
            </h3>
            <p className="m-0 text-[16px] leading-[1.55] text-ink-muted sm:text-[17px]">
              Auditable candidate screening: humans approve the criteria, every
              score shows its evidence.
            </p>
          </article>
        </Reveal>
      </div>

      <Reveal delay={100} distance={12}>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 py-2 text-[14px] text-slate">
          <span>also:</span>
          {ALSO_SHIPPED.map((project) => (
            <span key={project}>{project}</span>
          ))}
          <Link
            href="/work"
            className="group inline-flex items-center gap-1.5 font-semibold text-ink underline underline-offset-4 transition-colors hover:text-cobalt"
          >
            <span>See all work</span>
            <FontAwesomeIcon
              icon={faArrowRight}
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
