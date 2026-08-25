export function OnboardingSteps({ step }: { step: 1 | 2 }) {
  return (
    <div className="mb-8 flex items-center gap-3" aria-hidden="true">
      {[1, 2].map((n) => (
        <div key={n} className="flex items-center gap-3">
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium ${
              n <= step ? "bg-ink text-paper" : "bg-[var(--status-none-bg)] text-ink-faint"
            }`}
          >
            {n}
          </span>
          {n === 1 && <span className="h-px w-8 bg-border-strong sm:w-16" />}
        </div>
      ))}
    </div>
  );
}
