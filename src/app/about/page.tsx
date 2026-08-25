import type { Metadata } from "next";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About — Do Not AI Me",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        About Do Not AI Me
      </h1>

      <p className="mt-6 text-lg leading-relaxed text-ink">
        AI companies keep hearing the same question from ordinary people:
        &ldquo;can I opt out of this?&rdquo; Usually the answer is yes — but
        the setting is buried three menus deep, worded like a legal
        disclosure, and different at every company.
      </p>
      <p className="mt-4 leading-relaxed text-ink-muted">
        Do Not AI Me finds those controls, explains what they actually do in
        plain English, and helps you act on them. That&apos;s it. It&apos;s
        not a cybersecurity tool, a VPN, or a magic shield — it&apos;s a
        translator and a checklist.
      </p>

      <h2 className="mt-12 font-display text-xl text-ink">What this can&apos;t do</h2>
      <p className="mt-3 leading-relaxed text-ink-muted">
        We can&apos;t make an AI system forget something it has already
        learned, and we can&apos;t force a company to honor a request. What
        we can do is make sure you know a control exists, understand exactly
        what it changes, and have a clear record of what you&apos;ve done.
      </p>

      <h2 className="mt-12 font-display text-xl text-ink">
        What&apos;s next — not built yet
      </h2>
      <p className="mt-3 leading-relaxed text-ink-muted">
        We&apos;re designing toward a few ideas we haven&apos;t built. We&apos;d
        rather tell you that plainly than let the product imply otherwise.
      </p>
      <ul className="mt-4 flex flex-col gap-4">
        <li className="rounded-2xl border border-border bg-paper-raised p-5">
          <p className="font-medium text-ink">A persistent, shareable profile</p>
          <p className="mt-1 text-sm text-ink-muted">
            A public page like <code className="text-xs">donotaime.me/you</code>{" "}
            stating your AI boundaries in plain terms — for now, your
            preferences live privately in this browser.
          </p>
        </li>
        <li className="rounded-2xl border border-border bg-paper-raised p-5">
          <p className="font-medium text-ink">Machine-readable preferences</p>
          <p className="mt-1 text-sm text-ink-muted">
            A structured version of your preferences that systems could
            someday read automatically. No company honors a standard like
            this today — it&apos;s a concept we&apos;re prototyping toward,
            not a real protocol.
          </p>
        </li>
        <li className="rounded-2xl border border-border bg-paper-raised p-5">
          <p className="font-medium text-ink">Ongoing monitoring</p>
          <p className="mt-1 text-sm text-ink-muted">
            Alerting you when a company changes a control you rely on. Right
            now, this is a one-time checklist you should revisit yourself
            every so often.
          </p>
        </li>
      </ul>

      <h2 className="mt-12 font-display text-xl text-ink">Independence</h2>
      <p className="mt-3 leading-relaxed text-ink-muted">
        Do Not AI Me is an independent tool. We are not affiliated with
        OpenAI, Anthropic, Google, Meta, Microsoft, Adobe, Canva, or any
        other company referenced here. We help you find and understand
        controls those companies offer publicly — we can&apos;t guarantee a
        company will honor a request, or that your data will never be
        processed by an AI system.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <LinkButton href="/onboarding/protect" variant="primary">
          Protect me
        </LinkButton>
        <LinkButton href="/methodology" variant="secondary">
          How we verify this
        </LinkButton>
      </div>
    </div>
  );
}
