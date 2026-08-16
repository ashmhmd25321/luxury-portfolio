"use client";

import { Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { contact, site, socials } from "@/data/portfolio";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] bg-ink py-28 md:py-36 lg:py-44"
    >
      <div className="frame grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="label text-gold">{contact.eyebrow}</p>
            <h2 className="mt-5 max-w-md font-serif text-[clamp(2.25rem,4.4vw,4.25rem)] leading-[1.05] tracking-tight text-cream">
              {contact.heading}
            </h2>
            <p className="mt-6 max-w-md font-sans text-sm font-light leading-relaxed tracking-wide text-muted md:text-base">
              {contact.intro}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <ul className="mt-12 space-y-6">
              <li className="flex items-start gap-4">
                <Mail size={16} strokeWidth={1.25} className="mt-1 text-gold" />
                <div>
                  <p className="label">Email</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-2 inline-block font-serif text-xl text-cream transition-colors duration-400 hover:text-gold"
                  >
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin size={16} strokeWidth={1.25} className="mt-1 text-gold" />
                <div>
                  <p className="label">Studio</p>
                  <p className="mt-2 font-serif text-xl text-cream">
                    {site.location}
                  </p>
                </div>
              </li>
            </ul>
            <p className="label mt-10 text-gold">{contact.availability}</p>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="label text-cream/70 transition-colors duration-400 hover:text-gold"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.16} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
