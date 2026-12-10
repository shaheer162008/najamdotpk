import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faMicrophoneLines,
  faRobot,
  faServer,
  faStar,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import {
  FAVORITE_TOOL,
  SKILL_GROUPS,
  type SkillGroup,
} from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";

const ICON_MAP: Record<SkillGroup["icon"], IconDefinition> = {
  bot: faRobot,
  mic: faMicrophoneLines,
  code: faCode,
  server: faServer,
};

export function TechStackSection() {
  return (
    <Reveal distance={22}>
      <section
        aria-labelledby="stack-heading"
        className="rounded-[24px] bg-signal-yellow p-6 text-ink transition-shadow duration-300 hover:shadow-[0_20px_44px_rgba(255,210,63,0.3)] sm:p-8"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2
            id="stack-heading"
            className="m-0 text-[30px] font-extrabold tracking-[-0.03em] sm:text-[38px]"
          >
            What I work with
          </h2>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[12px] font-semibold text-signal-yellow">
            <FontAwesomeIcon
              icon={faStar}
              aria-hidden="true"
              className="h-3 w-3"
            />
            <span>Go-to tool: {FAVORITE_TOOL}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SKILL_GROUPS.map((group, index) => (
            <Reveal key={group.title} delay={index * 65} distance={14}>
              <div className="h-full rounded-[18px] bg-ink/[0.06] p-5 transition-colors duration-200 hover:bg-ink/[0.1]">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-signal-yellow">
                    <FontAwesomeIcon
                      icon={ICON_MAP[group.icon]}
                      aria-hidden="true"
                      className="h-4 w-4"
                    />
                  </span>
                  <h3 className="m-0 text-[18px] font-bold text-ink">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => {
                    const isFavorite = skill === FAVORITE_TOOL;
                    return (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[13px] font-medium ${
                          isFavorite
                            ? "bg-ink font-semibold text-signal-yellow"
                            : "bg-white/75 text-ink"
                        }`}
                      >
                        {isFavorite && (
                          <FontAwesomeIcon
                            icon={faStar}
                            aria-hidden="true"
                            className="h-2.5 w-2.5"
                          />
                        )}
                        <span>{skill}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
