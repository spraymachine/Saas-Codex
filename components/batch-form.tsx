import type { Batch, Instructor, Program } from "@/lib/db/schema";

export function BatchForm({ programs, instructors, batch }: { programs: Program[]; instructors: Instructor[]; batch?: Batch }) {
  return (
    <form className="ssg-panel grid gap-4 rounded-lg p-5 md:grid-cols-2">
      <label>
        <span className="text-sm font-medium text-slate-800">Batch name</span>
        <input className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.name ?? ""} placeholder="Evening Juniors" />
        <span className="mt-1.5 block text-xs text-slate-500">Shown on client profiles and fee cycles.</span>
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Program</span>
        <select className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.program_id ?? programs[0]?.id}>
          {programs.map((program) => (
            <option key={program.id} value={program.id}>
              {program.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Instructor assignment</span>
        <select className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.instructor_id ?? ""}>
          <option value="">Unassigned</option>
          {instructors.map((instructor) => (
            <option key={instructor.id} value={instructor.id}>
              {instructor.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Days</span>
        <input className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.days.join(", ") ?? "Mon, Wed, Fri"} />
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Start time</span>
        <input type="time" className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.start_time ?? "18:00"} />
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">End time</span>
        <input type="time" className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.end_time ?? "19:00"} />
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Enrollment model</span>
        <select className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.enrollment_model ?? "batch"}>
          <option value="batch">Batch Model</option>
          <option value="rolling">Rolling/Open Model</option>
        </select>
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Fee cycle</span>
        <select className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.billing_period_type ?? "four_week"}>
          <option value="four_week">4 weeks</option>
          <option value="monthly">Monthly</option>
          <option value="custom">Custom</option>
        </select>
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Capacity</span>
        <input type="number" className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.capacity ?? 20} />
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Default fee</span>
        <input type="number" className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.default_fee ?? 2500} />
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Cycle start</span>
        <input type="date" className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.cycle_start ?? "2026-06-01"} />
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Cycle end</span>
        <input type="date" className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.cycle_end ?? "2026-06-28"} />
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Fee due date</span>
        <input type="date" className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.fee_due_date ?? "2026-06-01"} />
      </label>
      <label>
        <span className="text-sm font-medium text-slate-800">Instructor group link</span>
        <input className="ssg-focus mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5" defaultValue={batch?.instructor_group_link ?? ""} />
      </label>
      <button type="button" className="md:col-span-2 rounded-lg bg-slate-950 px-4 py-3 font-medium text-white transition hover:bg-slate-800 active:translate-y-[1px]">
        Save batch
      </button>
    </form>
  );
}
