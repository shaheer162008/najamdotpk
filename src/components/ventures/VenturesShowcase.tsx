import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { VENTURES } from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";

export function VenturesShowcase() {
  const spotlightVenture = VENTURES.find((v) => v.spotlight);
  const otherVentures = VENTURES.filter((v) => !v.spotlight);

  return (
    <div className="flex flex-col gap-10 sm:gap-12">
      {spotlightVenture && (
        <Reveal distance={22}>
          <article className="group overflow-hidden rounded-[26px] bg-signal-yellow text-ink shadow-[0_14px_38px_rgba(255,210,63,0.28)]">
            <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-8">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-ink/10 lg:col-span-5">
                <Image
                  src={spotlightVenture.imageSrc}
                  alt={spotlightVenture.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  priority
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-col gap-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
                  <span className="rounded-full bg-ink px-3 py-1 text-signal-yellow">
                    Acquired · Exit
                  </span>
                  <span className="rounded-full bg-ink/10 px-3 py-1 text-ink">
                    {spotlightVenture.period}
                  </span>
                  <span className="text-ink/80">{spotlightVenture.role}</span>
                </div>

                <div>
                  <h2 className="m-0 text-[34px] font-extrabold leading-none tracking-[-0.035em] sm:text-[44px]">
                    {spotlightVenture.name}
                  </h2>
                  <p className="mt-1.5 mb-0 text-[16px] font-semibold text-ink/80">
                    {spotlightVenture.tagline}
                  </p>
                </div>

                <p className="m-0 text-[15px] leading-[1.65] text-ink sm:text-[16px]">
                  {spotlightVenture.story}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-4">
                  {spotlightVenture.metric && (
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-[36px] font-extrabold leading-none tracking-[-0.04em]">
                        {spotlightVenture.metric.value}
                      </span>
                      <span className="text-[14px] text-ink/85">
                        {spotlightVenture.metric.label}
                      </span>
                    </div>
                  )}

                  {spotlightVenture.url && (
                    <a
                      href={spotlightVenture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-white no-underline transition-all duration-200 hover:-translate-y-0.5 hover:bg-cobalt"
                    >
                      <span>{spotlightVenture.urlLabel ?? "Visit site"}</span>
                      <FontAwesomeIcon
                        icon={faArrowUpRightFromSquare}
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                      />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {otherVentures.map((venture, index) => (
          <Reveal
            key={venture.name}
            delay={index * 75}
            distance={20}
            className="h-full"
          >
            <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/35 hover:shadow-[0_18px_40px_rgba(10,16,51,0.08)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
                <Image
                  src={venture.imageSrc}
                  alt={venture.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-semibold">
                  <span className="rounded-full bg-mist px-2.5 py-0.5 text-cobalt">
                    {venture.period}
                  </span>
                  <span className="rounded-full border border-line bg-paper px-2.5 py-0.5 text-slate">
                    {venture.outcome}
                  </span>
                </div>

                <div>
                  <h2 className="m-0 text-[24px] font-extrabold tracking-[-0.025em] text-ink">
                    {venture.name}
                  </h2>
                  <p className="mt-1 mb-0 text-[14px] font-semibold text-cobalt">
                    {venture.tagline}
                  </p>
                </div>

                <p className="m-0 flex-1 text-[14px] leading-[1.65] text-ink-muted sm:text-[15px]">
                  {venture.story}
                </p>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {venture.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] font-medium text-slate"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {venture.url && (
                    <a
                      href={venture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-cobalt no-underline hover:underline"
                    >
                      <span>{venture.urlLabel ?? "Site"}</span>
                      <FontAwesomeIcon
                        icon={faArrowUpRightFromSquare}
                        aria-hidden="true"
                        className="h-3 w-3"
                      />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
