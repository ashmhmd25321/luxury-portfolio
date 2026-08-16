"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { getAdjacentProjects, type Project } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

type ProjectModalProps = {
  project: Project | null;
  list: Project[];
  onClose: () => void;
  onNavigate: (slug: string) => void;
};

export function ProjectModal({
  project,
  list,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const reduceMotion = usePrefersReducedMotion();
  const adjacent = project ? getAdjacentProjects(project.slug, list) : null;
  const prevSlug = adjacent?.prev?.slug;
  const nextSlug = adjacent?.next?.slug;

  useEffect(() => {
    if (!project) {
      wasOpen.current = false;
      return;
    }

    const isFirstOpen = !wasOpen.current;
    wasOpen.current = true;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (isFirstOpen) closeRef.current?.focus();
    scrollRef.current?.scrollTo({ top: 0 });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft" && prevSlug) onNavigate(prevSlug);
      if (event.key === "ArrowRight" && nextSlug) onNavigate(nextSlug);
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [nextSlug, onClose, onNavigate, prevSlug, project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[80] bg-ink"
        >
          <div
            ref={scrollRef}
            className="h-full overflow-y-auto overscroll-contain"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.06] bg-ink/90 px-6 py-4 backdrop-blur-md md:px-12">
              <p className="label text-gold">Case Study</p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="inline-flex min-h-11 min-w-11 items-center justify-center text-cream transition-colors duration-400 hover:text-gold"
                aria-label="Close case study"
              >
                <X size={22} strokeWidth={1.25} />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.article
                key={project.slug}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative h-[56vh] min-h-[320px] w-full overflow-hidden md:h-[70vh]">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 frame pb-10">
                    <p className="label text-gold">
                      {project.category}
                      <span className="mx-3">/</span>
                      {project.year}
                    </p>
                    <h2
                      id="case-study-title"
                      className="mt-4 font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] text-cream"
                    >
                      {project.title}
                    </h2>
                  </div>
                </div>

                <div className="frame grid gap-12 py-16 lg:grid-cols-12 lg:gap-20 lg:py-24">
                  <dl className="grid grid-cols-2 gap-8 lg:col-span-4 lg:grid-cols-1 lg:gap-10">
                    <div>
                      <dt className="label">Client</dt>
                      <dd className="mt-2 font-serif text-xl text-cream">
                        {project.client}
                      </dd>
                    </div>
                    <div>
                      <dt className="label">Role</dt>
                      <dd className="mt-2 font-serif text-xl text-cream">
                        {project.role}
                      </dd>
                    </div>
                    <div>
                      <dt className="label">Year</dt>
                      <dd className="mt-2 font-serif text-xl text-cream">
                        {project.year}
                      </dd>
                    </div>
                  </dl>

                  <div className="space-y-10 lg:col-span-8">
                    <section>
                      <h3 className="label text-gold">Overview</h3>
                      <p className="mt-4 max-w-2xl font-sans text-sm font-light leading-relaxed tracking-wide text-muted md:text-base">
                        {project.description}
                      </p>
                    </section>
                    <section>
                      <h3 className="label text-gold">Process</h3>
                      <p className="mt-4 max-w-2xl font-sans text-sm font-light leading-relaxed tracking-wide text-muted md:text-base">
                        {project.process}
                      </p>
                    </section>
                    <section>
                      <h3 className="label text-gold">Results</h3>
                      <p className="mt-4 max-w-2xl font-sans text-sm font-light leading-relaxed tracking-wide text-muted md:text-base">
                        {project.results}
                      </p>
                    </section>
                  </div>
                </div>

                <div className="frame grid gap-4 pb-20 md:grid-cols-2 md:gap-6">
                  {project.gallery.map((image) => (
                    <div
                      key={image.src}
                      className="group relative aspect-[4/5] overflow-hidden bg-surface md:aspect-[4/3]"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  ))}
                </div>

                <nav
                  aria-label="Project navigation"
                  className="frame flex flex-col gap-6 border-t border-white/[0.06] py-10 md:flex-row md:items-center md:justify-between md:py-12"
                >
                  {adjacent?.prev && (
                    <button
                      type="button"
                      onClick={() => onNavigate(adjacent.prev!.slug)}
                      className="group flex min-h-11 items-center gap-4 text-left"
                    >
                      <ArrowLeft
                        size={16}
                        strokeWidth={1.25}
                        className="text-gold transition-transform duration-400 group-hover:-translate-x-1"
                      />
                      <span>
                        <span className="label block">Previous</span>
                        <span className="mt-1 block font-serif text-2xl text-cream group-hover:text-gold">
                          {adjacent.prev.title}
                        </span>
                      </span>
                    </button>
                  )}
                  {adjacent?.next && (
                    <button
                      type="button"
                      onClick={() => onNavigate(adjacent.next!.slug)}
                      className="group flex min-h-11 items-center gap-4 text-left md:ml-auto md:text-right"
                    >
                      <span>
                        <span className="label block">Next</span>
                        <span className="mt-1 block font-serif text-2xl text-cream group-hover:text-gold">
                          {adjacent.next.title}
                        </span>
                      </span>
                      <ArrowRight
                        size={16}
                        strokeWidth={1.25}
                        className="text-gold transition-transform duration-400 group-hover:translate-x-1"
                      />
                    </button>
                  )}
                </nav>
              </motion.article>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
