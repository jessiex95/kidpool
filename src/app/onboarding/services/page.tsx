"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useAppState } from "@/lib/store/AppStateProvider";
import { companies } from "@/lib/data/companies";
import { recommendedServiceSlugs } from "@/lib/filters";
import { ServiceCard } from "@/components/onboarding/ServiceCard";
import { OnboardingSteps } from "@/components/onboarding/OnboardingSteps";
import { Button } from "@/components/ui/Button";

export default function ServicesStepPage() {
  const router = useRouter();
  const { goals, services, setServices, finishOnboarding, isHydrated } = useAppState();
  const [selected, setSelected] = useState<string[]>(services);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (isHydrated && goals.length === 0) {
      router.replace("/onboarding/protect");
    }
  }, [isHydrated, goals, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return companies;
    return companies.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.product.toLowerCase().includes(q)
    );
  }, [query]);

  function toggle(slug: string) {
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }

  function handleFinish(finalSelection: string[]) {
    setServices(finalSelection);
    finishOnboarding();
    router.push("/results");
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-14 sm:px-8 sm:py-20">
      <OnboardingSteps step={2} />
      <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        Which AI services do you use?
      </h1>
      <p className="mt-3 text-ink-muted">
        Select the ones you have accounts with, or use — even occasionally.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label htmlFor="service-search" className="sr-only">
          Search AI services
        </label>
        <input
          id="service-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search services…"
          className="w-full rounded-full border border-border-strong bg-paper-raised px-4 py-2.5 text-sm text-ink placeholder:text-ink-faint focus-visible:outline-2"
        />
        <div className="flex shrink-0 gap-2 text-sm">
          <button
            type="button"
            onClick={() => setSelected(recommendedServiceSlugs)}
            className="whitespace-nowrap rounded-full border border-border-strong px-3 py-2 text-ink-muted transition-colors hover:border-ink hover:text-ink"
          >
            Not sure? Show me the important ones
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {filtered.map((company) => (
          <ServiceCard
            key={company.slug}
            company={company}
            selected={selected.includes(company.slug)}
            onToggle={() => toggle(company.slug)}
          />
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-8 text-center text-sm text-ink-faint">
            No services match &ldquo;{query}&rdquo; yet — we&apos;re adding more companies over time.
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <button
          type="button"
          onClick={() => setSelected(companies.map((c) => c.slug))}
          className="text-ink-muted underline-offset-4 hover:text-ink hover:underline"
        >
          I use all of these
        </button>
        <button
          type="button"
          onClick={() => setSelected([])}
          className="text-ink-muted underline-offset-4 hover:text-ink hover:underline"
        >
          Clear selection
        </button>
      </div>

      <div className="mt-10 flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleFinish(recommendedServiceSlugs)}
          className="text-sm text-ink-faint underline-offset-4 hover:text-ink hover:underline"
        >
          Skip — use the important ones
        </button>
        <Button
          variant="primary"
          disabled={selected.length === 0}
          onClick={() => handleFinish(selected)}
        >
          Find my controls
        </Button>
      </div>
    </div>
  );
}
