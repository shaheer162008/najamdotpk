import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpRightFromSquare,
  faAward,
  faFileLines,
} from "@fortawesome/free-solid-svg-icons";
import {
  COURSE_CERTIFICATIONS,
  HEADLINE_CERTIFICATIONS,
  type CertificationItem,
} from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";

function CertRow({
  cert,
  isLast,
}: {
  cert: CertificationItem;
  isLast: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-3 border-t border-line py-4 transition-colors duration-200 hover:bg-white/80 sm:flex-row sm:items-center sm:justify-between sm:px-3 ${
        isLast ? "border-b" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <FontAwesomeIcon
          icon={faAward}
          aria-hidden="true"
          className="mt-1 h-4 w-4 shrink-0 text-cobalt"
        />
        <div>
          <div className="text-[16px] font-semibold text-ink">{cert.title}</div>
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
  );
}

export function AllCertificationsList() {
  return (
    <div className="flex flex-col gap-12 sm:gap-14">
      <section aria-labelledby="headline-certs-heading">
        <Reveal>
          <h2
            id="headline-certs-heading"
            className="m-0 mb-5 text-[28px] font-extrabold tracking-[-0.03em] sm:text-[34px]"
          >
            Headline credentials ({HEADLINE_CERTIFICATIONS.length})
          </h2>
        </Reveal>

        <div>
          {HEADLINE_CERTIFICATIONS.map((cert, index) => (
            <Reveal key={cert.title} delay={index * 45} distance={12}>
              <CertRow
                cert={cert}
                isLast={index === HEADLINE_CERTIFICATIONS.length - 1}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="course-certs-heading">
        <Reveal>
          <h2
            id="course-certs-heading"
            className="m-0 mb-5 text-[28px] font-extrabold tracking-[-0.03em] sm:text-[34px]"
          >
            Course certificates ({COURSE_CERTIFICATIONS.length})
          </h2>
        </Reveal>

        <div>
          {COURSE_CERTIFICATIONS.map((cert, index) => (
            <Reveal key={cert.title} delay={(index % 6) * 35} distance={10}>
              <CertRow
                cert={cert}
                isLast={index === COURSE_CERTIFICATIONS.length - 1}
              />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
