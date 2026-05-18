import { AppShell } from "@/components/app-shell";
import { assertRole, getCurrentUserProfile } from "@/lib/auth/guards";
import { demoPrograms } from "@/lib/demo-data";

export default async function ProgramsPage() {
  const profile = assertRole(await getCurrentUserProfile(), ["owner"]);

  return (
    <AppShell profile={profile} title="Programs">
      <section className="grid gap-5 xl:grid-cols-[360px_1fr]">
        <form className="ssg-panel rounded-lg p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Catalog</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">Create program</h3>
          <label className="mt-4 block">
            <span className="text-sm font-medium text-slate-800">Category</span>
            <select className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5">
              <option>Dance</option>
              <option>Yoga</option>
              <option>Fitness</option>
              <option>Zumba</option>
              <option>Martial Arts</option>
              <option>Creative</option>
            </select>
          </label>
          <label className="mt-4 block">
            <span className="text-sm font-medium text-slate-800">Program name</span>
            <input className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" placeholder="Contemporary Dance" />
            <span className="mt-1.5 block text-xs text-slate-500">Use names owners recognise in daily work.</span>
          </label>
          <button type="button" className="mt-5 w-full rounded-lg bg-slate-950 px-4 py-3 font-medium text-white transition hover:bg-slate-800 active:translate-y-[1px]">Save program</button>
        </form>
        <div className="ssg-panel overflow-hidden rounded-lg">
          {demoPrograms.map((program) => (
            <div key={program.id} className="flex items-center justify-between border-b border-slate-100 p-5 last:border-b-0">
              <div>
                <h3 className="font-semibold text-slate-950">{program.name}</h3>
                <p className="text-sm text-slate-500">{program.category}</p>
              </div>
              <button type="button" className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 active:translate-y-[1px]">Edit</button>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
