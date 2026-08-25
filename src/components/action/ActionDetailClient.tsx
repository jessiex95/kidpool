"use client";

import { useState } from "react";
import Link from "next/link";
import type { Company, PrivacyControl } from "@/lib/data/types";
import { useAppState } from "@/lib/store/AppStateProvider";
import { CompanyMark } from "@/components/ui/CompanyMark";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { resolveStatus } from "@/lib/status";
import { formatDate } from "@/lib/filters";

function DoDontList({ items, kind }: { items: string[]; kind: "does" | "doesnt" }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-3 flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
          <span
            aria-hidden="true"
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
              kind === "does"
                ? "bg-[var(--status-completed-bg)] text-[var(--status-completed)]"
                : "bg-[var(--status-no-control-bg)] text-[var(--status-no-control)]"
            }`}
          >
            {kind === "does" ? "✓" : "✕"}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ActionDetailClient({
  control,
  company,
}: {
  control: PrivacyControl;
  company: Company;
}) {
  const { completions, markComplete, markIncomplete } = useAppState();
  const [officialClicked, setOfficialClicked] = useState(false);
  const [feedback, setFeedback] = useState<"not_sure" | "not_found" | null>(null);

  const completion = completions[control.id];
  const isComplete = Boolean(completion);
  const status = resolveStatus(control.actionType, isComplete);
  const hasOfficialLink = Boolean(control.officialUrl);

  return (
    <div className="mx-auto max-w-2xl px-5 py-14 sm:px-8 sm:py-20">
      <Link
        href="/results"
        className="text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline"
      >
        ← Back to your plan
      </Link>

      <div className="mt-6 flex items-center gap-3">
        <CompanyMark company={company} />
        <div>
          <p className="text-sm text-ink-faint">
            {company.name} · {control.product}
          </p>
          <h1 className="font-display text-2xl font-medium text-ink sm:text-3xl">
            {control.title}
          </h1>
        </div>
      </div>

      <div className="mt-4">
        <StatusBadge status={status} />
      </div>

      {isComplete ? (
        <div className="mt-8 animate-fade-up rounded-2xl border border-[var(--status-completed)]/30 bg-[var(--status-completed-bg)] p-6">
          <p className="font-display text-xl text-[var(--status-completed)]">
            ✓ You&apos;re done here.
          </p>
          <p className="mt-2 text-sm text-ink">
            {company.name} — {control.title}
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Marked complete by you on {formatDate(completion?.completedAt)}.
          </p>
          <button
            type="button"
            onClick={() => markIncomplete(control.id)}
            className="mt-4 text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline"
          >
            Not done anymore? Undo
          </button>
        </div>
      ) : (
        <>
          <section className="mt-8">
            <h2 className="text-sm font-medium uppercase tracking-wide text-ink-faint">
              What you&apos;re changing
            </h2>
            <p className="mt-2 text-ink">{control.summary}</p>
          </section>

          <section className="mt-6">
            <h2 className="text-sm font-medium uppercase tracking-wide text-ink-faint">
              Why you might care
            </h2>
            <p className="mt-2 text-ink-muted">{control.whyItMatters}</p>
          </section>

          {control.whatItDoes.length > 0 && (
            <section className="mt-6">
              <h2 className="text-sm font-medium uppercase tracking-wide text-ink-faint">
                What this does
              </h2>
              <DoDontList items={control.whatItDoes} kind="does" />
            </section>
          )}

          {control.whatItDoesNot.length > 0 && (
            <section className="mt-6">
              <h2 className="text-sm font-medium uppercase tracking-wide text-ink-faint">
                What this doesn&apos;t do
              </h2>
              <DoDontList items={control.whatItDoesNot} kind="doesnt" />
            </section>
          )}

          {control.instructions.length > 0 && (
            <section className="mt-6">
              <h2 className="text-sm font-medium uppercase tracking-wide text-ink-faint">
                How to do it
              </h2>
              <ol className="mt-3 flex flex-col gap-2.5">
                {control.instructions.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-ink">
                    <span
                      aria-hidden="true"
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--status-none-bg)] text-xs font-medium text-ink-muted"
                    >
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {hasOfficialLink ? (
            <>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={control.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOfficialClicked(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-base font-medium text-paper transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Open official settings →
                </a>
                <button
                  type="button"
                  onClick={() => markComplete(control.id)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border-strong px-6 py-3 text-base font-medium text-ink transition-colors hover:border-ink"
                >
                  I already did this
                </button>
              </div>
              {control.officialUrlLabel && (
                <p className="mt-2 text-xs text-ink-faint">
                  Opens {control.officialUrlLabel} in a new tab.
                </p>
              )}
            </>
          ) : (
            <div className="mt-9 rounded-2xl border border-border bg-paper-raised p-5 text-sm text-ink-muted">
              We don&apos;t have an official destination to send you to for
              this one yet — see &ldquo;What this doesn&apos;t do&rdquo;
              above for why.
            </div>
          )}

          {officialClicked && hasOfficialLink && (
            <div className="mt-8 animate-fade-up rounded-2xl border border-border bg-paper-raised p-6">
              <p className="font-medium text-ink">Did you complete this?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => markComplete(control.id)}
                  className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper"
                >
                  Yes, done
                </button>
                <button
                  type="button"
                  onClick={() => setFeedback("not_sure")}
                  className="rounded-full border border-border-strong px-4 py-2 text-sm text-ink hover:border-ink"
                >
                  I&apos;m not sure
                </button>
                <button
                  type="button"
                  onClick={() => setFeedback("not_found")}
                  className="rounded-full border border-border-strong px-4 py-2 text-sm text-ink hover:border-ink"
                >
                  I couldn&apos;t find it
                </button>
              </div>
              {feedback === "not_sure" && (
                <p className="mt-3 text-sm text-ink-muted animate-fade-up">
                  That&apos;s okay — you can leave this and come back
                  anytime. It&apos;ll stay marked as action available.
                </p>
              )}
              {feedback === "not_found" && (
                <p className="mt-3 text-sm text-ink-muted animate-fade-up">
                  Companies move settings around. Try the official link
                  above again, or check{" "}
                  <Link href="/methodology" className="underline underline-offset-4">
                    how we verify this
                  </Link>{" "}
                  for the source we used.
                </p>
              )}
            </div>
          )}
        </>
      )}

      <div className="mt-10 border-t border-border pt-6 text-xs text-ink-faint">
        Last verified {formatDate(control.lastVerified)}. {control.verificationNote}
      </div>
    </div>
  );
}
