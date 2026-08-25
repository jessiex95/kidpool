export function ProgressBar({
  completed,
  total,
  label,
}: {
  completed: number;
  total: number;
  label?: string;
}) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-display text-lg text-ink">
          {label ?? (
            <>
              <span className="font-medium">{completed}</span>
              <span className="text-ink-faint"> / {total} completed</span>
            </>
          )}
        </p>
        <span className="text-sm text-ink-muted">{pct}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Protection progress"
        className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--status-none-bg)]"
      >
        <div
          className="h-full rounded-full bg-[var(--status-completed)] transition-[width] duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
