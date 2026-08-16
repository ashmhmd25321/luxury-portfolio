import Link from "next/link";
import { site } from "@/data/portfolio";
import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  onClick?: () => void;
};

export function Logo({ className, onClick }: LogoProps) {
  return (
    <Link
      href="#top"
      onClick={onClick}
      className={cn(
        "group inline-flex items-baseline gap-3 text-cream",
        className,
      )}
      aria-label={`${site.name} home`}
    >
      <span className="font-serif text-xl italic leading-none tracking-tight text-gold">
        {site.monogram}
      </span>
      <span className="font-sans text-[11px] uppercase tracking-label text-cream transition-colors duration-400 group-hover:text-gold">
        {site.name}
      </span>
    </Link>
  );
}
