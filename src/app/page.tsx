import { LinkButton } from "@/components/ui/Button";

const capabilities = [
  "learn from your conversations",
  "analyze your photos",
  "generate content using your likeness",
  "infer information about you",
  "retain information you give them",
  "use your content to improve AI systems",
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-5 pt-20 pb-16 text-center sm:px-8 sm:pt-28 sm:pb-24">
        <h1 className="animate-fade-up font-display text-5xl font-medium tracking-tight text-ink sm:text-7xl">
          <span className="block">Do Not</span>
          <span className="relative inline-block italic text-accent">
            AI
            <span
              aria-hidden="true"
              className="absolute left-[-4%] top-1/2 h-[2px] w-[108%] -translate-y-1/2 -rotate-6 bg-accent sm:h-[3px]"
            />
          </span>{" "}
          <span>Me</span>
        </h1>
        <p
          className="animate-fade-up mx-auto mt-6 max-w-xl text-lg text-ink-muted sm:text-xl"
          style={{ animationDelay: "80ms" }}
        >
          Take control of how AI companies use your data.
        </p>
        <p
          className="animate-fade-up mx-auto mt-4 max-w-lg text-base text-ink-faint"
          style={{ animationDelay: "140ms" }}
        >
          Find the privacy controls that matter to you, understand what they
          actually do, and take action — all in one place.
        </p>
        <div
          className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "200ms" }}
        >
          <LinkButton href="/onboarding/protect" variant="accent">
            Protect me
          </LinkButton>
          <LinkButton href="/about" variant="secondary">
            How it works
          </LinkButton>
        </div>
      </section>

      {/* What AI can do */}
      <section className="border-t border-border bg-paper-raised">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="font-display text-2xl text-ink sm:text-3xl">
            AI is changing what companies can do with your data.
          </p>
          <p className="mt-3 max-w-xl text-ink-muted">They can potentially:</p>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {capabilities.map((item) => (
              <li key={item} className="flex items-baseline gap-3 text-ink">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-accent"
                />
                <span className="text-base sm:text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* You have more choices */}
      <section className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <p className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          You have more choices than you think.
        </p>
        <p className="mx-auto mt-4 max-w-md text-ink-muted">
          Most major AI companies already publish opt-outs and privacy
          controls. Most people just don&apos;t know they exist.
        </p>
        <div className="mt-8">
          <LinkButton href="/onboarding/protect" variant="primary">
            Find my controls →
          </LinkButton>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
          <p className="text-sm leading-relaxed text-ink-faint">
            Do Not AI Me helps you discover, understand, and act on privacy
            controls that AI companies already offer. It can&apos;t make an AI
            system forget something it has already learned, and it can&apos;t
            force a company to honor a request — but most people don&apos;t
            even know these controls exist. That&apos;s the part we can fix.
          </p>
        </div>
      </section>
    </div>
  );
}
