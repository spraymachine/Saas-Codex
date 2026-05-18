import { AppShell } from "@/components/app-shell";
import { SmartPasteImporter } from "@/components/smart-paste-importer";
import { assertRole, getCurrentUserProfile } from "@/lib/auth/guards";
import { demoBatches, demoCustomers } from "@/lib/demo-data";

export default async function ImportsPage() {
  const profile = assertRole(await getCurrentUserProfile(), ["owner"]);

  return (
    <AppShell profile={profile} title="Smart Paste Import">
      <SmartPasteImporter batches={demoBatches} customers={demoCustomers} />
    </AppShell>
  );
}
