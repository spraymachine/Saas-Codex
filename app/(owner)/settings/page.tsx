import { AppShell } from "@/components/app-shell";
import { assertRole, getCurrentUserProfile } from "@/lib/auth/guards";

export default async function SettingsPage() {
  const profile = assertRole(await getCurrentUserProfile(), ["owner"]);

  return (
    <AppShell profile={profile} title="Studio Settings">
      <form className="ssg-panel grid gap-4 rounded-lg p-6 md:grid-cols-2">
        <label>
          <span className="text-sm font-medium text-slate-800">UPI ID</span>
          <input className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue="studiosetgo@upi" />
          <span className="mt-1.5 block text-xs text-slate-500">Displayed on reminders and later invoice outputs.</span>
        </label>
        <label>
          <span className="text-sm font-medium text-slate-800">QR code image</span>
          <input type="file" accept="image/*" className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" />
          <span className="mt-1.5 block text-xs text-slate-500">Stored in Supabase Storage after keys are connected.</span>
        </label>
        <label className="md:col-span-2">
          <span className="text-sm font-medium text-slate-800">Default fee due rule</span>
          <input className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue="Due at the start of each coverage period" />
        </label>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-900 md:col-span-2">
          Growth feature flags are present in the database but ignored while plan_tier is lite.
        </div>
        <button type="button" className="rounded-lg bg-slate-950 px-4 py-3 font-medium text-white transition hover:bg-slate-800 active:translate-y-[1px] md:col-span-2">Save settings</button>
      </form>
    </AppShell>
  );
}
