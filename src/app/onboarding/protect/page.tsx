"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAppState } from "@/lib/store/AppStateProvider";
import { protectGoals } from "@/lib/data/protect-goals";
import { goalIcons } from "@/components/onboarding/goal-icons";
import { SelectableCard } from "@/components/onboarding/SelectableCard";
import { OnboardingSteps } from "@/components/onboarding/OnboardingSteps";
import { Button } from "@/components/ui/Button";
import type { ProtectGoal } from "@/lib/data/types";

export default function ProtectStepPage() {
  const router = useRouter();
  const { goals, setGoals } = useAppState();
  const [selected, setSelected] = useState<ProtectGoal[]>(goals);

  function toggle(id: ProtectGoal) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  }

  function handleContinue() {
    setGoals(selected);
    router.push("/onboarding/services");
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-14 sm:px-8 sm:py-20">
      <OnboardingSteps step={1} />
      <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        What do you want to keep under your control?
      </h1>
      <p className="mt-3 text-ink-muted">
        Pick everything that matters to you. You can change this later.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {protectGoals.map((goal) => (
          <SelectableCard
            key={goal.id}
            title={goal.title}
            description={goal.description}
            selected={selected.includes(goal.id)}
            onToggle={() => toggle(goal.id)}
            icon={goalIcons[goal.id]}
          />
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between">
        <p className="text-sm text-ink-faint" aria-live="polite">
          {selected.length === 0
            ? "Select at least one to continue"
            : `${selected.length} selected`}
        </p>
        <Button
          variant="primary"
          disabled={selected.length === 0}
          onClick={handleContinue}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
