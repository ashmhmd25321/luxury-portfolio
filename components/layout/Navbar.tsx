"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cta, navigation, site, socials } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-colors duration-500",
          scrolled || open
            ? "border-b border-white/[0.06] bg-ink"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="frame flex h-[4.5rem] items-center justify-between lg:h-20">
          <Logo onClick={() => setOpen(false)} />

          <nav
            className="hidden items-center gap-10 lg:flex"
            aria-label="Primary"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-2 font-sans text-[11px] uppercase tracking-label text-cream/80 transition-colors duration-400 hover:text-gold"
              >
                {item.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-400 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href={cta.href} variant="outline">
              {cta.label}
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-cream lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X size={22} strokeWidth={1.25} />
            ) : (
              <Menu size={22} strokeWidth={1.25} />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink pt-[4.5rem] lg:hidden"
          >
            <nav className="flex min-h-0 flex-1 flex-col justify-center overflow-y-auto px-6">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * index, duration: 0.4 }}
                  className="flex min-h-14 items-baseline justify-between border-b border-white/[0.06] py-6"
                >
                  <span className="font-serif text-4xl text-cream sm:text-5xl">
                    {item.label}
                  </span>
                  <span className="font-sans text-[11px] tracking-label text-gold">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-8 bg-ink px-6 pb-10 pt-6">
              <Button href={cta.href} variant="solid" onClick={() => setOpen(false)}>
                {cta.label}
              </Button>
              <p className="label">
                {site.location}
                <span className="mx-3 text-gold">/</span>
                {site.email}
              </p>
              <ul className="flex flex-wrap gap-6">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="label text-cream/70 hover:text-gold"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
