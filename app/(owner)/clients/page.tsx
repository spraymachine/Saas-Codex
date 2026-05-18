import { AppShell } from "@/components/app-shell";
import { ClientForm } from "@/components/client-form";
import { ClientManagement } from "@/components/client-management";
import { assertRole, getCurrentUserProfile } from "@/lib/auth/guards";
import { demoBatches, demoCustomers } from "@/lib/demo-data";

export default async function ClientsPage() {
  const profile = assertRole(await getCurrentUserProfile(), ["owner"]);

  return (
    <AppShell profile={profile} title="Customer / Client Management">
      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <ClientManagement customers={demoCustomers} batches={demoBatches} />
        <ClientForm />
      </div>
    </AppShell>
  );
}
