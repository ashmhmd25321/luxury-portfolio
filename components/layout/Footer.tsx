"use client";

import { ArrowUp } from "lucide-react";
import { site, socials } from "@/data/portfolio";
import { Logo } from "@/components/layout/Logo";

type IconProps = {
  size?: number;
};

function InstagramIcon({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

function DribbbleIcon({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M4.2 10.4c3.6.2 8.3-.4 12.8-3.6M6.2 18.2c2.4-4.2 5.8-7.4 13-8.4M8.4 4.6c2.6 3.2 4.4 7.4 5 14.6"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

function LinkedInIcon({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" stroke="currentColor" strokeWidth="1.25" />
      <path d="M8 10.5V16.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <circle cx="8" cy="8" r="0.8" fill="currentColor" />
      <path
        d="M11.5 16.5V13.2c0-1.2.8-2 2-2s2 .8 2 2v3.3"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BehanceIcon({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8.4 11.4H5.6V8.2h2.7c1.3 0 2 .6 2 1.6 0 1.1-.8 1.6-1.9 1.6Zm.1 4.7H5.6v-3.5h2.9c1.4 0 2.2.7 2.2 1.8 0 1.2-.9 1.7-2.2 1.7ZM3 6h5.4c2.6 0 4.2 1.3 4.2 3.3 0 1.4-.8 2.5-2.1 2.9 1.7.3 2.7 1.6 2.7 3.2 0 2.3-1.8 3.6-4.6 3.6H3V6Zm12.6 8.8c.1 1.2 1.1 1.9 2.6 1.9 1.3 0 2.2-.5 2.5-1.4h2.2c-.5 2-2.3 3.2-4.8 3.2-3.1 0-5.1-2-5.1-5.1 0-3 2-5.2 5-5.2 3.1 0 4.9 2.2 4.9 5.3v.8h-7.3Zm4.8-2.4c-.1-1.1-.9-1.8-2.3-1.8-1.3 0-2.1.7-2.4 1.8h4.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

const iconMap = {
  Instagram: InstagramIcon,
  Dribbble: DribbbleIcon,
  LinkedIn: LinkedInIcon,
  Behance: BehanceIcon,
} as const;

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-ink">
      <div className="frame flex flex-col gap-10 py-10 md:flex-row md:items-center md:justify-between md:py-12">
        <Logo />

        <ul className="flex items-center gap-2">
          {socials.map((social) => {
            const Icon = iconMap[social.label as keyof typeof iconMap];
            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center text-muted transition-colors duration-400 hover:text-gold"
                >
                  <Icon size={16} />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between gap-6 md:justify-end">
          <p className="label">
            © {site.year} {site.copyrightName}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-white/[0.08] text-cream transition-colors duration-400 hover:border-gold hover:text-gold"
            aria-label="Back to top"
          >
            <ArrowUp size={16} strokeWidth={1.25} />
          </button>
        </div>
      </div>
    </footer>
  );
}
