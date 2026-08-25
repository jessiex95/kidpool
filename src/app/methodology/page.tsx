import type { Metadata } from "next";
import { companies } from "@/lib/data/companies";
import { getControlsForCompany } from "@/lib/data/controls";
import { CompanyMark } from "@/components/ui/CompanyMark";
import { formatDate } from "@/lib/filters";

export const metadata: Metadata = {
  title: "How we verify this — Do Not AI Me",
};

export default function MethodologyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        How we verify this
      </h1>
      <p className="mt-4 max-w-xl text-ink-muted">
        We don&apos;t write privacy policies, and we don&apos;t work for the
        companies listed here. We find the official controls each company
        already publishes, and explain them in plain English.
      </p>

      <div className="mt-8 grid gap-3 rounded-2xl border border-border bg-paper-raised p-6 sm:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-ink">1</p>
          <p className="mt-1 text-sm text-ink-muted">
            We read the company&apos;s own help center, privacy center, or
            developer docs — never a third-party summary.
          </p>
        </div>
        <div>
          <p className="font-display text-2xl text-ink">2</p>
          <p className="mt-1 text-sm text-ink-muted">
            We record exactly what a control does and doesn&apos;t do, with a
            link straight to the company&apos;s own page.
          </p>
        </div>
        <div>
          <p className="font-display text-2xl text-ink">3</p>
          <p className="mt-1 text-sm text-ink-muted">
            If we can&apos;t confirm a real, current control, we say so
            instead of guessing.
          </p>
        </div>
      </div>

      <p className="mt-8 text-sm leading-relaxed text-ink-faint">
        Company privacy settings change often. We date-stamp every control
        with when we last checked it, and note our confidence in the source.
        Always treat the official link as the source of truth — if something
        here looks out of date, the company&apos;s own page wins.
      </p>

      <div className="mt-14 flex flex-col gap-10">
        {companies.map((company) => {
          const companyControls = getControlsForCompany(company.slug);
          return (
            <section key={company.slug}>
              <div className="flex items-center gap-3">
                <CompanyMark company={company} />
                <div>
                  <h2 className="font-display text-xl text-ink">{company.name}</h2>
                  <p className="text-sm text-ink-faint">{company.product}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-4">
                {companyControls.map((control) => (
                  <div
                    key={control.id}
                    className="rounded-2xl border border-border bg-paper-raised p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-medium text-ink">{control.title}</h3>
                      <span className="text-xs text-ink-faint">
                        Last verified {formatDate(control.lastVerified)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink-muted">{control.verificationNote}</p>
                    {control.officialUrl && (
                      <a
                        href={control.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block text-sm text-accent underline-offset-4 hover:underline"
                      >
                        {control.officialUrlLabel ?? "Official source"} →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
