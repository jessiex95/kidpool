"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAppState } from "@/lib/store/AppStateProvider";
import { getRelevantControls } from "@/lib/filters";
import { companies } from "@/lib/data/companies";
import { CompanySection } from "@/components/results/CompanySection";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { LinkButton } from "@/components/ui/Button";

export default function ResultsPage() {
  const router = useRouter();
  const { goals, services, completions, isHydrated } = useAppState();

  useEffect(() => {
    if (isHydrated && (goals.length === 0 || services.length === 0)) {
      router.replace("/onboarding/protect");
    }
  }, [isHydrated, goals, services, router]);

  const relevant = useMemo(
    () => getRelevantControls(goals, services),
    [goals, services]
  );

  const byCompany = useMemo(() => {
    const map = new Map<string, typeof relevant>();
    for (const control of relevant) {
      const list = map.get(control.companySlug) ?? [];
      list.push(control);
      map.set(control.companySlug, list);
    }
    return map;
  }, [relevant]);

  const completedCount = relevant.filter((c) => completions[c.id]).length;

  if (!isHydrated) {
    return <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8" />;
  }

  if (relevant.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center sm:px-8">
        <h1 className="font-display text-3xl text-ink">No controls found yet</h1>
        <p className="mt-3 text-ink-muted">
          We couldn&apos;t match any controls to what you selected. Try
          choosing a few more services or things to protect.
        </p>
        <div className="mt-8">
          <LinkButton href="/onboarding/protect" variant="primary">
            Update my selections
          </LinkButton>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="text-sm font-medium uppercase tracking-wide text-accent">
        Your plan
      </p>
      <h1 className="mt-2 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        Your AI protection plan
      </h1>
      <p className="mt-3 text-ink-muted">
        We found {relevant.length} privacy{" "}
        {relevant.length === 1 ? "control" : "controls"} relevant to the
        things you want to protect.
      </p>

      <div className="mt-8 rounded-2xl border border-border bg-paper-raised p-6">
        <ProgressBar completed={completedCount} total={relevant.length} />
      </div>

      <div className="mt-10 flex flex-col gap-6">
        {Array.from(byCompany.entries()).map(([slug, list]) => {
          const company = companies.find((c) => c.slug === slug);
          if (!company) return null;
          return (
            <CompanySection
              key={slug}
              company={company}
              controls={list}
              completions={completions}
            />
          );
        })}
      </div>

      <div className="mt-12 flex flex-col items-center gap-3 border-t border-border pt-10 text-center">
        <p className="text-ink-muted">Want to adjust what you selected?</p>
        <LinkButton href="/onboarding/protect" variant="secondary">
          Update my selections
        </LinkButton>
      </div>
    </div>
  );
}
