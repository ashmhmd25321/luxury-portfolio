import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonVariant = "solid" | "outline" | "ghost";

type ButtonProps = {
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  ariaLabel?: string;
  disabled?: boolean;
};

const variants: Record<ButtonVariant, string> = {
  solid:
    "border border-gold bg-gold text-ink hover:bg-gold-muted hover:border-gold-muted",
  outline:
    "border border-gold/80 bg-transparent text-gold hover:bg-gold hover:text-ink",
  ghost:
    "border border-transparent bg-transparent text-cream hover:text-gold",
};

export function Button({
  href,
  variant = "solid",
  className,
  children,
  type = "button",
  onClick,
  ariaLabel,
  disabled,
}: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center px-7 py-2.5",
    "font-sans text-[11px] uppercase tracking-wideish",
    "transition-colors duration-400",
    "disabled:pointer-events-none disabled:opacity-40",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
