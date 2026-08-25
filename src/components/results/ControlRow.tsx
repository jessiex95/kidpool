"use client";

import { useState } from "react";
import Link from "next/link";
import type { PrivacyControl } from "@/lib/data/types";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { resolveStatus } from "@/lib/status";

export function ControlRow({
  control,
  completed,
}: {
  control: PrivacyControl;
  completed: boolean;
}) {
  const [showWhy, setShowWhy] = useState(false);
  const status = resolveStatus(control.actionType, completed);

  return (
    <div className="border-t border-border py-6 first:border-t-0">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-display text-lg text-ink">{control.title}</h3>
            <StatusBadge status={status} />
          </div>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink-muted">
            {control.summary}
          </p>
          {showWhy && (
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-faint animate-fade-up">
              {control.whyItMatters}
            </p>
          )}
          <button
            type="button"
            onClick={() => setShowWhy((v) => !v)}
            className="mt-2 text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            aria-expanded={showWhy}
          >
            {showWhy ? "Hide why this matters" : "Why does this matter?"}
          </button>
        </div>
        <Link
          href={`/action/${control.companySlug}/${control.id}`}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-border-strong px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
        >
          {completed ? "Review again" : "Take me there"} →
        </Link>
      </div>
    </div>
  );
}
