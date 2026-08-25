import type { Company } from "./types";

export const companies: Company[] = [
  {
    slug: "openai",
    name: "OpenAI",
    product: "ChatGPT",
    shortDescription: "Makers of ChatGPT.",
    monogram: "O",
    accent: "teal",
    homepageUrl: "https://openai.com",
    privacyCenterUrl: "https://privacy.openai.com",
  },
  {
    slug: "anthropic",
    name: "Anthropic",
    product: "Claude",
    shortDescription: "Makers of Claude.",
    monogram: "A",
    accent: "rose",
    homepageUrl: "https://www.anthropic.com",
    privacyCenterUrl: "https://privacy.anthropic.com",
  },
  {
    slug: "google",
    name: "Google",
    product: "Gemini",
    shortDescription: "Makers of Gemini and Google AI.",
    monogram: "G",
    accent: "amber",
    homepageUrl: "https://gemini.google.com",
    privacyCenterUrl: "https://myaccount.google.com/data-and-privacy",
  },
  {
    slug: "meta",
    name: "Meta",
    product: "Meta AI",
    shortDescription: "Meta AI across Facebook, Instagram, and WhatsApp.",
    monogram: "M",
    accent: "indigo",
    homepageUrl: "https://ai.meta.com",
    privacyCenterUrl: "https://www.facebook.com/privacy/policy",
  },
  {
    slug: "microsoft",
    name: "Microsoft",
    product: "Copilot",
    shortDescription: "Makers of Microsoft Copilot.",
    monogram: "M",
    accent: "slate",
    homepageUrl: "https://copilot.microsoft.com",
    privacyCenterUrl: "https://privacy.microsoft.com",
  },
  {
    slug: "adobe",
    name: "Adobe",
    product: "Creative Cloud",
    shortDescription: "Firefly and AI features across Creative Cloud.",
    monogram: "Ai",
    accent: "rose",
    homepageUrl: "https://www.adobe.com",
    privacyCenterUrl: "https://www.adobe.com/privacy.html",
  },
  {
    slug: "canva",
    name: "Canva",
    product: "Canva",
    shortDescription: "Design platform with built-in AI tools.",
    monogram: "C",
    accent: "teal",
    homepageUrl: "https://www.canva.com",
    privacyCenterUrl: "https://www.canva.com/policies/privacy-policy/",
  },
];

export function getCompany(slug: string): Company | undefined {
  return companies.find((c) => c.slug === slug);
}
