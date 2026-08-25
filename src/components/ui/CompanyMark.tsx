import type { Company } from "@/lib/data/types";

const accentStyles: Record<Company["accent"], string> = {
  slate: "bg-[#3d4552] text-white",
  amber: "bg-[#a2661a] text-white",
  teal: "bg-[#1c4d43] text-white",
  indigo: "bg-[#38548f] text-white",
  rose: "bg-[#96412c] text-white",
  stone: "bg-[#57544a] text-white",
};

export function CompanyMark({
  company,
  size = "md",
}: {
  company: Company;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClasses = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-14 w-14 text-lg",
  };
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-xl font-display font-medium ${accentStyles[company.accent]} ${sizeClasses[size]}`}
    >
      {company.monogram}
    </span>
  );
}
