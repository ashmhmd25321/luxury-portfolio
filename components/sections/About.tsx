"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { about } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

function Stat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.7 });
  const reduceMotion = usePrefersReducedMotion();
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    stiffness: 55,
    damping: 22,
    mass: 0.8,
  });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    if (inView) motionValue.set(value);
  }, [inView, motionValue, reduceMotion, value]);

  useEffect(() => {
    if (reduceMotion) return;
    const unsubscribe = spring.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });
    return unsubscribe;
  }, [reduceMotion, spring]);

  return (
    <div ref={ref} className="min-w-[7.5rem]">
      <p className="font-serif text-4xl leading-none text-gold md:text-5xl">
        {display}
        {suffix}
      </p>
      <p className="label mt-3">{label}</p>
    </div>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/[0.06] bg-ink py-28 md:py-36 lg:py-44"
    >
      <div className="frame grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative lg:col-span-5">
          <div
            aria-hidden
            className="absolute -left-3 top-10 hidden h-[calc(100%-5rem)] w-px bg-gold/50 md:block lg:-left-6"
          />
          <figure className="group relative">
            <div className="absolute inset-3 border border-gold/25 transition-transform duration-700 group-hover:inset-4" />
            <div className="overflow-hidden bg-surface">
              <Image
                src={about.portrait.src}
                alt={about.portrait.alt}
                width={900}
                height={1200}
                sizes="(min-width: 1024px) 38vw, 90vw"
                className="aspect-[4/5] w-full object-cover grayscale transition duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
              />
            </div>
            <figcaption className="mt-5 flex items-center justify-between">
              <span className="label text-gold">Studio portrait</span>
              <span className="label">Milan, 2026</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="label text-gold">{about.eyebrow}</p>
            <h2 className="mt-5 max-w-xl font-serif text-[clamp(2.25rem,4.4vw,4.25rem)] leading-[1.05] tracking-tight text-cream">
              {about.heading}
            </h2>
          </Reveal>

          <div className="mt-8 max-w-xl space-y-5">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={0.08 * (index + 1)}>
                <p className="font-sans text-sm font-light leading-relaxed tracking-wide text-muted md:text-[0.95rem]">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.28}>
            <div className="mt-14 flex flex-wrap gap-10 border-t border-white/[0.06] pt-10 md:gap-16">
              {about.stats.map((stat) => (
                <Stat
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
