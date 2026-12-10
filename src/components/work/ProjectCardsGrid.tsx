"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faCircleCheck,
  faSliders,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import {
  WORK_PROJECTS,
  type ProjectCard,
  type ProjectCategory,
} from "@/data/siteData";
import { Reveal } from "@/components/motion/Reveal";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI Products",
  "Automation & OSS",
  "Concepts",
];

export function ProjectCardsGrid() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectCard | null>(
    null,
  );

  const visibleProjects =
    activeCategory === "All"
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="mr-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate">
          <FontAwesomeIcon
            icon={faSliders}
            aria-hidden="true"
            className="h-3.5 w-3.5 text-cobalt"
          />
          <span>Products:</span>
        </span>
        {CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          const count =
            category === "All"
              ? WORK_PROJECTS.length
              : WORK_PROJECTS.filter((p) => p.category === category).length;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={isSelected}
              className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-200 active:scale-95 ${
                isSelected
                  ? "border-cobalt bg-cobalt text-white shadow-[0_6px_16px_rgba(27,44,193,0.22)]"
                  : "border-line bg-white text-ink hover:border-cobalt/50 hover:bg-mist/50"
              }`}
            >
              <span>{category}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${
                  isSelected
                    ? "bg-white/20 text-white"
                    : "bg-paper text-slate"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <Reveal
            key={project.name}
            delay={(index % 3) * 65}
            distance={18}
            className="h-full"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[20px] border border-line bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/40 hover:shadow-[0_18px_38px_rgba(10,16,51,0.08)] active:scale-[0.99]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2.5 flex w-full items-center justify-between gap-2">
                  <span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-cobalt">
                    {project.category}
                  </span>
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-slate transition-all duration-200 group-hover:translate-x-1 group-hover:text-cobalt"
                  />
                </div>

                <h3 className="m-0 mb-1.5 text-[21px] font-bold leading-snug text-ink transition-colors group-hover:text-cobalt">
                  {project.name}
                </h3>

                <p className="m-0 flex-1 text-[14px] leading-[1.6] text-ink-muted sm:text-[15px]">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] font-medium text-slate"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/65 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="animate-answer-swap max-h-[90vh] w-full max-w-[580px] overflow-y-auto rounded-[24px] border border-line bg-white text-ink shadow-[0_28px_72px_rgba(10,16,51,0.3)]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-mist">
              <Image
                src={selectedProject.imageSrc}
                alt={selectedProject.imageAlt}
                fill
                sizes="580px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-3.5 top-3.5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 text-ink shadow-md transition-colors hover:bg-mist"
              >
                <FontAwesomeIcon
                  icon={faXmark}
                  aria-hidden="true"
                  className="h-4 w-4"
                />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full bg-mist px-3 py-1 text-[12px] font-semibold text-cobalt">
                  {selectedProject.category}
                </span>
                {selectedProject.statusNote && (
                  <span className="inline-flex rounded-full bg-signal-yellow/60 px-3 py-1 text-[12px] font-semibold text-ink">
                    {selectedProject.statusNote}
                  </span>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="mt-2.5 mb-0 text-[26px] font-extrabold tracking-[-0.03em] text-ink"
              >
                {selectedProject.name}
              </h3>

              <p className="mt-2.5 mb-0 text-[15px] leading-[1.65] text-ink-muted sm:text-[16px]">
                {selectedProject.description}
              </p>

              <ul className="mt-4 mb-0 flex list-none flex-col gap-2.5 rounded-[16px] bg-paper p-4">
                {selectedProject.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-ink"
                  >
                    <FontAwesomeIcon
                      icon={faCircleCheck}
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-cobalt"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-white px-2.5 py-1 text-[12px] font-semibold text-slate"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(selectedProject.demoUrl ||
                selectedProject.repoUrl ||
                selectedProject.clientUrl) && (
                <div className="mt-5 flex flex-wrap gap-2.5 border-t border-line pt-4">
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-2.5 text-[14px] font-semibold text-white no-underline transition-opacity hover:opacity-90"
                    >
                      <span>Live product</span>
                      <FontAwesomeIcon
                        icon={faArrowUpRightFromSquare}
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                      />
                    </a>
                  )}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-white no-underline transition-opacity hover:opacity-90"
                    >
                      <FontAwesomeIcon
                        icon={faGithub}
                        aria-hidden="true"
                        className="h-4 w-4"
                      />
                      <span>View on GitHub</span>
                    </a>
                  )}
                  {selectedProject.clientUrl && (
                    <a
                      href={selectedProject.clientUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-[14px] font-semibold text-ink no-underline transition-colors hover:border-cobalt hover:text-cobalt"
                    >
                      <span>Client: {selectedProject.clientName}</span>
                      <FontAwesomeIcon
                        icon={faArrowUpRightFromSquare}
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                      />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
