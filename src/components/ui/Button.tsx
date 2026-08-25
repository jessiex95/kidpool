import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all focus-visible:outline-2 disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary:
    "bg-ink text-paper hover:scale-[1.02] active:scale-[0.98] px-6 py-3 text-base",
  secondary:
    "border border-border-strong text-ink hover:bg-paper-raised px-6 py-3 text-base",
  ghost: "text-ink-muted hover:text-ink px-2 py-1 text-sm underline-offset-4 hover:underline",
  accent:
    "bg-accent text-accent-ink hover:scale-[1.02] active:scale-[0.98] px-6 py-3 text-base",
};

type Variant = keyof typeof variants;

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
}) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function LinkButton({
  variant = "primary",
  className = "",
  children,
  href,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  href: string;
  children: ReactNode;
}) {
  const isExternal = href.startsWith("http");
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      {...props}
    >
      {children}
    </Link>
  );
}
