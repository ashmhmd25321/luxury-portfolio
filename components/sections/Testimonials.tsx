"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { testimonials } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const active = testimonials.items[index];
  const count = testimonials.items.length;

  const go = useCallback(
    (direction: 1 | -1) => {
      setIndex((current) => (current + direction + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => go(1), 7000);
    return () => window.clearInterval(timer);
  }, [go, paused, reduceMotion]);

  return (
    <section
      id="kind-words"
      className="relative border-t border-white/[0.06] bg-charcoal py-28 md:py-36 lg:py-44"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="frame">
        <Reveal>
          <p className="label text-gold">{testimonials.eyebrow}</p>
          <h2 className="mt-5 max-w-xl font-serif text-[clamp(2.25rem,4.4vw,4.25rem)] leading-[1.05] tracking-tight text-cream">
            {testimonials.heading}
          </h2>
        </Reveal>

        <div className="relative mt-16 min-h-[280px] md:min-h-[240px]">
          <Quote
            size={36}
            strokeWidth={1}
            className="mb-8 text-gold/70"
            aria-hidden
          />
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={active.name}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="max-w-3xl font-serif text-[clamp(1.5rem,3vw,2.35rem)] leading-snug tracking-tight text-cream">
                {active.quote}
              </p>
              <footer className="mt-10">
                <cite className="not-italic">
                  <span className="block font-sans text-sm tracking-wide text-cream">
                    {active.name}
                  </span>
                  <span className="label mt-2 block">{active.title}</span>
                </cite>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-between gap-6">
          <div className="flex gap-2" role="tablist" aria-label="Testimonials">
            {testimonials.items.map((item, itemIndex) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={itemIndex === index}
                aria-label={`Show testimonial from ${item.name}`}
                onClick={() => setIndex(itemIndex)}
                className="flex min-h-11 min-w-11 items-center justify-center"
              >
                <span
                  className={`block h-px transition-all duration-500 ${
                    itemIndex === index ? "w-10 bg-gold" : "w-5 bg-white/20"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center border border-white/[0.08] text-cream transition-colors duration-400 hover:border-gold hover:text-gold"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} strokeWidth={1.25} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center border border-white/[0.08] text-cream transition-colors duration-400 hover:border-gold hover:text-gold"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
