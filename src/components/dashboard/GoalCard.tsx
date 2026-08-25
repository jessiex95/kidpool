import type { Company, PrivacyControl } from "@/lib/data/types";
import { goalIcons } from "@/components/onboarding/goal-icons";
import type { ProtectGoalDef } from "@/lib/data/protect-goals";

export function GoalCard({
  goal,
  companies,
  controlsByCompany,
  completions,
}: {
  goal: ProtectGoalDef;
  companies: Company[];
  controlsByCompany: Map<string, PrivacyControl[]>;
  completions: Record<string, { completedAt: string }>;
}) {
  const rows = companies
    .map((company) => {
      const list = controlsByCompany.get(company.slug) ?? [];
      const actionable = list.filter((c) => c.actionType !== "no_known_control");
      if (actionable.length === 0) return null;
      const done = actionable.every((c) => completions[c.id]);
      return { company, done };
    })
    .filter((r): r is { company: Company; done: boolean } => r !== null);

  if (rows.length === 0) return null;

  return (
    <div className="rounded-2xl border border-border bg-paper-raised p-6">
      <div className="flex items-center gap-2.5">
        <span className="text-ink-muted" aria-hidden="true">
          {goalIcons[goal.id]}
        </span>
        <h2 className="font-display text-lg text-ink">{goal.title}</h2>
      </div>
      <ul className="mt-4 flex flex-col gap-2">
        {rows.map(({ company, done }) => (
          <li key={company.slug} className="flex items-center gap-2.5 text-sm">
            <span
              aria-hidden="true"
              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[10px] ${
                done
                  ? "border-[var(--status-completed)] bg-[var(--status-completed)] text-white"
                  : "border-border-strong text-transparent"
              }`}
            >
              {done ? "✓" : ""}
            </span>
            <span className={done ? "text-ink" : "text-ink-muted"}>
              {company.name}
            </span>
            <span className="sr-only">{done ? "completed" : "not completed"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
