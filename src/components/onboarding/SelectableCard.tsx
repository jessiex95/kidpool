"use client";

import type { ReactNode } from "react";

export function SelectableCard({
  title,
  description,
  selected,
  onToggle,
  icon,
}: {
  title: string;
  description: string;
  selected: boolean;
  onToggle: () => void;
  icon?: ReactNode;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      onClick={onToggle}
      className={`group flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 ${
        selected
          ? "border-ink bg-paper-raised shadow-[0_2px_0_0_var(--ink)]"
          : "border-border bg-paper-raised hover:border-border-strong"
      }`}
    >
      {icon && (
        <span
          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
            selected ? "border-ink bg-ink text-paper" : "border-border-strong text-ink-muted"
          }`}
          aria-hidden="true"
        >
          {icon}
        </span>
      )}
      <span className="flex-1">
        <span className="block font-display text-lg text-ink">{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-ink-muted">
          {description}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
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
