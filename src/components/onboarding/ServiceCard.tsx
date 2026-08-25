"use client";

import type { Company } from "@/lib/data/types";
import { CompanyMark } from "@/components/ui/CompanyMark";

export function ServiceCard({
  company,
  selected,
  onToggle,
}: {
  company: Company;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      onClick={onToggle}
      className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
        selected
          ? "border-ink bg-paper-raised shadow-[0_2px_0_0_var(--ink)]"
          : "border-border bg-paper-raised hover:border-border-strong"
      }`}
    >
      <CompanyMark company={company} size="sm" />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium text-ink">{company.name}</span>
        <span className="block truncate text-xs text-ink-muted">{company.product}</span>
      </span>
      <span
        aria-hidden="true"
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
          selected ? "border-ink bg-ink" : "border-border-strong"
        }`}
      >
        {selected && (
          <svg viewBox="0 0 16 16" className="h-3 w-3 text-paper" fill="none">
            <path
              d="M3.5 8.5L6.5 11.5L12.5 4.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
    </button>
  );
}
