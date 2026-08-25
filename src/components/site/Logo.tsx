import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-baseline gap-[0.05em] font-display text-xl font-medium tracking-tight text-ink no-underline ${className}`}
      aria-label="Do Not AI Me — home"
    >
      <span>Do Not</span>
      <span className="relative italic text-accent">
        AI
        <span
          aria-hidden="true"
          className="absolute left-[-6%] top-1/2 h-[1.5px] w-[112%] -translate-y-1/2 -rotate-6 bg-accent"
        />
      </span>
      <span>Me</span>
    </Link>
  );
}
