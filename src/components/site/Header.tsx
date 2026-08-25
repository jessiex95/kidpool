import Link from "next/link";
import { Logo } from "./Logo";

const links = [
  { href: "/dashboard", label: "My boundaries" },
  { href: "/methodology", label: "How we verify" },
  { href: "/about", label: "About" },
];

export function Header() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Logo />
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 sm:flex"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/onboarding/protect"
          className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-transform hover:scale-[1.03] active:scale-[0.98] sm:px-5"
        >
          Protect me
        </Link>
      </div>
      <nav
        aria-label="Primary"
        className="flex items-center gap-5 overflow-x-auto px-5 pb-3 sm:hidden"
      >
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="shrink-0 text-sm text-ink-muted transition-colors hover:text-ink"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
