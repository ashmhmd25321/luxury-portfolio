"use client";

import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Project } from "@/data/portfolio";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
  onOpen: (slug: string) => void;
};

export function ProjectCard({ project, featured, onOpen }: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project.slug)}
      className="group relative block w-full overflow-hidden bg-surface text-left"
    >
      <div
        className={cn(
          "relative overflow-hidden",
          featured ? "aspect-[16/10] md:aspect-[16/8]" : "aspect-[4/5]",
        )}
      >
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes={
            featured
              ? "(min-width: 768px) 70vw, 100vw"
              : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          }
          className="object-cover grayscale transition duration-700 ease-out group-hover:scale-[1.05] group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent opacity-70 transition duration-500 group-hover:opacity-90" />
        <div className="absolute inset-0 bg-gold/0 transition duration-500 group-hover:bg-gold/15" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-500 group-hover:opacity-100">
          <span className="border border-gold px-6 py-2.5 font-sans text-[11px] uppercase tracking-wideish text-gold">
            View Case Study
          </span>
        </div>
      </div>

      <div className="flex items-end justify-between gap-4 px-1 pt-5">
        <div>
          <h3 className="font-serif text-2xl text-cream transition-colors duration-400 group-hover:text-gold md:text-[1.75rem]">
            {project.title}
          </h3>
          <p className="label mt-2">
            {project.category}
            <span className="mx-3 text-gold">/</span>
            {project.year}
          </p>
        </div>
      </div>
    </button>
  );
}
