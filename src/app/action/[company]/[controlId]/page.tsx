import { notFound } from "next/navigation";
import { getCompany } from "@/lib/data/companies";
import { getControl } from "@/lib/data/controls";
import { ActionDetailClient } from "@/components/action/ActionDetailClient";

export default async function ActionPage({
  params,
}: {
  params: Promise<{ company: string; controlId: string }>;
}) {
  const { company: companySlug, controlId } = await params;
  const company = getCompany(companySlug);
  const control = getControl(controlId);

  if (!company || !control || control.companySlug !== companySlug) {
    notFound();
  }

  return <ActionDetailClient control={control} company={company} />;
}
