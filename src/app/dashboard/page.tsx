"use client";

import { useMemo } from "react";
import { useAppState } from "@/lib/store/AppStateProvider";
import { getRelevantControls, formatDate } from "@/lib/filters";
import { companies } from "@/lib/data/companies";
import { protectGoals } from "@/lib/data/protect-goals";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { GoalCard } from "@/components/dashboard/GoalCard";
import { LinkButton } from "@/components/ui/Button";

export default function DashboardPage() {
  const { goals, services, completions, lastReviewed, touchLastReviewed, isHydrated } =
    useAppState();

  const relevant = useMemo(
    () => getRelevantControls(goals, services),
    [goals, services]
  );

  const controlsByCompanyByGoal = useMemo(() => {
    const outer = new Map<string, Map<string, typeof relevant>>();
    for (const goal of protectGoals) {
      const inner = new Map<string, typeof relevant>();
      for (const control of relevant) {
        if (!control.protectGoals.includes(goal.id)) continue;
        const list = inner.get(control.companySlug) ?? [];
        list.push(control);
        inner.set(control.companySlug, list);
      }
      outer.set(goal.id, inner);
    }
    return outer;
  }, [relevant]);

  const selectedCompanies = companies.filter((c) => services.includes(c.slug));
  const completedCount = relevant.filter((c) => completions[c.id]).length;

  if (!isHydrated) {
    return <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8" />;
  }

  if (goals.length === 0 || services.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center sm:px-8">
        <h1 className="font-display text-3xl text-ink">My AI boundaries</h1>
        <p className="mt-3 text-ink-muted">
          You haven&apos;t set up your protection plan yet. It only takes a
          minute.
        </p>
        <div className="mt-8">
          <LinkButton href="/onboarding/protect" variant="primary">
            Get started
          </LinkButton>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        My AI boundaries
      </h1>
      <p className="mt-3 text-ink-muted">
        A running view of what you&apos;ve protected across{" "}
        {selectedCompanies.length}{" "}
        {selectedCompanies.length === 1 ? "service" : "services"}.
      </p>

      <div className="mt-8 rounded-2xl border border-border bg-paper-raised p-6">
        <ProgressBar completed={completedCount} total={relevant.length} />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {protectGoals
          .filter((g) => goals.includes(g.id))
          .map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              companies={selectedCompanies}
              controlsByCompany={controlsByCompanyByGoal.get(goal.id) ?? new Map()}
              completions={completions}
            />
          ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-4 border-t border-border pt-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm text-ink-faint">
          Last reviewed {formatDate(lastReviewed)}
        </p>
        <div className="flex gap-3">
          <LinkButton
            href="/results"
            variant="secondary"
            onClick={touchLastReviewed}
          >
            Review my protections
          </LinkButton>
          <LinkButton href="/onboarding/protect" variant="ghost">
            Edit selections
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
