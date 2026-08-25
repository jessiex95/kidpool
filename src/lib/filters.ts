import { controls } from "@/lib/data/controls";
import type { PrivacyControl, ProtectGoal } from "@/lib/data/types";

/** A sensible default set of services for people who aren't sure what they use. */
export const recommendedServiceSlugs = ["openai", "anthropic", "google", "meta"];

export function getRelevantControls(
  goals: ProtectGoal[],
  services: string[]
): PrivacyControl[] {
  if (goals.length === 0 || services.length === 0) return [];
  return controls.filter(
    (c) =>
      services.includes(c.companySlug) &&
      c.protectGoals.some((g) => goals.includes(g))
  );
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "Never";
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
