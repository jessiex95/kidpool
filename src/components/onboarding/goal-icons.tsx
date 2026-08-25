import type { ProtectGoal } from "@/lib/data/types";

const cls = "h-4.5 w-4.5";

export const goalIcons: Record<ProtectGoal, React.ReactNode> = {
  conversations: (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 5h16v10H8l-4 4V5Z" strokeLinejoin="round" />
    </svg>
  ),
  photos_likeness: (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="9" r="3.2" />
      <path d="M5 20c1.2-3.8 4-5.8 7-5.8s5.8 2 7 5.8" strokeLinecap="round" />
    </svg>
  ),
  writing_content: (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 4h9l3 3v13H6V4Z" strokeLinejoin="round" />
      <path d="M9 11h6M9 15h6" strokeLinecap="round" />
    </svg>
  ),
  voice: (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="9.5" y="3.5" width="5" height="9" rx="2.5" />
      <path d="M6 12a6 6 0 0 0 12 0M12 18v3" strokeLinecap="round" />
    </svg>
  ),
  personal_info: (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <circle cx="9" cy="11" r="1.8" />
      <path d="M13.5 10h4M13.5 13h4M6 16.2c.6-1.4 1.7-2.1 3-2.1s2.4.7 3 2.1" strokeLinecap="round" />
    </svg>
  ),
  website: (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="8.2" />
      <path d="M3.8 12h16.4M12 3.8c2.3 2.3 3.5 5.2 3.5 8.2s-1.2 5.9-3.5 8.2c-2.3-2.3-3.5-5.2-3.5-8.2S9.7 6.1 12 3.8Z" />
    </svg>
  ),
};
