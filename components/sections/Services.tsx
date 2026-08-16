"use client";

import { Camera, Monitor, Palette, PenTool } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { services } from "@/data/portfolio";

const icons = {
  Monitor,
  PenTool,
  Palette,
  Camera,
} as const;

export function Services() {
  return (
    <section
      id="services"
      className="relative border-t border-white/[0.06] bg-ink py-28 md:py-36 lg:py-44"
    >
      <div className="frame">
        <Reveal>
          <p className="label text-gold">{services.eyebrow}</p>
          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-xl font-serif text-[clamp(2.25rem,4.4vw,4.25rem)] leading-[1.05] tracking-tight text-cream">
              {services.heading}
            </h2>
            <p className="max-w-md font-sans text-sm font-light leading-relaxed tracking-wide text-muted md:text-base">
              {services.intro}
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.items.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <Reveal key={item.title} delay={0.08 * index}>
                <article className="group h-full border border-line bg-ink p-8 transition duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:bg-charcoal md:p-10 lg:p-12">
                  <Icon
                    size={22}
                    strokeWidth={1.25}
                    className="text-gold transition-transform duration-500 group-hover:-translate-y-0.5"
                  />
                  <h3 className="mt-8 font-serif text-2xl text-cream md:text-[1.75rem]">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-sm font-sans text-sm font-light leading-relaxed tracking-wide text-muted">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
