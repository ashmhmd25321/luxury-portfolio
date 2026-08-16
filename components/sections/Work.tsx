"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";
import { ProjectModal } from "@/components/work/ProjectModal";
import {
  projectCategories,
  projects,
  work,
  type Project,
} from "@/data/portfolio";
import { cn } from "@/lib/cn";

export function Work() {
  const [filter, setFilter] = useState<(typeof projectCategories)[number]>("All");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );

  const activeProject =
    projects.find((project) => project.slug === activeSlug) ?? null;

  const openProject = useCallback((slug: string) => {
    setActiveSlug(slug);
  }, []);
  const closeProject = useCallback(() => setActiveSlug(null), []);

  return (
    <section
      id="work"
      className="relative border-t border-white/[0.06] bg-ink py-28 md:py-36 lg:py-44"
    >
      <div className="frame">
        <Reveal>
          <p className="label text-gold">{work.eyebrow}</p>
          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-xl font-serif text-[clamp(2.25rem,4.4vw,4.25rem)] leading-[1.05] tracking-tight text-cream">
              {work.heading}
            </h2>
            <p className="max-w-md font-sans text-sm font-light leading-relaxed tracking-wide text-muted md:text-base">
              {work.intro}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-b border-white/[0.06] pb-1"
            role="tablist"
            aria-label="Filter projects"
          >
            {projectCategories.map((category) => {
              const selected = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(category)}
                  className={cn(
                    "relative min-h-11 py-2 font-sans text-[11px] uppercase tracking-label transition-colors duration-400",
                    selected ? "text-gold" : "text-muted hover:text-cream",
                  )}
                >
                  {category}
                  {selected && (
                    <motion.span
                      layoutId="work-filter"
                      className="absolute inset-x-0 -bottom-px h-px bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project: Project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={project.featured && filter === "All" ? "md:col-span-2" : ""}
              >
                <ProjectCard
                  project={project}
                  featured={Boolean(project.featured && filter === "All")}
                  onOpen={openProject}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        list={projects}
        onClose={closeProject}
        onNavigate={openProject}
      />
    </section>
  );
}
