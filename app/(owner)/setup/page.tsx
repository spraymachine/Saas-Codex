import { AppShell } from "@/components/app-shell";
import { SetupWizard } from "@/components/setup-wizard";
import { assertRole, getCurrentUserProfile } from "@/lib/auth/guards";

export default async function SetupPage() {
  const profile = assertRole(await getCurrentUserProfile(), ["owner"]);

  return (
    <AppShell profile={profile} title="Guided Setup">
      <SetupWizard />
    </AppShell>
  );
}
