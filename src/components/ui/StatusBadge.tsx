import type { ControlStatus } from "@/lib/data/types";
import { statusLabel } from "@/lib/status";

const styles: Record<ControlStatus, string> = {
  completed: "bg-[var(--status-completed-bg)] text-[var(--status-completed)]",
  action_available: "bg-[var(--status-action-bg)] text-[var(--status-action)]",
  request_required: "bg-[var(--status-request-bg)] text-[var(--status-request)]",
  not_reviewed: "bg-[var(--status-none-bg)] text-[var(--status-none)]",
  no_known_control: "bg-[var(--status-no-control-bg)] text-[var(--status-no-control)]",
};

function StatusIcon({ status }: { status: ControlStatus }) {
  const common = "h-3 w-3 shrink-0";
  switch (status) {
    case "completed":
      return (
        <svg viewBox="0 0 16 16" className={common} fill="none" aria-hidden="true">
          <path
            d="M3.5 8.5L6.5 11.5L12.5 4.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "action_available":
      return (
        <svg viewBox="0 0 16 16" className={common} fill="currentColor" aria-hidden="true">
          <circle cx="8" cy="8" r="4.5" />
        </svg>
      );
    case "request_required":
      return (
        <svg viewBox="0 0 16 16" className={common} fill="none" aria-hidden="true">
          <path
            d="M3 5.5L8 9L13 5.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="3" y="3.5" width="10" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "no_known_control":
      return (
        <svg viewBox="0 0 16 16" className={common} fill="none" aria-hidden="true">
          <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "not_reviewed":
    default:
      return (
        <svg viewBox="0 0 16 16" className={common} fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="4.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
  }
}

export function StatusBadge({
  status,
  className = "",
}: {
  status: ControlStatus;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]} ${className}`}
    >
      <StatusIcon status={status} />
      {statusLabel[status]}
    </span>
  );
}
