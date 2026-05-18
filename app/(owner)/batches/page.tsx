import { BatchForm } from "@/components/batch-form";
import { AppShell } from "@/components/app-shell";
import { assertRole, getCurrentUserProfile } from "@/lib/auth/guards";
import { demoBatches, demoInstructors, demoPrograms } from "@/lib/demo-data";

export default async function BatchesPage() {
  const profile = assertRole(await getCurrentUserProfile(), ["owner"]);

  return (
    <AppShell profile={profile} title="Programs & Batches">
      <section className="grid gap-5 xl:grid-cols-[1fr_420px]">
        <div className="space-y-3">
          {demoBatches.map((batch) => (
            <div key={batch.id} className="ssg-panel rounded-lg p-5 transition duration-300 hover:-translate-y-0.5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-slate-950">{batch.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">{batch.days.join(", ")} · {batch.start_time} to {batch.end_time}</p>
                </div>
                <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium capitalize text-emerald-800">{batch.enrollment_model} model</span>
              </div>
              <div className="mt-5 grid gap-3 text-sm md:grid-cols-[0.8fr_0.8fr_1.4fr_0.8fr]">
                <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-700">Capacity: <span className="font-mono text-slate-950">{batch.capacity}</span></p>
                <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-700">Fee: <span className="font-mono text-slate-950">₹{batch.default_fee}</span></p>
                <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-700">Cycle: <span className="font-mono text-slate-950">{batch.cycle_start} to {batch.cycle_end}</span></p>
                <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-700">branch_id: <span className="font-mono text-slate-950">{batch.branch_id ?? "NULL"}</span></p>
              </div>
            </div>
          ))}
        </div>
        <BatchForm programs={demoPrograms} instructors={demoInstructors} />
      </section>
    </AppShell>
  );
}
