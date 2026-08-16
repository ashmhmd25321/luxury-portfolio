"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Button } from "@/components/ui/Button";
import { hero } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 160],
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 80],
  );
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.15]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink"
    >
      <motion.div
        aria-hidden
        style={{ y: imageY }}
        className="absolute inset-0 scale-110"
      >
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%] grayscale"
        />
      </motion.div>

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/35"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,_rgba(201,169,110,0.08),_transparent_42%)]"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="frame relative z-10 flex w-full flex-col pb-24 pt-32 md:pb-28 md:pt-40"
      >
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease }}
          className="label text-gold"
        >
          {hero.eyebrow}
        </motion.p>

        <h1 className="mt-6 max-w-5xl font-serif text-[clamp(3.1rem,8.4vw,7.75rem)] leading-[0.9] tracking-tight text-cream">
          {hero.lines.map((line, index) => (
            <motion.span
              key={line}
              initial={reduceMotion ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.22 + index * 0.12, ease }}
              className="block"
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.52, ease }}
          className="mt-8 max-w-md font-sans text-sm font-light leading-relaxed tracking-wide text-muted md:text-base"
        >
          {hero.subtext}
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.66, ease }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button href={hero.primaryCta.href} variant="solid">
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} variant="outline">
            {hero.secondaryCta.label}
          </Button>
        </motion.div>
      </motion.div>

      <a
        href="#about"
        className="absolute bottom-8 right-6 z-10 flex items-center gap-4 md:right-12 lg:right-16"
        aria-label="Scroll to about"
      >
        <span className="label hidden text-cream/70 sm:inline">Scroll</span>
        <span className="relative block h-16 w-px overflow-hidden bg-white/15">
          <motion.span
            aria-hidden
            className="absolute inset-x-0 top-0 h-6 bg-gold"
            animate={reduceMotion ? undefined : { y: [0, 40, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </a>
    </section>
  );
}
