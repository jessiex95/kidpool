// Core data model for Do Not AI Me.
// Company/control content lives entirely in lib/data/*.ts — never hardcoded in UI.

/** What a user says they want to keep under their control (onboarding step 1). */
export type ProtectGoal =
  | "conversations"
  | "photos_likeness"
  | "writing_content"
  | "voice"
  | "personal_info"
  | "website";

/** Broad subject-matter grouping used for the methodology page and filtering. */
export type Category =
  | "model_training"
  | "conversation_history"
  | "personal_data"
  | "ai_content_usage"
  | "website_crawling"
  | "likeness_image"
  | "likeness_voice";

/** How a user actually exercises a control. */
export type ActionType =
  | "direct_setting"
  | "account_setting"
  | "privacy_request"
  | "external_form"
  | "technical_control"
  | "no_known_control";

/** Derived, per-control status shown to the user. Completed is set locally by the user. */
export type ControlStatus =
  | "completed"
  | "action_available"
  | "request_required"
  | "not_reviewed"
  | "no_known_control";

export interface Company {
  slug: string;
  name: string;
  /** e.g. "OpenAI" vs. the product people actually recognize, e.g. "ChatGPT" */
  product: string;
  shortDescription: string;
  /** Single letter or short mark used in the avatar when no logo asset exists. */
  monogram: string;
  /** Brand accent used only for the small monogram chip — kept muted, not decorative. */
  accent: "slate" | "amber" | "teal" | "indigo" | "rose" | "stone";
  homepageUrl: string;
  privacyCenterUrl?: string;
}

export interface PrivacyControl {
  id: string;
  companySlug: string;
  product: string;
  category: Category;
  /** Which onboarding goals this control is relevant to. */
  protectGoals: ProtectGoal[];
  title: string;
  /** One-sentence summary shown on the results card. */
  summary: string;
  /** Why a user might care, plain English. */
  whyItMatters: string;
  whatItDoes: string[];
  whatItDoesNot: string[];
  actionType: ActionType;
  /** Official destination to act on this control. Omitted when actionType is no_known_control. */
  officialUrl?: string;
  officialUrlLabel?: string;
  instructions: string[];
  /** ISO date string, e.g. "2026-08-01" */
  lastVerified: string;
  /** Short note on how this was confirmed, shown on the methodology page. */
  verificationNote: string;
  /** Set when a real control could not be confirmed for this category/company. */
  notes?: string;
}
