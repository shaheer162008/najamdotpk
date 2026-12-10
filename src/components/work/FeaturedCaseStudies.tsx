import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { FEATURED_CASE_STUDIES } from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";

export function FeaturedCaseStudies() {
  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      {FEATURED_CASE_STUDIES.map((study, index) => (
        <Reveal key={study.name} delay={index * 70} distance={22}>
          <article
            className={`group flex flex-col items-center gap-7 md:flex-row md:gap-10 ${
              study.imageFirst ? "" : "flex-col-reverse md:flex-row"
            }`}
          >
            {study.imageFirst && (
              <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden rounded-[22px] border border-line bg-mist transition-all duration-300 group-hover:shadow-[0_18px_40px_rgba(27,44,193,0.14)]">
                <Image
                  src={study.imageSrc}
                  alt={study.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 540px"
                  priority={index === 0}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            )}

            <div className="flex w-full flex-1 flex-col gap-3.5">
              <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
                <span className="rounded-full bg-mist px-3 py-1 text-cobalt">
                  {study.tag}
                </span>
                <span className="text-slate">{study.period}</span>
              </div>
              <h2 className="m-0 text-[32px] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-[42px]">
                {study.name}
              </h2>
              <p className="m-0 text-[16px] leading-[1.6] text-ink sm:text-[17px]">
                {study.description}
              </p>
              <p className="m-0 text-[16px] font-medium leading-[1.6] text-cobalt sm:text-[17px]">
                {study.highlight}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-1.5">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-white px-2.5 py-1 text-[12px] text-slate"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {study.url && (
                <div className="pt-1">
                  <a
                    href={study.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-cobalt no-underline hover:underline"
                  >
                    <span>{study.urlLabel ?? "Visit project"}</span>
                    <FontAwesomeIcon
                      icon={faArrowUpRightFromSquare}
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                    />
                  </a>
                </div>
              )}
            </div>

            {!study.imageFirst && (
              <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden rounded-[22px] border border-line bg-mist transition-all duration-300 group-hover:shadow-[0_18px_40px_rgba(27,44,193,0.14)]">
                <Image
                  src={study.imageSrc}
                  alt={study.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 540px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            )}
          </article>
        </Reveal>
      ))}
    </div>
  );
}
