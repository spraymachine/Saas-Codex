import Link from "next/link";
import { assertRole, getCurrentUserProfile } from "@/lib/auth/guards";

export default async function InstructorPage() {
  const profile = assertRole(await getCurrentUserProfile(), ["instructor"]);

  return (
    <main className="min-h-[100dvh] bg-[#FAF7F2] p-5 text-[#2C2420]">
      <section className="ssg-panel mx-auto max-w-xl rounded-[14px] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C4694F]">Instructor workspace</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Hi {profile.name}</h1>
        <p className="mt-4 leading-7 text-slate-600">Assigned batches will appear here after owner setup. Owner dashboard, settings, clients, programs, batches, and import screens are blocked for instructor roles.</p>
        <div className="mt-5 grid gap-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-700">Today&apos;s classes: none assigned in M1 demo</div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-700">Weekly roster: starts in M2</div>
        </div>
        <Link href="/api/demo-session?role=owner" className="mt-5 inline-block rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-50 active:translate-y-[1px]">Back to owner demo</Link>
      </section>
    </main>
  );
}
