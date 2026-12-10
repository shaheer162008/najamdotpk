import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faAward,
  faFileLines,
} from "@fortawesome/free-solid-svg-icons";
import {
  COURSE_CERTIFICATIONS,
  HEADLINE_CERTIFICATIONS,
} from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";

export function CertificationsSection() {
  const totalCount =
    HEADLINE_CERTIFICATIONS.length + COURSE_CERTIFICATIONS.length;

  return (
    <section aria-labelledby="certifications-heading">
      <Reveal>
        <h2
          id="certifications-heading"
          className="m-0 mb-5 text-[30px] font-extrabold tracking-[-0.03em] sm:text-[38px]"
        >
          Certifications
        </h2>
      </Reveal>

      <div className="flex flex-col text-[16px]">
        {HEADLINE_CERTIFICATIONS.map((cert, index) => {
          const isLast = index === HEADLINE_CERTIFICATIONS.length - 1;
          const borderClass = `border-t border-line py-4 ${
            isLast ? "border-b" : ""
          }`;

          return (
            <Reveal key={cert.title} delay={index * 50} distance={12}>
              <div
                className={`${borderClass} flex flex-col gap-3 transition-colors duration-200 hover:bg-white/80 sm:flex-row sm:items-center sm:justify-between sm:px-3`}
              >
                <div className="flex items-start gap-3">
                  <FontAwesomeIcon
                    icon={faAward}
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-cobalt"
                  />
                  <div>
                    <div className="font-semibold text-ink">{cert.title}</div>
                    <div className="text-[13px] text-slate">
                      {cert.issuer} · {cert.date}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pl-7 sm:pl-0">
                  {cert.pdf && (
                    <a
                      href={cert.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[12px] font-semibold text-ink no-underline transition-colors hover:border-cobalt hover:text-cobalt"
                    >
                      <FontAwesomeIcon
                        icon={faFileLines}
                        aria-hidden="true"
                        className="h-3 w-3 text-cobalt"
                      />
                      <span>PDF</span>
                    </a>
                  )}
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-[12px] font-semibold text-cobalt no-underline transition-colors hover:bg-cobalt hover:text-white"
                    >
                      <span>Verify</span>
                      <FontAwesomeIcon
                        icon={faArrowUpRightFromSquare}
                        aria-hidden="true"
                        className="h-3 w-3"
                      />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}

        <Reveal delay={240} distance={12}>
          <Link
            href="/certifications"
            className="group inline-flex items-center gap-2 py-4 font-semibold text-ink underline underline-offset-4 transition-colors hover:text-cobalt"
          >
            <span>See all {totalCount} certificates</span>
            <FontAwesomeIcon
              icon={faArrowRight}
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
