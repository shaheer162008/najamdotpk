import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { WINS_AND_LOSSES } from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";

export function WinsLossesTimeline() {
  return (
    <section
      id="story"
      aria-labelledby="wins-losses-heading"
      className="pt-14 sm:pt-20"
    >
      <div className="flex flex-col justify-center">
        <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="wins-losses-heading"
            className="m-0 text-[30px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[38px]"
          >
            Wins and losses,
            <br />
            both on record.
          </h2>
          <Link
            href="/ventures"
            className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink underline underline-offset-4 transition-colors hover:text-cobalt"
          >
            <span>Read all venture stories</span>
            <FontAwesomeIcon
              icon={faArrowRight}
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>

        <div>
          {WINS_AND_LOSSES.map((item, index) => {
            const isLast = index === WINS_AND_LOSSES.length - 1;
            const badgeStyle =
              item.outcome === "Acquired"
                ? "bg-signal-yellow/50 text-ink"
                : item.outcome === "Shipped"
                  ? "bg-mist text-cobalt"
                  : "bg-paper text-slate border border-line";

            return (
              <Reveal key={item.year} delay={index * 60} distance={14}>
                <div
                  className={`flex flex-col gap-2 border-t border-line py-4 transition-all duration-200 hover:bg-white/80 hover:px-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${
                    isLast ? "border-b" : ""
                  }`}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="w-20 shrink-0 text-[14px] font-semibold text-cobalt">
                      {item.year}
                    </span>
                    <span className="text-[16px] leading-[1.45] sm:text-[17px]">
                      {item.description}
                    </span>
                  </div>
                  <span
                    className={`self-start rounded-full px-2.5 py-0.5 text-[12px] font-semibold sm:self-center ${badgeStyle}`}
                  >
                    {item.outcome}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
