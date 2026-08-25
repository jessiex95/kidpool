import type { Company, PrivacyControl } from "@/lib/data/types";
import { CompanyMark } from "@/components/ui/CompanyMark";
import { ControlRow } from "@/components/results/ControlRow";

export function CompanySection({
  company,
  controls,
  completions,
}: {
  company: Company;
  controls: PrivacyControl[];
  completions: Record<string, { completedAt: string }>;
}) {
  const done = controls.filter((c) => completions[c.id]).length;

  return (
    <section className="rounded-3xl border border-border bg-paper-raised p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <CompanyMark company={company} />
          <div>
            <h2 className="font-display text-xl text-ink">{company.name}</h2>
            <p className="text-sm text-ink-faint">{company.product}</p>
          </div>
        </div>
        <p className="whitespace-nowrap text-sm text-ink-muted">
          {done} / {controls.length}
        </p>
      </div>
      <div>
        {controls.map((control) => (
          <ControlRow
            key={control.id}
            control={control}
            completed={Boolean(completions[control.id])}
          />
        ))}
      </div>
    </section>
  );
}
