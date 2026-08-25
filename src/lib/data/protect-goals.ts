import type { ProtectGoal } from "./types";

export interface ProtectGoalDef {
  id: ProtectGoal;
  title: string;
  description: string;
}

export const protectGoals: ProtectGoalDef[] = [
  {
    id: "conversations",
    title: "Conversations",
    description: "Chat history, prompts, and things you tell AI.",
  },
  {
    id: "photos_likeness",
    title: "Photos & likeness",
    description: "Your face, photos, and realistic representations of you.",
  },
  {
    id: "writing_content",
    title: "Writing & content",
    description: "Posts, articles, documents, artwork, and other content.",
  },
  {
    id: "voice",
    title: "Voice",
    description: "Recordings and AI-generated versions of your voice.",
  },
  {
    id: "personal_info",
    title: "Personal information",
    description: "Information about you that AI systems may process or infer.",
  },
  {
    id: "website",
    title: "My website",
    description: "Public content you publish online.",
  },
];

export function getProtectGoal(id: ProtectGoal): ProtectGoalDef | undefined {
  return protectGoals.find((g) => g.id === id);
}
