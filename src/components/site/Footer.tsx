import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">
          Do Not AI Me is an independent tool. We are not affiliated with
          OpenAI, Anthropic, Google, Meta, Microsoft, Adobe, Canva, or any
          other company listed here. We help you find and understand
          controls those companies offer — we can&apos;t guarantee a company
          will honor a request, or that your data will never be processed by
          an AI system.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <Link href="/methodology" className="text-ink-muted hover:text-ink">
            How we verify this
          </Link>
          <Link href="/about" className="text-ink-muted hover:text-ink">
            About
          </Link>
          <Link href="/dashboard" className="text-ink-muted hover:text-ink">
            My boundaries
          </Link>
        </div>
        <p className="mt-6 text-xs text-ink-faint">
          © {new Date().getFullYear()} Do Not AI Me. Not legal advice.
        </p>
      </div>
    </footer>
  );
}
